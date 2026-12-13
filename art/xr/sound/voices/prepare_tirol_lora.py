"""Build the North Tyrol pilot manifest from local word-timestamp ASR exports."""

import argparse
import json
from pathlib import Path
import re


# Only interviewee turns. The evaluation ranges reserve whole utterance spans.
SOURCES = {
    "steffi": {
        "prompt": [6, 12],
        "train": [(13.58, 38.31), (39, 68)],
        "eval": [(67.7, 74.28), (93.8, 101.1)],
        "replacements": {"Billersee-Deuer": "Billerseetaler", "Hauchdeutschen": "Hochdeutschen", "ungepasst": "angepasst"},
    },
    "marie": {
        "prompt": [47.5, 53.5],
        "train": [(28.48, 38.15), (54, 64), (86, 106), (108, 118.5)],
        "eval": [(118.8, 128.66)],
        "replacements": {"Batschat": "batschat"},
    },
    "hanna": {
        "prompt": [19.5, 25.5],
        "train": [(89.1, 97.8), (100.4, 102.2), (118.8, 131.6), (132.7, 138.64)],
        "eval": [(139, 146.6)],
        "replacements": {"Frittatten": "Frittaten"},
    },
}


def split_words(words):
    while words:
        if words[-1]["end"] - words[0]["start"] <= 8.5:
            yield words
            return
        candidates = [i for i in range(1, len(words)) if 2.6 <= words[i - 1]["end"] - words[0]["start"] <= 7.7]
        if not candidates:
            return
        cut = max(candidates, key=lambda i: (words[i]["start"] - words[i - 1]["end"]
                                             + (0.45 if words[i - 1]["text"].rstrip().endswith(('.', ',', '?', '!')) else 0)))
        yield words[:cut]
        words = words[cut:]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="contains steffi-asr.json, marie-asr.json and hanna-asr.json")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    rows = []
    for source, selections in SOURCES.items():
        segments = json.loads((args.directory / f"{source}-asr.json").read_text(encoding="utf-8"))
        for split in ("train", "eval"):
            for left, right in selections[split]:
                for segment in segments:
                    if segment["logprob"] < -1:
                        continue
                    words = [w for w in segment["words"] if w["start"] >= left and w["end"] <= right]
                    for chunk in split_words(words):
                        start, end = chunk[0]["start"], chunk[-1]["end"]
                        text = "".join(word["text"] for word in chunk).strip()
                        if end - start < 1.6 or len(text.split()) < 3:
                            continue
                        for before, after in selections["replacements"].items():
                            text = re.sub(rf"\b{re.escape(before)}\b", after, text)
                        rows.append(dict(file=f"{source}.mp3", split=split, start=round(max(left, start - 0.03), 2),
                                         end=round(min(right, end + 0.05), 2), text=text, prompt=selections["prompt"]))
    args.output.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for row in rows:
        print(row["split"], row["file"], row["start"], row["end"], row["text"])


if __name__ == "__main__":
    main()
