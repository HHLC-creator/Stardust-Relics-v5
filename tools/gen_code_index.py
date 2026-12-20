# -*- coding: utf-8 -*-
"""Generate a compact SYSTEM_INDEX.md for the latest Stardust Relics src/ directory."""
from __future__ import annotations

import argparse
import datetime
import re
from pathlib import Path

WS_ROOT = Path(__file__).resolve().parent.parent
OUT_FILE = WS_ROOT / "SYSTEM_INDEX.md"

FN_RE = re.compile(r"^(?:async\s+)?function\s+([A-Za-z0-9_$]+)\s*\(")
CONST_RE = re.compile(r"^(?:const|let)\s+([A-Z0-9_]{4,}|[A-Za-z0-9_$]+(?:22|23|24|30|37|43|447|451|454|459|460)[A-Za-z0-9_$]*)\s*=")
INCLUDE_RE = re.compile(r"/\*\s*@include\s+([^\s*]+)\s*\*/")


def find_latest_dev_dir() -> Path:
    cands = [p for p in WS_ROOT.iterdir() if p.is_dir() and p.name.startswith("development-")]
    if not cands:
        raise FileNotFoundError("No development-* directory found")

    def sort_key(p: Path):
        nums = [int(n) for n in re.findall(r"\d+", p.name)]
        return (nums, p.name)

    return sorted(cands, key=sort_key)[-1]


def scan_file(fp: Path, rel: str) -> dict:
    text = fp.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    size_kb = fp.stat().st_size / 1024.0
    funcs: list[tuple[str, int]] = []
    long_lines: list[tuple[int, int]] = []

    for idx, line in enumerate(lines, start=1):
        if len(line) >= 2000:
            long_lines.append((idx, len(line)))
        stripped = line.lstrip()
        m = FN_RE.match(stripped)
        if m:
            funcs.append((m.group(1), idx))
            continue
        if len(line) - len(stripped) <= 1:
            mc = CONST_RE.match(stripped)
            if mc:
                funcs.append((mc.group(1), idx))

    return {
        "rel": rel,
        "size_kb": size_kb,
        "lines": len(lines),
        "funcs": funcs,
        "long_lines": long_lines,
    }


def group_key(rel: str) -> str:
    parts = rel.split("/")
    if len(parts) >= 3 and parts[0] == "js":
        return f"js/{parts[1]}"
    if len(parts) >= 2:
        return parts[0]
    return "root"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dir", help="Specific development-* directory name or path")
    args = parser.parse_args()

    dev_dir = Path(args.dir) if args.dir else find_latest_dev_dir()
    if not dev_dir.is_absolute():
        dev_dir = WS_ROOT / dev_dir
    src_dir = dev_dir / "src"
    index_html = src_dir / "index.html"

    ordered_rels: list[str] = []
    if index_html.exists():
        html_txt = index_html.read_text(encoding="utf-8", errors="replace")
        ordered_rels = INCLUDE_RE.findall(html_txt)

    all_files = sorted(
        [p.relative_to(src_dir).as_posix() for p in src_dir.rglob("*") if p.is_file() and p.suffix in {".js", ".css", ".html"}]
    )
    seen = set(ordered_rels)
    merged = ["index.html"] + [r for r in ordered_rels if (src_dir / r).exists()] + [
        r for r in all_files if r not in seen and r != "index.html"
    ]

    records = [scan_file(src_dir / r, r) for r in merged]
    groups: dict[str, list[dict]] = {}
    for rec in records:
        groups.setdefault(group_key(rec["rel"]), []).append(rec)

    now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    out: list[str] = [
        "# 《星屑遗迹》源码与符号速查索引（SYSTEM_INDEX）",
        "",
        f"> 自动生成于 {now} · 对应目录：`{dev_dir.name}/src/`（共 {len(records)} 个文件，{sum(r['lines'] for r in records)} 行）",
        "> 用法：先在此表定位模块与函数行号，再用 `read_file(StartLine, EndLine)` 精确读取。标有 `⚠超长单行` 的行禁止整行直读。",
        "",
    ]

    long_warnings = []
    for rec in records:
        for ln, ch in rec["long_lines"]:
            long_warnings.append(f"`{rec['rel']}:{ln}` ({ch} chars)")
    if long_warnings:
        out.append("## ⚠ 超长单行防误读清单（勿整块直读，会瞬间吃满 46KB 截断）")
        out.append("- " + "、".join(long_warnings))
        out.append("")

    group_titles = {
        "root": "入口与内联主脚本",
        "css": "样式表",
        "js/core": "核心引擎、物理绘图与音频",
        "js/ui": "菜单、地图、星环、星引与 HUD",
        "js/battle": "战斗、星能、成长与一二章首领",
        "js/chapter1": "第一章 · 月影遗迹",
        "js/chapter2": "第二章 · 幽蓝深林",
        "js/chapter3": "第三章 · 烬星熔城",
        "js/chapter4": "第四章 · 风下长街",
    }

    for gk, recs in groups.items():
        title = group_titles.get(gk, gk)
        out.append(f"## {title} (`{gk}`)")
        for rec in recs:
            fn_preview = ", ".join(f"`{name}`:{ln}" for name, ln in rec["funcs"][:14])
            if len(rec["funcs"]) > 14:
                fn_preview += f" …(+{len(rec['funcs']) - 14})"
            warn_tag = f" ⚠超长行:{','.join(str(x[0]) for x in rec['long_lines'])}" if rec["long_lines"] else ""
            out.append(f"- **`{rec['rel']}`** ({rec['size_kb']:.1f}KB, {rec['lines']}L{warn_tag})" + (f"：{fn_preview}" if fn_preview else ""))
        out.append("")

    OUT_FILE.write_text("\n".join(out), encoding="utf-8")
    print(f"Generated {OUT_FILE} ({OUT_FILE.stat().st_size} bytes) from {dev_dir.name}")


if __name__ == "__main__":
    main()
