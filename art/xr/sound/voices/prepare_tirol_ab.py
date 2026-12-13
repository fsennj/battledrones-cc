"""Match active speech levels for the six local, mono A/B comparison pairs."""

import argparse
from pathlib import Path

import numpy as np
import soundfile as sf

from quality import catalogue


def read(path):
    signal, rate = sf.read(path, dtype="float32")
    if rate != 24000 or signal.ndim != 1:
        raise ValueError(f"Expected mono 24 kHz audio: {path}")
    frames = np.lib.stride_tricks.sliding_window_view(signal, rate // 50)[::rate // 50]
    power = np.mean(frames**2, axis=1)
    active_rms = np.sqrt(np.mean(power[power > power.max() * 0.01]))
    if not np.isfinite(active_rms) or active_rms <= 0:
        raise ValueError(f"Expected active speech: {path}")
    return signal, float(active_rms), float(np.max(np.abs(signal)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("baseline", type=Path)
    parser.add_argument("adapter", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    sides = {"baseline": args.baseline, "adapter": args.adapter}
    for name in sides:
        (args.output / name).mkdir(parents=True, exist_ok=True)
    for clip in catalogue():
        if not clip.startswith("de-AT."):
            continue
        filename = clip + ".wav"
        pair = {name: read(path / filename) for name, path in sides.items()}
        if np.array_equal(pair["baseline"][0], pair["adapter"][0]):
            raise ValueError(f"The adapter and baseline produced the same samples for {clip}")
        target = min(10**(-23 / 20), *(0.89 * level / peak for _, level, peak in pair.values()))
        for name, (signal, level, _) in pair.items():
            sf.write(args.output / name / filename, signal * (target / level), 24000, subtype="PCM_16")
        print(f"{clip}: matched active RMS {20 * np.log10(target):.2f} dBFS")


if __name__ == "__main__":
    main()
