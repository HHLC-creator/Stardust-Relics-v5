# -*- coding: utf-8 -*-
"""Search only the latest development-*/src/ directory with bounded line output."""
from __future__ import annotations

import argparse
import re
from pathlib import Path

WS_ROOT = Path(__file__).resolve().parent.parent


def find_latest_dev_dir() -> Path:
    cands = [p for p in WS_ROOT.iterdir() if p.is_dir() and p.name.startswith("development-")]
    if not cands:
        raise FileNotFoundError("No development-* directory found")

    def sort_key(p: Path):
        return ([int(n) for n in re.findall(r"\d+", p.name)], p.name)

    return sorted(cands, key=sort_key)[-1]


def main() -> None:
    parser = argparse.ArgumentParser(description="Search latest Stardust Relics src/ without hitting old previews or flooding long lines.")
    parser.add_argument("pattern", help="Regex or text to search (case-insensitive by default)")
    parser.add_argument("--case", action="store_true", help="Case-sensitive match")
    parser.add_argument("--limit", type=int, default=30, help="Max matches to print (default 30)")
    parser.add_argument("--max-chars", type=int, default=120, help="Max characters shown per matched line")
    args = parser.parse_args()

    flags = 0 if args.case else re.IGNORECASE
    rx = re.compile(args.pattern, flags)
    dev_dir = find_latest_dev_dir()
    src_dir = dev_dir / "src"

    hits = []
    for fp in sorted(src_dir.rglob("*")):
        if not fp.is_file() or fp.suffix not in {".js", ".css", ".html"}:
            continue
        rel = fp.relative_to(src_dir).as_posix()
        for ln, line in enumerate(fp.read_text(encoding="utf-8", errors="replace").splitlines(), start=1):
            if rx.search(line):
                snippet = line.strip()
                if len(snippet) > args.max_chars:
                    snippet = snippet[: args.max_chars] + f" ...[总长 {len(line)} 字已截断]"
                hits.append((rel, ln, snippet))

    print(f"[Scope: {dev_dir.name}/src/] matches={len(hits)} (showing up to {args.limit})")
    for rel, ln, snippet in hits[: args.limit]:
        print(f"  {rel}:{ln} | {snippet}")


if __name__ == "__main__":
    main()
