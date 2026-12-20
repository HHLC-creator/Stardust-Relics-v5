# -*- coding: utf-8 -*-
"""Atomically publish a deliverable to 小G交付箱 and rebuild 00_打开小G交付台.html."""
from __future__ import annotations

import argparse
import datetime
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

BOX_DIR = Path(r"C:\Users\ASUS\Downloads\小G交付箱")
MANIFEST_PATH = BOX_DIR / "manifest.json"
BUILD_SHELF = BOX_DIR / "build_shelf.py"

CAT_SUBFOLDER = {
    "game": "游戏试玩",
    "游戏试玩": "游戏试玩",
    "doc": "产物与文档",
    "产物与文档": "产物与文档",
    "ppt": "PPT与办公",
    "PPT与办公": "PPT与办公",
    "other": "其他交付",
    "其他交付": "其他交付",
}

CAT_CANONICAL = {
    "game": "game",
    "游戏试玩": "game",
    "doc": "doc",
    "产物与文档": "doc",
    "ppt": "ppt",
    "PPT与办公": "ppt",
    "other": "other",
    "其他交付": "other",
}


def main() -> None:
    parser = argparse.ArgumentParser(description="Atomically publish a deliverable into 小G交付箱.")
    parser.add_argument("--id", required=True, help="Unique item ID in manifest.json")
    parser.add_argument("--title", required=True, help="Card title shown on 小G交付台")
    parser.add_argument("--category", required=True, choices=list(CAT_SUBFOLDER.keys()), help="Target category")
    parser.add_argument("--summary", required=True, help="Short card summary")
    parser.add_argument("--src", required=True, help="Source file path to copy into 小G交付箱")
    parser.add_argument("--box-name", help="Optional target filename inside category subfolder")
    parser.add_argument("--split-dir", help="Optional dist/split directory for playable game cards")
    parser.add_argument("--tags", default="", help="Comma-separated tags")
    parser.add_argument("--dry-run", action="store_true", help="Validate and print entry without modifying files")
    args = parser.parse_args()

    src_path = Path(args.src).resolve()
    if not src_path.is_file():
        raise FileNotFoundError(f"Source file not found: {src_path}")

    split_dir_resolved = None
    if args.split_dir:
        split_dir_resolved = Path(args.split_dir).resolve()
        if not split_dir_resolved.is_dir():
            raise FileNotFoundError(f"Split directory not found: {split_dir_resolved}")

    subfolder = CAT_SUBFOLDER[args.category]
    box_filename = args.box_name or src_path.name
    dst_rel = f"{subfolder}/{box_filename}"
    dst_path = BOX_DIR / subfolder / box_filename
    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")

    entry: dict = {
        "id": args.id,
        "title": args.title,
        "category": CAT_CANONICAL[args.category],
        "summary": args.summary,
        "boxPath": dst_rel,
        "sourcePath": str(src_path),
    }
    tags = [t.strip() for t in args.tags.split(",") if t.strip()]
    if tags:
        entry["tags"] = tags
    if split_dir_resolved:
        entry["splitDir"] = str(split_dir_resolved)

    manifest = {"version": 1, "items": []}
    if MANIFEST_PATH.exists():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        if not isinstance(manifest.get("items"), list):
            manifest["items"] = []

    items = manifest["items"]
    existing = next((it for it in items if it.get("id") == args.id), None)
    if existing:
        entry["createdAt"] = existing.get("createdAt", now_str)
        entry["updatedAt"] = now_str
        new_items = [entry if it.get("id") == args.id else it for it in items]
    else:
        entry["createdAt"] = now_str
        new_items = [entry] + items

    if args.dry_run:
        print("[DRY-RUN] Copy:", src_path, "->", dst_path)
        print("[DRY-RUN] Entry:", json.dumps(entry, ensure_ascii=False, indent=2))
        return

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src_path, dst_path)

    manifest["items"] = new_items
    tmp_manifest = MANIFEST_PATH.with_suffix(".json.tmp")
    tmp_manifest.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.replace(tmp_manifest, MANIFEST_PATH)

    subprocess.run([sys.executable, str(BUILD_SHELF)], check=True)
    print(f"Published '{args.id}' -> {dst_path}")


if __name__ == "__main__":
    main()
