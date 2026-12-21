#!/usr/bin/env python3
"""
Build data/sleep-audio.json from the Android app's sleep scripts + the KJV text.

The KJV app ships a 365-night Sleep Audio series ("KJV Top365"): one calm
episode per day of the year, each built around a single verse. The audio lives
in the private `kjvena` R2 bucket at
`sleep/top365/developed/day{N}/voice_v1.m4a` (read on wordrhythm.app by
`worker/index.ts` under `/listen/audio/sleep/dayNNN.m4a`).

The episode list (which verse belongs to which day, and how long the track
runs) comes from `assets/sleep_top365_scripts.json` — the `sleep_top365_us_dayN_v1`
entries, which is the classic voice the app plays by default. The verse text
itself is joined from the site's own `public/kjv-data/` so the page and the KJV
reader can never disagree.

Re-run after the app's sleep scripts or the KJV data change:

    python3 scripts/build-sleep-audio.py
"""
import json
import re
import sys
from pathlib import Path

ASSETS = Path(
    "/Users/guanyc/StudioProjects/KJV_CUV/MyApplication/app/src/main/assets"
)
SCRIPTS = ASSETS / "sleep_top365_scripts.json"

ROOT = Path("/Users/guanyc/projects/wordrhythm")
KJV_DATA = ROOT / "public" / "kjv-data"
OUT_JSON = ROOT / "data" / "sleep-audio.json"

# Must match worker/index.ts: SLEEP_AUDIO_EPISODE_COUNT / SLEEP_AUDIO_VOICE_VERSION
# and the page's /listen/audio/sleep/dayNNN.m4a.
EPISODE_COUNT = 365
VOICE_VERSION = 1

REFERENCE_RE = re.compile(r"^(.+) (\d+):(\d+)$")


def main() -> int:
    scripts = json.loads(SCRIPTS.read_text(encoding="utf-8"))
    episodes = scripts["episodes"]

    books = json.loads((KJV_DATA / "books.json").read_text(encoding="utf-8"))
    slug_by_name = {b["name"]: b["slug"] for b in books["books"]}
    book_text: dict[str, dict] = {}

    rows = []
    for day in range(1, EPISODE_COUNT + 1):
        key = f"sleep_top365_us_day{day}_v1"
        entry = episodes.get(key)
        if not entry:
            print(f"missing episode {key}", file=sys.stderr)
            return 1
        reference = entry["reference"].strip()
        match = REFERENCE_RE.match(reference)
        if not match:
            print(f"day {day}: cannot parse reference {reference!r}", file=sys.stderr)
            return 1
        book_name, chapter, verse = match.group(1), match.group(2), int(match.group(3))
        slug = slug_by_name.get(book_name)
        if not slug:
            print(f"day {day}: unknown book {book_name!r}", file=sys.stderr)
            return 1
        if slug not in book_text:
            book_text[slug] = json.loads(
                (KJV_DATA / f"{slug}.json").read_text(encoding="utf-8")
            )
        verses = book_text[slug].get(chapter)
        if not verses or verse < 1 or verse > len(verses):
            print(
                f"day {day}: {reference} is not in the KJV data", file=sys.stderr
            )
            return 1
        rows.append(
            {
                "day": day,
                "reference": reference,
                "verse": verses[verse - 1],
                "durationSec": round(entry["duration_s"]),
                "audio": f"/listen/audio/sleep/day{day:03d}.m4a",
            }
        )

    out = {
        "generatedFrom": "MyApplication/app/src/main/assets/sleep_top365_scripts.json",
        "series": "Sleep Audio",
        "voiceVersion": VOICE_VERSION,
        "episodeCount": EPISODE_COUNT,
        "episodes": rows,
    }
    OUT_JSON.write_text(
        json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"wrote {OUT_JSON.relative_to(ROOT)} ({len(rows)} episodes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
