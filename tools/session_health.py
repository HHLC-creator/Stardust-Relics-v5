# -*- coding: utf-8 -*-
"""Read-only health check for Antigravity conversation DB and brain attachment sizes."""
from __future__ import annotations

import argparse
import os
import sqlite3
from pathlib import Path

AG_DIR = Path.home() / ".gemini" / "antigravity"


def dir_size_mb(path: Path) -> float:
    if not path.exists():
        return 0.0
    total = 0
    for root, _, files in os.walk(path):
        for f in files:
            try:
                total += (Path(root) / f).stat().st_size
            except OSError:
                pass
    return total / (1024 * 1024)


def inspect_db_ro(db_path: Path) -> dict:
    info = {"db_mb": db_path.stat().st_size / (1024 * 1024), "steps": None, "max_gen_mb": 0.0}
    try:
        conn = sqlite3.connect(f"file:{db_path.as_posix()}?mode=ro", uri=True)
        cur = conn.cursor()
        info["steps"] = cur.execute("SELECT COUNT(*) FROM steps").fetchone()[0]
        row = cur.execute("SELECT MAX(length(data)) FROM gen_metadata").fetchone()
        if row and row[0]:
            info["max_gen_mb"] = row[0] / (1024 * 1024)
        conn.close()
    except Exception as exc:
        info["error"] = str(exc)
    return info


def main() -> None:
    parser = argparse.ArgumentParser(description="Check Antigravity session DB & brain sizes (read-only).")
    parser.add_argument("--id", help="Check a specific conversation ID (default: top 8 largest DBs)")
    parser.add_argument("--warn-db-mb", type=float, default=50.0)
    parser.add_argument("--warn-scratch-mb", type=float, default=1000.0)
    args = parser.parse_args()

    conv_dir = AG_DIR / "conversations"
    brain_root = AG_DIR / "brain"

    if args.id:
        dbs = [conv_dir / f"{args.id}.db"]
    else:
        dbs = sorted(conv_dir.glob("*.db"), key=lambda p: p.stat().st_size, reverse=True)[:8]

    for db in dbs:
        if not db.exists():
            print(f"[MISS] {db}")
            continue
        cid = db.stem
        info = inspect_db_ro(db)
        b_mb = dir_size_mb(brain_root / cid)
        s_mb = dir_size_mb(brain_root / cid / "scratch")
        warns = []
        if info["db_mb"] >= args.warn_db_mb:
            warns.append(f"DB>{args.warn_db_mb:.0f}MB")
        if info["max_gen_mb"] >= 20.0:
            warns.append("SINGLE_GEN_ROW>20MB")
        if s_mb >= args.warn_scratch_mb:
            warns.append(f"SCRATCH>{args.warn_scratch_mb:.0f}MB")
        flag = f"[WARN: {','.join(warns)}]" if warns else "[OK]"
        print(
            f"{flag} {cid} | db={info['db_mb']:.2f}MB | steps={info['steps']} | "
            f"max_gen={info['max_gen_mb']:.2f}MB | brain={b_mb:.1f}MB (scratch={s_mb:.1f}MB)"
        )


if __name__ == "__main__":
    main()
