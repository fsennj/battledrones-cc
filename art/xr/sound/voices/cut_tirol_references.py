"""Cut the locally acquired Tiroler Hörtexte according to the attribution manifest."""

import argparse
import json
from pathlib import Path

import numpy as np
import soundfile as sf


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source_dir", type=Path, help="directory containing steffi.mp3, hanna.mp3 and marie.mp3")
    output_choice = parser.add_mutually_exclusive_group()
    output_choice.add_argument("--take4-output", type=Path, help="cut the Take 4 event auditions into this directory")
    output_choice.add_argument("--take5-output", type=Path, help="cut the Take 5 event auditions into this directory")
    output_choice.add_argument("--take6-output", type=Path, help="cut the Take 6 event audition into this directory")
    args = parser.parse_args()
    directory = Path(__file__).resolve().parent
    manifest_name = "tirol-references"
    if args.take6_output:
        manifest_name = "tirol-take6"
    elif args.take5_output:
        manifest_name = "tirol-take5"
    elif args.take4_output:
        manifest_name = "tirol-take4"
    manifest = json.loads((directory / f"{manifest_name}.json").read_text(encoding="utf-8"))
    output = args.take6_output or args.take5_output or args.take4_output or directory / manifest_name
    output.mkdir(parents=True, exist_ok=True)
    source = {}
    rate = 24000
    fade = np.linspace(0, 1, rate // 100, dtype=np.float32)
    for clip, entry in manifest["clips"].items():
        name = entry.get("file", f"{entry['speaker'].lower()}.mp3")
        if name not in source:
            path = args.source_dir / name
            if args.take6_output:
                samples, source_rate = sf.read(path, dtype="float32")
                if source_rate != rate or samples.ndim != 1:
                    raise ValueError(f"Expected mono audio at {rate} Hz in {name}")
                source[name] = samples
            else:
                import librosa

                source[name], _ = librosa.load(path, sr=rate, mono=True)
        start, end = (round(entry[key] * rate) for key in ("start", "end"))
        if not 0 <= start < end <= len(source[name]):
            raise ValueError(f"Invalid duration for {clip}")
        excerpt = source[name][start:end].copy()
        excerpt[:len(fade)] *= fade
        excerpt[-len(fade):] *= fade[::-1]
        if args.take5_output or args.take6_output:
            peak = float(np.max(np.abs(excerpt)))
            if peak < 0.01:
                raise ValueError(f"No audible speech in {clip}")
            excerpt *= 0.56 / peak
        sf.write(output / f"{clip}.wav", excerpt, rate, subtype="PCM_16")


if __name__ == "__main__":
    main()
