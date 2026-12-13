"""Render the six North Tyrol clips with Chatterbox speech-token references."""

import argparse
from hashlib import sha256
import io
import json
from pathlib import Path
from zlib import crc32

from quality import passes, technical_checks
from render import prepare_take


def excerpt(signal, rate, seconds, variant):
    import numpy as np

    size = int(rate * seconds)
    step = rate // 2
    windows = []
    for start in range(5 * rate, min(len(signal), 46 * rate) - size + 1, step):
        segment = signal[start:start + size]
        window = rate // 20
        framed = segment[:len(segment) // window * window].reshape(-1, window)
        levels = np.sqrt(np.mean(framed**2, axis=1))
        score = np.mean(levels > max(0.008, np.max(levels) * 0.075))
        if score >= 0.45:
            windows.append((score, start))
    if not windows:
        raise ValueError("No sufficiently continuous speech in the reference window")
    separated = []
    for _, start in sorted(windows, key=lambda item: -item[0]):
        if all(abs(start - chosen) >= size for chosen in separated):
            separated.append(start)
    start = separated[variant % len(separated)]
    return start, signal[start:start + size]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--references", type=Path, required=True)
    parser.add_argument("--model", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--device", choices=["cuda", "cpu"], default="cuda")
    parser.add_argument("--id", action="append")
    parser.add_argument("--seed", type=int, default=2026)
    parser.add_argument("--variant", type=int, default=0, help="choose a different passage in the real recording")
    parser.add_argument("--adapter", type=Path, help="T3 LoRA weights from train_tirol_lora.py")
    parser.add_argument("--match-provenance", type=Path, help="reuse the baseline's accepted CFG and corresponding seed first")
    parser.add_argument("--followup", action="store_true", help="use manually selected, single-speaker excerpts after the A/B review")
    args = parser.parse_args()

    import librosa
    import numpy as np
    import soundfile as sf
    import torch
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS, Conditionals, S3_SR, T3Cond

    root = Path(__file__).resolve().parent
    roles = {"wasp": ("steffi", 0.49), "condor": ("hanna", 0.38),
             "relay": ("marie", 0.25), "command": ("marie", 0.28)}
    followup = {
        "wasp": ("steffi", 0.43, (93.8, 57.2, 39.5)),
        "condor": ("steffi", 0.36, (39.5, 57.2, 93.8)),
        "relay": ("marie", 0.27, (89.4, 108.4, 55.2)),
        "command": ("marie", 0.23, (55.2, 89.4, 108.4)),
    }
    catalog = json.loads((root / "catalog.json").read_text(encoding="utf-8"))
    usable = {f"de-AT.{x['unit']}.{x['event']}": x for x in catalog["de-AT"]["lines"] if x["event"] != "banter"}
    if args.id and set(args.id) - usable.keys():
        parser.error("expected existing North Tyrol runtime clip IDs")
    clips = {key: value for key, value in usable.items() if not args.id or key in args.id}
    args.output.mkdir(parents=True, exist_ok=True)
    print("Loading local Chatterbox Multilingual", flush=True)
    model = ChatterboxMultilingualTTS.from_local(args.model, args.device)
    if args.adapter:
        from train_tirol_lora import merge_adapter

        merge_adapter(model.t3, args.adapter, strength=1.0)
    speech = {}
    provenance = {}
    baseline = json.loads(args.match_provenance.read_text(encoding="utf-8")) if args.match_provenance else {}

    with torch.inference_mode():
        for unit in dict.fromkeys(line["unit"] for line in clips.values()):
            speaker, energy, offsets = followup[unit] if args.followup else (*roles[unit], None)
            prompt_id = unit if args.followup else speaker
            source = args.references / f"{speaker}.mp3"
            if prompt_id not in speech:
                natural, rate = librosa.load(source, sr=S3_SR, mono=True)
                if offsets:
                    start = round(rate * offsets[args.variant % len(offsets)])
                    segment = natural[start:start + model.ENC_COND_LEN]
                else:
                    start, segment = excerpt(natural, rate, model.ENC_COND_LEN / S3_SR, args.variant)
                tokens, _ = model.s3gen.tokenizer.forward([segment], max_len=model.t3.hp.speech_cond_prompt_len)
                speech[prompt_id] = torch.atleast_2d(tokens).to(device=model.device)
                provenance[prompt_id] = {"source": speaker, "sha256": sha256(source.read_bytes()).hexdigest(), "start_seconds": start / rate,
                                       "length_seconds": len(segment) / rate}
                print(f"Reference {speaker}: {start / rate:.2f} s + {len(segment) / rate:.2f} s", flush=True)

            # Keep the speaker embedding and waveform decoder conditioning on the existing synthetic voice.
            own = [sf.read(root / "samples" / (key + ".wav"), dtype="float32")[0]
                   for key, row in usable.items() if row["unit"] == unit]
            synthetic = np.concatenate(own)
            synthetic_path = args.output / (unit + "-synthetic.wav")
            sf.write(synthetic_path, synthetic, 24000)
            model.prepare_conditionals(synthetic_path, exaggeration=energy)
            synthetic_path.unlink()
            previous = model.conds
            # The only conditioning taken from the real audio is the speech-token prompt.
            model.conds = Conditionals(T3Cond(
                speaker_emb=previous.t3.speaker_emb,
                cond_prompt_speech_tokens=speech[prompt_id],
                emotion_adv=previous.t3.emotion_adv,
            ).to(device=model.device), previous.gen)

            for key, line in clips.items():
                if line["unit"] != unit:
                    continue
                best = None
                attempts = list(enumerate((0.28, 0.36, 0.46) if args.followup else (0.35, 0.48, 0.24)))
                if key in baseline:
                    attempts.sort(key=lambda attempt: attempt[1] != baseline[key]["cfg"])
                for attempt, guidance in attempts:
                    torch.manual_seed((args.seed + crc32(key.encode()) + attempt) % 2**32)
                    try:
                        wav = model.generate(line["text"], language_id="de", exaggeration=energy, cfg_weight=guidance,
                                             temperature=0.68, repetition_penalty=1.7).squeeze(0).cpu().numpy()
                        clean = prepare_take(wav, model.sr)
                        encoded = io.BytesIO()
                        sf.write(encoded, clean, model.sr, format="WAV", subtype="PCM_16")
                    except (ValueError, IndexError) as error:
                        print(f"{key}: {error}", flush=True)
                        continue
                    data = encoded.getvalue()
                    checks = technical_checks(data, line["text"])
                    points = sum(checks.values())
                    print(f"{key}: reference {speaker}, cfg {guidance}, {len(clean) / model.sr:.2f}s, {points}/5", flush=True)
                    if passes(checks) and (best is None or points > best[0]):
                        best = (points, data, guidance)
                    if points == 5:
                        break
                if best is None:
                    raise RuntimeError(f"{key}: no candidate met the technical minimum")
                (args.output / (key + ".wav")).write_bytes(best[1])
                provenance[key] = {"reference": prompt_id, "cfg": best[2], "technical_points": best[0],
                                   "adapter": bool(args.adapter)}

    (args.output / "provenance.json").write_text(json.dumps(provenance, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
