"""Check rendered XR voice clips and record reviewed takes by file hash."""

import argparse
from array import array
from hashlib import sha256
import io
import json
from math import sqrt
from pathlib import Path
import re
import sys
import wave

ROOT = Path(__file__).resolve().parent
HEARING_CRITERIA = ("intelligibility", "accent", "register", "delivery")
MIN_STARS = 4
ACTIVITY_RATIO = 0.015


def technical_checks(data, text):
    try:
        with wave.open(io.BytesIO(data)) as wav:
            if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) != (1, 2, 24000):
                return {"mono_pcm_24khz": False}
            samples = array("h", wav.readframes(wav.getnframes()))
            if sys.byteorder != "little":
                samples.byteswap()
    except (EOFError, ValueError, wave.Error):
        return {"mono_pcm_24khz": False}

    if not samples:
        return {"mono_pcm_24khz": False}
    peak = max(map(abs, samples))
    rms = sqrt(sum(value * value for value in samples) / len(samples))
    levels = [
        sqrt(sum(value * value for value in samples[i:i + 240]) / len(samples[i:i + 240]))
        for i in range(0, len(samples), 240)
    ]
    active = [i for i, level in enumerate(levels) if level > max(150, ACTIVITY_RATIO * peak)]
    words = len(re.findall(r"[^\W_]+(?:['’][^\W_]+)*", text))
    seconds = len(samples) / 24000
    return {
        "mono_pcm_24khz": True,
        "level_without_clipping": 2000 <= peak <= 30000 and rms >= 650,
        "clean_edges": bool(active and abs(samples[0]) <= 1 and abs(samples[-1]) <= 1
                            and active[0] <= 16 and len(levels) - active[-1] <= 28),
        "speech_continuity": bool(len(active) >= 17 and len(active) >= 0.28 * len(levels)
                                  and all(b - a <= 86 for a, b in zip(active, active[1:]))),
        "timing_for_line_length": max(0.55, words * 0.10) <= seconds <= words * 0.66 + 0.45,
    }


def passes(checks):
    return (checks.get("mono_pcm_24khz") and checks.get("level_without_clipping")
            and sum(checks.values()) >= MIN_STARS)


def catalogue():
    packs = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
    return {f"{locale}.{line['unit']}.{line['event']}": line["text"]
            for locale, pack in packs.items() for line in pack["lines"] if line["event"] != "banter"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--samples", type=Path, default=ROOT / "samples")
    parser.add_argument("--reviews", type=Path, help="JSON with listening scores and file hashes")
    parser.add_argument("--template", type=Path, help="write a blank review JSON for these exact files")
    args = parser.parse_args()
    reviews = json.loads(args.reviews.read_text(encoding="utf-8")) if args.reviews else {}
    template = {}
    failures = 0
    for line_id, text in catalogue().items():
        clip = args.samples / f"{line_id}.wav"
        if not clip.is_file():
            print(f"FAIL {line_id}: missing WAV")
            failures += 1
            continue
        data = clip.read_bytes()
        digest = sha256(data).hexdigest()
        checks = technical_checks(data, text)
        technical_ok = passes(checks)
        review = reviews.get(line_id)
        if not isinstance(review, dict):
            review = {}
        hearing_ok = (review.get("sha256") == digest
                      and all(type(review.get(key)) is int and MIN_STARS <= review[key] <= 5
                              for key in HEARING_CRITERIA))
        gaps = ", ".join(name for name, done in checks.items() if not done)
        print(f"{line_id}: Technik {sum(checks.values())}/5"
              + (f" ({gaps})" if gaps else "")
              + f" | Hörwertung {'bestanden' if hearing_ok else 'offen'}")
        template[line_id] = {"sha256": digest, "text": text, **dict.fromkeys(HEARING_CRITERIA)}
        failures += not technical_ok or bool(args.reviews and not hearing_ok)
    if args.template:
        with args.template.open("x", encoding="utf-8") as out:
            json.dump(template, out, indent=2, ensure_ascii=False)
            out.write("\n")
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main())
