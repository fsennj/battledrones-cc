"""Render original game lines with a local Qwen3-TTS VoiceDesign checkpoint."""

import argparse
import io
import json
import os
import time
from pathlib import Path
from zlib import crc32

from quality import ACTIVITY_RATIO, MIN_STARS, passes, technical_checks


def prepare_take(audio, rate):
    """Trim the outside silence and preserve the pauses and dynamics of the take."""
    import numpy as np

    samples = np.asarray(audio, dtype=np.float32)
    if not samples.size or not np.isfinite(samples).all():
        raise ValueError("empty or invalid audio")
    peak = np.max(np.abs(samples))
    if peak < 0.001:
        raise ValueError("inaudible audio")

    window = max(1, round(rate * 0.01))
    frames = np.pad(samples, (0, -len(samples) % window)).reshape(-1, window)
    active = np.flatnonzero(np.sqrt(np.mean(frames**2, axis=1)) >= ACTIVITY_RATIO * peak)
    if not active.size:
        raise ValueError("no active speech")
    start = max(0, int(active[0]) * window - round(0.055 * rate))
    end = min(len(samples), (int(active[-1]) + 1) * window + round(0.14 * rate))
    take = samples[start:end] * (0.8 / peak)
    fade = min(round(0.008 * rate), len(take) // 2)
    if fade:
        ramp = np.linspace(0, 1, fade, dtype=np.float32)
        take[:fade] *= ramp
        take[-fade:] *= ramp[::-1]
    return take


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--list", action="store_true", help="show the matching lines without loading a model")
    parser.add_argument("--locale", help="match a locale ID")
    parser.add_argument("--unit", help="match a speaker's unit or role")
    parser.add_argument("--event", help="match an event such as select, radio or complete")
    parser.add_argument("--id", action="append", default=[], help="select a full ID (repeatable)")
    parser.add_argument("--model", type=Path, help="local VoiceDesign model folder")
    parser.add_argument("--output", type=Path, help="directory for generated WAV files")
    parser.add_argument("--device", choices=["cuda", "cpu"], default="cuda")
    parser.add_argument("--seed", type=int, help="override the catalogue seed for alternate takes")
    parser.add_argument("--direction", default="", help="additional delivery direction for a reviewed take")
    parser.add_argument("--attempts", type=int, default=3, help="maximum takes per line while improving technical score")
    args = parser.parse_args()
    if args.attempts < 1:
        parser.error("--attempts must be at least 1")

    catalog = json.loads(Path(__file__).with_name("catalog.json").read_text(encoding="utf-8"))
    selected = []
    known_ids = set()
    for locale, pack in catalog.items():
        for line in pack["lines"]:
            unit, event = line["unit"], line["event"]
            line_id = f"{locale}.{unit}.{event}"
            if line_id in known_ids:
                parser.error(f"duplicate catalogue ID: {line_id}")
            known_ids.add(line_id)
            if args.locale not in (None, locale) or args.unit not in (None, unit) or args.event not in (None, event):
                continue
            if not args.id or line_id in args.id:
                seed = args.seed if args.seed is not None else line.get("seed", 2026)
                selected.append((line_id, pack["language"], pack["voices"][unit], line["text"], seed))
    if set(args.id) - known_ids:
        parser.error(f"unknown IDs: {', '.join(sorted(set(args.id) - known_ids))}")
    if not selected:
        parser.error("no matching lines")
    if args.list:
        for line_id, _, voice, text, _ in selected:
            print(f'{line_id} | {voice["rank"]} | {text}')
        return

    if not args.model or not (args.model / "config.json").is_file() or not args.output:
        parser.error("rendering requires --model (a local VoiceDesign folder) and --output")
    pending = [line for line in selected if not (args.output / f"{line[0]}.wav").exists()]
    if not pending:
        print("All selected files already exist.")
        return

    os.environ["HF_HUB_OFFLINE"] = "1"
    os.environ["TRANSFORMERS_OFFLINE"] = "1"
    import soundfile as sf
    import torch
    from qwen_tts import Qwen3TTSModel

    if args.device == "cuda" and not torch.cuda.is_available():
        parser.error("CUDA is unavailable; use --device cpu or a CUDA-enabled environment")
    started = time.perf_counter()
    model = Qwen3TTSModel.from_pretrained(
        str(args.model.resolve()),
        device_map="cuda:0" if args.device == "cuda" else "cpu",
        dtype=torch.bfloat16 if args.device == "cuda" else torch.float32,
        local_files_only=True,
    )
    print(f"VoiceDesign geladen in {time.perf_counter() - started:.1f} s", flush=True)
    args.output.mkdir(parents=True, exist_ok=True)
    for line_id, language, voice, text, seed in pending:
        started = time.perf_counter()
        best = None
        direction = voice["style"]
        if args.direction.strip():
            direction += "\nRevision direction: " + args.direction.strip()
        for offset in range(args.attempts):
            take_seed = seed + offset
            torch.manual_seed((take_seed + crc32(line_id.encode())) % 2**32)
            audio, rate = model.generate_voice_design(text=text, language=language, instruct=direction)
            try:
                samples = prepare_take(audio[0], rate)
            except ValueError as exc:
                print(f"{line_id} | seed {take_seed}: {exc}", flush=True)
                continue
            wav = io.BytesIO()
            sf.write(wav, samples, rate, format="WAV", subtype="PCM_16")
            data = wav.getvalue()
            checks = technical_checks(data, text)
            stars = sum(checks.values())
            gaps = ", ".join(name for name, done in checks.items() if not done)
            print(f"{line_id} | seed {take_seed}: Technik {stars}/5"
                  + (f" ({gaps})" if gaps else ""), flush=True)
            if passes(checks) and (best is None or stars > best[0]):
                best = (stars, data, samples.size / rate)
            if stars == len(checks) == 5:
                break
        if best is None:
            raise RuntimeError(f"{line_id}: no take met the technical minimum of {MIN_STARS}/5")
        path = args.output / f"{line_id}.wav"
        with path.open("xb") as file:
            file.write(best[1])
        print(f"{path.name}: {best[2]:.2f} s, {time.perf_counter() - started:.1f} s Renderzeit", flush=True)


if __name__ == "__main__":
    main()
