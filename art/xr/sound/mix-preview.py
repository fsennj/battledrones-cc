"""Render the local TON-1 mix using the existing XR cue preview and voice assets."""

from argparse import ArgumentParser
import json
from math import gcd
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory

import numpy as np
from scipy.signal import butter, resample_poly, sosfiltfilt
import soundfile as sf


ROOT = Path(__file__).resolve().parent
MUSIC = ROOT / "music/stahltrieb/langfassungen/08-nachtkonvoi.mp3"
VOICES = ROOT / "voices/samples"
RATE = 48_000
DURATION = 27
EVENTS = (
    ("briefing", "de-AT.condor.move.wav", 0.65, -20),
    ("selection", "selection", 4.80, -24),
    ("destination", "destination", 5.60, -24),
    ("motor", "wasp-flight", 8.85, -24),
    ("radio_cue", "relay-radio", 9.30, -24),
    ("radio_voice", "de-AT.relay.radio.wav", 10.05, -20),
    ("complete", "de-AT.command.complete.wav", 17.00, -20),
)
SPEECH = {"briefing", "radio_voice", "complete"}


def stereo(path, *, seconds=None):
    with sf.SoundFile(path) as source:
        rate = source.samplerate
        signal = source.read(round(rate * seconds) if seconds else -1, dtype="float64", always_2d=True)
    if signal.shape[1] == 1:
        signal = np.repeat(signal, 2, axis=1)
    if signal.shape[1] != 2 or not len(signal):
        raise ValueError(f"Expected mono or stereo audio in {path}")
    divisor = gcd(RATE, rate)
    return signal if rate == RATE else resample_poly(signal, RATE // divisor, rate // divisor, axis=0)


def level(signal):
    return 20 * np.log10(max(1e-12, np.sqrt(np.mean(signal * signal))))


def at_level(signal, target, *, ceiling=-5):
    peak = 20 * np.log10(max(1e-12, np.max(np.abs(signal))))
    return signal * 10 ** (min(target - level(signal), ceiling - peak) / 20)


def mix(output):
    frames = RATE * DURATION
    time = np.arange(frames) / RATE
    music = stereo(MUSIC, seconds=DURATION)
    if len(music) != frames:
        raise ValueError("Music excerpt is too short")
    music = at_level(music, -27)
    music *= np.interp(time, [0, 0.24, 25.15, DURATION], [0, 1, 1, 0])[:, None]
    duck = np.zeros(frames)
    foreground = {}

    with TemporaryDirectory() as directory:
        for name, source, start, target in EVENTS:
            path = VOICES / source if source.endswith(".wav") else Path(directory) / f"{source}.wav"
            if not source.endswith(".wav"):
                run(["node", str(ROOT / "preview.mjs"), "zillertal", str(path), source], check=True, capture_output=True)
            sound = stereo(path)
            fade = np.linspace(0, 1, RATE // 100, endpoint=True)
            sound[:len(fade)] *= fade[:, None]
            sound[-len(fade):] *= fade[::-1, None]
            sound = at_level(sound, target)
            first = round(start * RATE)
            last = first + len(sound)
            end = last / RATE
            if last > frames:
                raise ValueError(f"Event exceeds the mix: {name}")
            stem = np.zeros_like(music)
            stem[first:last] = sound
            foreground[name] = (stem, first, last)

            depth, attack, release = (10, 0.16, 0.55) if name in SPEECH else (5, 0.08, 0.28)
            if name == "motor":
                depth, attack, release = 4, 0.16, 0.38
            reduction = np.interp(time, [start - attack, start, end, end + release], [0, depth, depth, 0])
            duck = np.maximum(duck, reduction)

    bed = music * 10 ** (-duck[:, None] / 20)
    master = bed + sum(stem for stem, _, _ in foreground.values())
    peak = float(20 * np.log10(np.max(np.abs(resample_poly(master, 4, 1, axis=0)))))
    if peak >= -1 or not np.isfinite(master).all():
        raise ValueError(f"Invalid mix or insufficient headroom: {peak:.2f} dBTP")

    metrics = {}
    for name, (stem, first, last) in foreground.items():
        low, high = (85, 500) if name == "motor" else (300, 3500)
        band = butter(4, (low, high), fs=RATE, btype="bandpass", output="sos")
        background = master - stem
        foreground_level = level(sosfiltfilt(band, stem[first:last], axis=0))
        background_level = level(sosfiltfilt(band, background[first:last], axis=0))
        metrics[name] = {
            "start_s": first / RATE, "end_s": last / RATE,
            "band_hz": [low, high], "margin_db": round(foreground_level - background_level, 2),
            "music_reduction_db": round(level(music[first:last]) - level(bed[first:last]), 2),
        }
    output.parent.mkdir(parents=True, exist_ok=True)
    sf.write(output, master, RATE, subtype="PCM_16")
    return {"seconds": DURATION, "rate": RATE, "rms_dbfs": round(level(master), 2),
            "estimated_true_peak_dbtp": round(peak, 2), "events": metrics}


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, nargs="?", default=ROOT / "ton-1-nachtkonvoi.wav")
    print(json.dumps(mix(parser.parse_args().output), indent=2))
