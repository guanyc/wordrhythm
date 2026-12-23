#!/usr/bin/env python3
"""
Build data/kids-stories.json + public/kids-stories/*.webp from the Android app.

The "My First Bible Stories" series (50 illustrated stories for little ones, 25
Old Testament + 25 New Testament) ships in the KJV Android app as
`assets/kids_stories_catalog.json` plus 480 px WebP thumbnails, and the audio
lives in the private `kjvena` R2 bucket at `sleep/en_kids/en/dayNN/voice_v4.m4a`
(read on wordrhythm.app by `worker/index.ts` under `/listen/audio/kids/`).

This script is the one bridge from the app's catalogue to the site:

  - `data/kids-stories.json` — the trimmed catalogue the /kids-stories page reads
    (title, testament, reference, theme, duration, thumb, audio URL, and the
    5 illustration plates with the second each one appears at).
  - `public/kids-stories/dayNN.webp` — the 50 thumbnails copied verbatim, so the
    story grid stays lightweight (~1 MB total instead of 13 MB of full covers).

Re-run after the app's catalogue changes:

    python3 scripts/build-kids-stories.py
"""
import json
import shutil
import sys
from pathlib import Path

ASSETS = Path(
    "/Users/guanyc/StudioProjects/KJV_CUV/MyApplication/app/src/main/assets"
)
CATALOG = ASSETS / "kids_stories_catalog.json"
THUMBS = ASSETS / "kids_stories_thumbs"

ROOT = Path("/Users/guanyc/projects/wordrhythm")
OUT_JSON = ROOT / "data" / "kids-stories.json"
OUT_THUMBS = ROOT / "public" / "kids-stories"

# Must match worker/index.ts: AUDIO_KEY_PREFIX + the page's /listen/audio/kids/dayNN.m4a.
AUDIO_VERSION = 4
# Public cards Worker: the 5 full-size illustration plates per story (shared with
# the Android app, immutable and cached at the edge).
MEDIA_BASE = "https://cards.andbible.com/media/v1"

EXPECTED_COUNT = 50
EXPECTED_PER_TESTAMENT = 25


def main() -> int:
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    stories = catalog["stories"]

    if len(stories) != EXPECTED_COUNT:
        print(
            f"expected {EXPECTED_COUNT} stories, catalogue has {len(stories)}",
            file=sys.stderr,
        )
        return 1

    OT = [s for s in stories if s["testament"] == "OT"]
    NT = [s for s in stories if s["testament"] == "NT"]
    if len(OT) != EXPECTED_PER_TESTAMENT or len(NT) != EXPECTED_PER_TESTAMENT:
        print(
            f"expected {EXPECTED_PER_TESTAMENT} OT + {EXPECTED_PER_TESTAMENT} NT, "
            f"got {len(OT)} + {len(NT)}",
            file=sys.stderr,
        )
        return 1

    days = sorted(s["day"] for s in stories)
    if days != list(range(1, EXPECTED_COUNT + 1)):
        print("story days are not 1..50", file=sys.stderr)
        return 1

    if catalog.get("audio_version") != AUDIO_VERSION:
        print(
            f"catalogue audio_version is {catalog.get('audio_version')}, "
            f"script/worker expect {AUDIO_VERSION}",
            file=sys.stderr,
        )
        return 1

    OUT_THUMBS.mkdir(parents=True, exist_ok=True)
    rows = []
    for story in sorted(stories, key=lambda s: s["day"]):
        day = story["day"]
        day_dir = f"day{day:02d}"
        thumb_src = THUMBS / f"{day_dir}.webp"
        if not thumb_src.is_file():
            print(f"missing thumbnail {thumb_src}", file=sys.stderr)
            return 1
        shutil.copyfile(thumb_src, OUT_THUMBS / f"{day_dir}.webp")
        shots = sorted(story["shots"], key=lambda s: float(s["start_s"]))
        plates = [
            {
                "startSec": round(float(shot["start_s"]), 2),
                "url": f"{MEDIA_BASE}/{shot['path']}",
            }
            for shot in shots
        ]
        # Line-level narration captions, only for stories whose catalogue ships them (the
        # Android studio tool adds a `captions` array with start_s/end_s/text per line).
        raw_captions = sorted(
            story.get("captions", []), key=lambda c: float(c["start_s"])
        )
        captions = [
            {
                "startSec": round(float(c["start_s"]), 2),
                "endSec": round(float(c["end_s"]), 2),
                "text": c["text"],
            }
            for c in raw_captions
            if c.get("text")
        ]
        row = {
            "day": day,
            "slug": story["slug"],
            "title": story["title"],
            "testament": story["testament"],
            "scripture": story["scripture_ref"],
            "reference": story["reference"],
            "theme": story["theme"],
            "ageBand": story["age_band"],
            "durationSec": round(story["duration_s"]),
            "thumb": f"/kids-stories/{day_dir}.webp",
            "plates": plates,
            "audio": f"/listen/audio/kids/{day_dir}.m4a",
        }
        if captions:
            row["captions"] = captions
        rows.append(row)

    out = {
        "generatedFrom": "MyApplication/app/src/main/assets/kids_stories_catalog.json",
        "series": catalog["title"],
        "subtitle": catalog["subtitle"],
        "audioVersion": AUDIO_VERSION,
        "stories": rows,
    }
    OUT_JSON.write_text(
        json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(
        f"wrote {OUT_JSON.relative_to(ROOT)} ({len(rows)} stories) and "
        f"{len(rows)} thumbnails in {OUT_THUMBS.relative_to(ROOT)}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
