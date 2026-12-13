"""Train a small Chatterbox Multilingual adapter on transcribed speech excerpts."""

import argparse
from hashlib import sha256
import json
from pathlib import Path
import random
import time

import torch
from torch import nn
from torch.nn import functional as F


class AdaptedLinear(nn.Module):
    def __init__(self, base, rank):
        super().__init__()
        self.base = base
        self.a = nn.Parameter(torch.empty(rank, base.in_features, device=base.weight.device))
        self.b = nn.Parameter(torch.zeros(base.out_features, rank, device=base.weight.device))
        nn.init.kaiming_uniform_(self.a, a=5**0.5)

    def forward(self, value):
        return self.base(value) + F.linear(F.linear(value, self.a), self.b)


def merge_adapter(t3, path, strength):
    from safetensors.torch import load_file

    tensors = load_file(path)
    with torch.no_grad():
        for key in tensors:
            if key.endswith(".a"):
                name = key[:-2]
                weight = t3.get_submodule(name).weight
                delta = tensors[name + ".b"] @ tensors[key]
                weight.add_(delta.to(weight), alpha=strength)


def speech_tokens(model, signal, limit=None):
    with torch.no_grad():
        tokens, lengths = model.s3gen.tokenizer.forward([signal], max_len=limit)
    return torch.atleast_2d(tokens)[..., :int(lengths[0])].long().to(model.device)


def make_examples(model, sources, rows):
    import librosa
    from chatterbox.mtl_tts import S3_SR, T3Cond, punc_norm

    hp = model.t3.hp
    audio = {}
    for row in rows:
        file = row["file"]
        if file not in audio:
            audio[file], _ = librosa.load(sources / file, sr=S3_SR, mono=True)
        signal = audio[file]
        start, end = row["start"], row["end"]
        prompt_start, prompt_end = row["prompt"]
        if max(start, prompt_start) < min(end, prompt_end):
            raise ValueError("The prompt overlaps the target audio")
        target = signal[round(start * S3_SR):round(end * S3_SR)]
        prompt = signal[round(prompt_start * S3_SR):round(prompt_end * S3_SR)]
        codes = speech_tokens(model, target)
        if not 15 <= codes.size(1) <= 500:
            raise ValueError(f"Unexpected speech length in {file} at {start}")
        code_input = F.pad(codes, (1, 0), value=hp.start_speech_token)
        code_target = F.pad(codes, (0, 1), value=hp.stop_speech_token)
        text = model.tokenizer.text_to_tokens(punc_norm(row["text"]), language_id="de").to(model.device)
        text = F.pad(F.pad(text, (1, 0), value=hp.start_text_token), (0, 1), value=hp.stop_text_token)
        # Use the checkpoint's default speaker embedding for every row. The source voice is
        # never used as a speaker identity. Only T3 attention learns from aligned speech.
        condition = T3Cond(
            speaker_emb=model.conds.t3.speaker_emb,
            cond_prompt_speech_tokens=speech_tokens(model, prompt, hp.speech_cond_prompt_len),
            emotion_adv=torch.full((1, 1, 1), 0.4, device=model.device),
        )
        with torch.no_grad():
            embeds, shift = model.t3.prepare_input_embeds(
                t3_cond=condition, text_tokens=text, speech_tokens=code_input,
            )
        yield embeds, shift + text.size(1), code_target[0]


def loss(t3, example):
    embeds, shift, target = example
    with torch.autocast("cuda", dtype=torch.bfloat16, enabled=embeds.is_cuda):
        output = t3.tfmr(inputs_embeds=embeds, use_cache=False)
        logits = t3.speech_head(output.last_hidden_state[0, shift:])
    return F.cross_entropy(logits.float(), target)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--references", type=Path, required=True)
    parser.add_argument("--manifest", type=Path, required=True)
    parser.add_argument("--model", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--steps", type=int, default=72)
    parser.add_argument("--device", choices=["cuda", "cpu"], default="cuda")
    args = parser.parse_args()

    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    from safetensors.torch import save_file

    started = time.monotonic()
    torch.manual_seed(2731)
    shuffle = random.Random(2731)
    rows = json.loads(args.manifest.read_text(encoding="utf-8"))
    model = ChatterboxMultilingualTTS.from_local(args.model, args.device)
    t3 = model.t3.requires_grad_(False).eval()
    print("Encoding training and held-out examples", flush=True)
    examples = list(make_examples(model, args.references, rows))
    train = [example for row, example in zip(rows, examples) if row["split"] == "train"]
    held_out = [example for row, example in zip(rows, examples) if row["split"] == "eval"]
    if not train or not held_out:
        raise ValueError("Both training and held-out examples are required")

    adapters = {}
    for name, layer in list(t3.named_modules()):
        if isinstance(layer, nn.Linear) and name.endswith((".q_proj", ".v_proj")):
            layer_index = int(name.split(".")[2])
            if layer_index >= len(t3.tfmr.layers) - 8:
                adapter = AdaptedLinear(layer, rank=8)
                t3.set_submodule(name, adapter)
                adapters[name] = adapter
    parameters = [parameter for parameter in t3.parameters() if parameter.requires_grad]
    if not parameters:
        raise RuntimeError("No T3 attention projections accepted LoRA")
    optimizer = torch.optim.AdamW(parameters, lr=1.5e-4)

    @torch.no_grad()
    def evaluate():
        return sum(loss(t3, example).item() for example in held_out) / len(held_out)

    baseline = evaluate()
    best = float("inf")
    checkpoint = None
    best_step = None
    for step in range(1, args.steps + 1):
        if (step - 1) % len(train) == 0:
            shuffle.shuffle(train)
        optimizer.zero_grad(set_to_none=True)
        train_loss = loss(t3, train[(step - 1) % len(train)])
        train_loss.backward()
        nn.utils.clip_grad_norm_(parameters, 1.0, error_if_nonfinite=True)
        optimizer.step()
        if step % 12 == 0 or step == args.steps:
            score = evaluate()
            print(f"step {step}: train {train_loss.item():.3f}, held-out {score:.3f} (base {baseline:.3f})", flush=True)
            if score < best:
                best, best_step = score, step
                checkpoint = {f"{name}.{key}": getattr(layer, key).detach().cpu().contiguous()
                              for name, layer in adapters.items() for key in ("a", "b")}

    args.output.mkdir(parents=True, exist_ok=True)
    save_file(checkpoint, args.output / "adapter.safetensors", metadata={"format": "chatterbox-t3-lora"})
    report = dict(rank=8, steps=args.steps, best_step=best_step, held_out_base=baseline, held_out_lora=best,
                  train_examples=len(train), eval_examples=len(held_out),
                  train_seconds=round(sum(row["end"] - row["start"] for row in rows if row["split"] == "train"), 2),
                  parameters=sum(p.numel() for p in parameters), seconds=round(time.monotonic() - started, 1),
                  source_hashes={name: sha256((args.references / name).read_bytes()).hexdigest()
                                 for name in sorted({row["file"] for row in rows})})
    (args.output / "training.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report), flush=True)


if __name__ == "__main__":
    main()
