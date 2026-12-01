#!/usr/bin/env python3
"""Build index.html from src/template.html + src/poses.js + src/verses.json.

Usage:  python build.py
Output: index.html (a single self-contained page)
"""
import json
from pathlib import Path

root = Path(__file__).resolve().parent
src = root / "src"

template = (src / "template.html").read_text(encoding="utf-8")
poses = (src / "poses.js").read_text(encoding="utf-8")
verses = json.loads((src / "verses.json").read_text(encoding="utf-8"))

for v in verses:
    v["iast"] = v["iast"].replace("‖", "").strip()  # drop the double danda in transliteration

page = template.replace("/*POSES*/", poses).replace(
    "/*VERSES*/", json.dumps(verses, ensure_ascii=False, separators=(",", ":"))
)

out = root / "index.html"
out.write_text(page, encoding="utf-8")
print(f"Wrote {out.name}: {len(page) // 1024} KB, {len(verses)} verses")
