# -*- coding: utf-8 -*-
"""Update both full and slim (origin + latest 5 editions) chronicles without loading full history into AI context."""
from __future__ import annotations

import argparse
import re
from pathlib import Path

WS_ROOT = Path(__file__).resolve().parent.parent
ARCH_DIR = WS_ROOT / "项目档案"
FULL_PATH = ARCH_DIR / "星屑遗迹编年史.md"
SLIM_PATH = ARCH_DIR / "星屑遗迹编年史_精简版.md"
SNAP_DIR = ARCH_DIR / "历史快照"

EDITION_HEAD_RE = re.compile(r"^#\s*《星屑遗迹》编年史\s*·\s*第.+版", re.M)


def split_editions(body: str) -> list[str]:
    matches = list(EDITION_HEAD_RE.finditer(body))
    if not matches:
        return [body.strip()] if body.strip() else []
    chunks: list[str] = []
    for idx, m in enumerate(matches):
        start = m.start()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(body)
        chunk = body[start:end].strip()
        chunk = re.sub(r"\n+---\s*$", "", chunk).strip()
        if chunk:
            chunks.append(chunk)
    return chunks


def extract_title_range(editions: list[str]) -> str:
    nums = []
    for ed in editions:
        first_line = ed.splitlines()[0]
        m = re.search(r"第(.+?)版", first_line)
        if m:
            nums.append(m.group(1))
    if len(nums) >= 2:
        return f"第 {nums[-1]}～{nums[0]} 版"
    if nums:
        return f"第 {nums[0]} 版"
    return "最近五版"


def main() -> None:
    parser = argparse.ArgumentParser(description="Prepend a new edition to both full and slim chronicles.")
    parser.add_argument("--entry", required=True, help="Path to markdown file containing the new edition block")
    parser.add_argument("--keep", type=int, default=5, help="How many latest editions to keep in slim file (default 5)")
    parser.add_argument("--snapshot", help="Optional snapshot filename inside 项目档案/历史快照/")
    parser.add_argument("--dry-run", action="store_true", help="Validate and report without writing files")
    args = parser.parse_args()

    entry_text = Path(args.entry).read_text(encoding="utf-8-sig").strip()
    if not EDITION_HEAD_RE.match(entry_text):
        raise ValueError("New entry must start with '# 《星屑遗迹》编年史 · 第XX版'")

    full_old = FULL_PATH.read_text(encoding="utf-8-sig").lstrip()
    new_full = entry_text + "\n\n---\n\n" + full_old

    slim_raw = SLIM_PATH.read_text(encoding="utf-8-sig")
    marker = "## 三、最近五个版本记录"
    pos = slim_raw.find(marker)
    if pos == -1:
        raise RuntimeError(f"Marker '{marker}' not found in {SLIM_PATH}")
    line_end = slim_raw.find("\n", pos)
    prefix = slim_raw[:pos]
    editions_body = slim_raw[line_end + 1 :].strip()

    old_editions = split_editions(editions_body)
    merged = [entry_text] + old_editions
    kept = merged[: max(1, args.keep)]
    range_label = extract_title_range(kept)
    new_slim = prefix + f"{marker}（{range_label}）\n\n" + "\n\n---\n\n".join(kept) + "\n"

    if args.dry_run:
        print(f"[DRY-RUN] full bytes: {len(full_old.encode('utf-8'))} -> {len(new_full.encode('utf-8'))}")
        print(f"[DRY-RUN] slim editions kept: {len(kept)} ({range_label}), bytes: {len(new_slim.encode('utf-8'))}")
        return

    FULL_PATH.write_text(new_full, encoding="utf-8")
    SLIM_PATH.write_text(new_slim, encoding="utf-8")
    print(f"Updated {FULL_PATH.name} ({FULL_PATH.stat().st_size} B) and {SLIM_PATH.name} ({SLIM_PATH.stat().st_size} B, {range_label})")

    if args.snapshot:
        SNAP_DIR.mkdir(parents=True, exist_ok=True)
        snap_path = SNAP_DIR / args.snapshot
        if snap_path.exists():
            raise FileExistsError(f"Refusing to overwrite existing snapshot: {snap_path}")
        snap_path.write_text(new_full, encoding="utf-8")
        print(f"Saved snapshot: {snap_path.name} ({snap_path.stat().st_size} B)")


if __name__ == "__main__":
    main()
