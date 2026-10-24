#!/usr/bin/env python3
"""Rebuild public/lyrics.json from the open Amharic gospel lyrics dataset.

Source: https://github.com/zekarias-tilahun/am-gospel-songs  (CC0-1.0)
        file `lyrics.tsv`, columns:
        singer_name_am, album_title_am, track_title_am, volume, year, lyrics

Usage:
    curl -sLO https://raw.githubusercontent.com/zekarias-tilahun/am-gospel-songs/master/lyrics.tsv
    python3 scripts/build_lyrics.py lyrics.tsv

The script cleans each entry (drops nickname quotes and the Ethiopic word
separator, collapses the ` | ` line markers into real lines), tags a category
from the release year and the wording of the lyrics, removes duplicates, and
writes the compact library the app fetches at start-up.
"""

import csv
import json
import re
import sys

OUT = "public/lyrics.json"
SEP = "፡"  # ethiopic colon used as a word separator in the source data
CATEGORIES = ["Worship", "Praise", "Choir", "Youth", "Old Mezmur"]


def clean_name(s):
    s = re.sub(r"'[^']*'", "", s or "")
    s = s.replace(SEP, " ")
    return re.sub(r"\s+", " ", s).strip(" .,-")


def clean_lines(raw):
    out = []
    for p in re.split(r"\s*\|\s*", raw or ""):
        p = re.sub(r"\s+", " ", p).strip()
        if p:
            out.append(p)
    return out


def year_of(row):
    m = re.match(r"(\d{4})", row.get("year") or "")
    if m and 1950 <= int(m.group(1)) <= 2025:
        return int(m.group(1))
    return None


def category(title, lyrics, singer, yr):
    if yr and yr < 2000:
        return "Old Mezmur"
    if re.search(r"እና|ከ.{0,20}ጋር|ኮራል|choir|መዘምራን", singer, re.I):
        return "Choir"
    if re.search(r"ወጣት|ወጣቶች|ልጅነት", title + " " + lyrics):
        return "Youth"
    if re.search(r"ምስጋና|አመሰግን|መስገን|ሃሉያ|ደስታ|ክብር", lyrics):
        return "Praise"
    return "Worship"


def build(src):
    csv.field_size_limit(10**8)
    with open(src, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))

    seen, songs = set(), []
    for r in rows:
        title = clean_name(r.get("track_title_am"))
        singer = clean_name(r.get("singer_name_am"))
        lines = clean_lines(r.get("lyrics"))
        if not title or not singer or len(lines) < 4:
            continue
        body = "\n".join(lines)
        if len(body) < 150:
            continue
        key = (title.lower(), singer.lower())
        if key in seen:
            continue
        seen.add(key)
        yr = year_of(r)
        songs.append(
            {
                "title": title,
                "artist": singer,
                "year": yr,
                "category": category(title, body, singer, yr),
                "lyrics": body,
            }
        )

    songs.sort(key=lambda s: (s["artist"], s["title"]))
    out = [dict(s, id=i) for i, s in enumerate(songs, 1)]
    for s in out:
        assert s["category"] in CATEGORIES, s["category"]
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(out)} songs -> {OUT}")


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "lyrics.tsv")
