"""Build v5.13.1 开发预览75《熔盾固门》 as split, offline HTML, or code-only AI export."""

import argparse
import base64
import json
import re
import shutil
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "src"
DIST = ROOT / "dist"
OFFLINE = "星屑遗迹_v5.13.1_预览75_熔盾固门.html"
SFX_MARKER = "<!-- @sfx-data -->"
INCLUDE = re.compile(r"/\* @include ([a-z0-9/.-]+) \*/")
ASSET = re.compile(r"assets/(?:audio|img)/[a-zA-Z0-9_/-]+\.(?:mp3|webp|png|svg)\b")
MIME = {".mp3": "audio/mpeg", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml"}
IMAGE_MAPS = ("src", "SC22_SRC", "SC23_SRC", "SC23W_SRC")
MAP_DIRS = ("sr-art", "sc22", "sc23", "sc23w")


def assemble():
    template = (SOURCE / "index.html").read_text(encoding="utf-8")
    modules = tuple(dict.fromkeys(INCLUDE.findall(template)))
    html = INCLUDE.sub(lambda match: (SOURCE / match[1]).read_text(encoding="utf-8"), template)
    return html, modules


def pack_offline(html):
    def embed(match):
        relative = match[0]
        asset = ROOT / relative
        payload = base64.b64encode(asset.read_bytes()).decode("ascii")
        if asset.parent.name in MAP_DIRS:
            return payload
        return f"data:{MIME[asset.suffix]};base64,{payload}"

    for name in IMAGE_MAPS:
        # The original WebP maps store payloads separately from their MIME prefix.
        html = html.replace(f"im.src={name}[k]", (
            'im.src="data:image/webp;base64,"+src[k]' if name == "src"
            else f"im.src='data:image/webp;base64,'+{name}[k]"
        ))
    return ASSET.sub(embed, html)


def embed_sfx(html, *, split):
    if html.count(SFX_MARKER) != 1:
        raise ValueError(f"Expected exactly one {SFX_MARKER} in src/index.html")
    samples = {}
    for sample in sorted((ROOT / "assets/audio/sfx").glob("*.mp3")):
        payload = base64.b64encode(sample.read_bytes()).decode("ascii")
        samples[sample.stem] = f"data:audio/mpeg;base64,{payload}"
    data = json.dumps(samples, separators=(",", ":"))
    split_attr = " data-split" if split else ""
    return html.replace(SFX_MARKER, (
        f'<script id="sfx-data50"{split_attr}>window.STARDUST_SFX_DATA50={data};</script>'
    ))


def export_ai(modules):
    folder = DIST / "ai"
    files = ("index.html", *modules)
    for name in files:
        target = folder / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(SOURCE / name, target)
    with ZipFile(DIST / "星屑遗迹_AI协作_预览75.zip", "w", ZIP_DEFLATED) as archive:
        for name in files:
            archive.write(folder / name, name)
    return folder


def build(mode):
    html, modules = assemble()
    DIST.mkdir(exist_ok=True)
    if mode == "ai":
        return export_ai(modules)
    if mode == "split":
        folder = DIST / "split"
        shutil.copytree(ROOT / "assets", folder / "assets", dirs_exist_ok=True)
        # Keep the generated forest art set in sync after asset retirements.
        for image in (folder / "assets/img/ch2").glob("*.webp"):
            if not (ROOT / image.relative_to(folder)).exists():
                image.unlink()
        target = folder / "index.html"
    else:
        target = DIST / OFFLINE
        html = pack_offline(html)
    target.write_bytes(embed_sfx(html, split=(mode == "split")).encode("utf-8"))
    return target


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mode", choices=("split", "single", "ai", "all"), default="split")
    args = parser.parse_args()
    modes = ("split", "single", "ai") if args.mode == "all" else (args.mode,)
    for item in modes:
        print(build(item).relative_to(ROOT))
