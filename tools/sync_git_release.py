#!/usr/bin/env python3
"""
《星屑遗迹》Git 单主干去重演进同步工具 (Stardust Git Release Syncer)

核心理念：
- 独立纯净源码仓（默认 ../Stardust-Relics-v5）只保存唯一一套 `game/`（src/ + assets/ + build.py）、
  `tools/` 与公开版 `项目档案/`（纯 Markdown 编年史与核心文档），绝不提交可重建的 40MB+ dist/ 成品单文件、
  原始录屏、临时 QA 截图包或任何私人/敏感文件。
- 每次新版本交付（vX.Y.Z 预览NN）按时间线追加 1 次干净 Commit + 1 个 Annotated Tag（vX.Y.Z-previewNN），
  Git 底层自动按内容哈希去重（17 个版本合并仅 ~40 MB），任意历史版本皆可 1 秒 checkout + build.py 原样重建！

用法示例：
  # 首次全量按序导入预览 42 ~ 最新版
  D:/components/python/py312/python.exe tools/sync_git_release.py --bootstrap

  # 后续每次新交付版本同步提交并打 Tag（加 --push 同时推送远端）
  D:/components/python/py312/python.exe tools/sync_git_release.py --dir development-v5.7.4-preview59 --title "第二章绿荆棘与第五章细节精修" --push
"""

import argparse
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

WORKSPACE = Path(__file__).resolve().parent.parent
DEFAULT_REPO = WORKSPACE.parent / "Stardust-Relics-v5"
GIT_CANDIDATES = [
    r"C:\Program Files\Git\cmd\git.exe",
    r"C:\Program Files\Git\bin\git.exe",
    "git",
]
PREVIEW_RE = re.compile(r"^development-v(\d+\.\d+\.\d+)-preview(\d+)$")
MAX_FILE_BYTES = 25 * 1024 * 1024  # 25MB 单文件安全红线（严防误传 46MB 单文件 HTML 或大视频）

GITIGNORE_TEXT = """# Build artifacts (100% rebuildable via `python game/build.py --mode all`)
dist/
game/dist/
*.zip
*.mp4
*.mov
*.mkv
*.wav

# Local QA / temp / editor caches
__pycache__/
*.pyc
.DS_Store
Thumbs.db
*.log
.env
*.pem
*.key
"""

README_TEMPLATE = """# 星屑遗迹 · Stardust Ruins（v5 现代分包源码演进仓）

本仓库为《星屑遗迹》自 **v5.4.1 开发预览42** 分包工程时代以来的**纯净源码单主干仓库**：

- **零冗余去重存储**：仓库仅维护唯一一套 `game/src/`、`game/assets/`、`game/build.py`、研发工具 `tools/` 与公开编年史档案，不存放可一键重建的 40MB+ 离线单文件 HTML。
- **任意历史版本 1 秒无损重建**：每个历史预览均对应独立 Git Commit 与 Tag（如 `v5.5.4-preview52`、`v5.6.0-preview54`、`v5.7.0-preview55`、`v5.7.3-preview58`）。
- **历史早期归档（原型 ～ 预览39）**：完整保留于初代归档仓库 `HHLC-creator/Stardust-Relics`。

## 本地构建与试玩

```bash
# 1. 构建分包试玩版（输出 game/dist/split/index.html）
python game/build.py --mode split

# 2. 构建离线单文件 HTML（输出 game/dist/星屑遗迹_*.html）
python game/build.py --mode single

# 3. 一次构建分包 + 单文件 + AI 协作纯代码包
python game/build.py --mode all
```

## 回到任意历史预览版本

```bash
git tag -l "v*"
git checkout v5.7.0-preview55
python game/build.py --mode all
```

## 当前最新版本

- **{latest_tag}**（{latest_title}）
"""


def find_git():
    for c in GIT_CANDIDATES:
        if os.path.isabs(c):
            if os.path.exists(c):
                return c
        else:
            found = shutil.which(c)
            if found:
                return found
    raise FileNotFoundError("未找到 git.exe，请先安装 Git for Windows。")


def run_git(git_exe, repo, args, check=True):
    env = os.environ.copy()
    env.setdefault("GIT_TERMINAL_PROMPT", "0")
    res = subprocess.run(
        [git_exe, "-C", str(repo), *args],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        env=env,
    )
    if check and res.returncode != 0:
        raise RuntimeError(f"git {' '.join(args)} failed ({res.returncode}):\n{res.stdout}\n{res.stderr}")
    return res


def extract_title(ver_dir: Path) -> str:
    idx = ver_dir / "src" / "index.html"
    if idx.exists():
        head = idx.read_text(encoding="utf-8", errors="ignore")[:800]
        m = re.search(r"<title>(.*?)</title>", head)
        if m:
            return m.group(1).strip()
    return ver_dir.name


def clean_dir(path: Path):
    if path.exists():
        shutil.rmtree(path)
    path.mkdir(parents=True, exist_ok=True)


def safe_copy_tree(src: Path, dst: Path, *, allow_exts=None):
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in ("dist", "__pycache__", ".git", "node_modules") and not d.startswith("qa_")]
        rel_root = Path(root).relative_to(src)
        for fn in files:
            p = Path(root) / fn
            if allow_exts is not None and p.suffix.lower() not in allow_exts:
                continue
            sz = p.stat().st_size
            if sz > MAX_FILE_BYTES:
                print(f"  [SKIP >25MB] {p} ({sz / 1048576:.1f} MB)")
                continue
            target = dst / rel_root / fn
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, target)


def sync_game_snapshot(ver_dir: Path, repo: Path):
    game_dir = repo / "game"
    clean_dir(game_dir)
    if (ver_dir / "src").exists():
        safe_copy_tree(ver_dir / "src", game_dir / "src")
    if (ver_dir / "assets").exists():
        safe_copy_tree(ver_dir / "assets", game_dir / "assets")
    for fname in ("build.py", "README.md"):
        fp = ver_dir / fname
        if fp.exists():
            shutil.copy2(fp, game_dir / fname)


def sync_workspace_meta(repo: Path, latest_tag: str, latest_title: str):
    # 1. 顶级公开协作文档
    for fname in ("AGENTS.md", "PROJECT_STATE.md", "SYSTEM_INDEX.md", "当前交付版本.md", "HANDOFF.md"):
        src = WORKSPACE / fname
        if src.exists():
            shutil.copy2(src, repo / fname)
    # 2. 研发工具脚本（tools/）
    tools_dst = repo / "tools"
    clean_dir(tools_dst)
    safe_copy_tree(WORKSPACE / "tools", tools_dst, allow_exts={".py", ".mjs", ".js", ".md", ".json"})
    # 3. 公开版项目档案（仅同步纯文字编年史、角色档案、历史快照与 AI 协作文字报告，严禁同步原始 QA 大图/ZIP/私人聊天）
    arch_dst = repo / "项目档案"
    clean_dir(arch_dst)
    arch_src = WORKSPACE / "项目档案"
    for md in arch_src.glob("*.md"):
        shutil.copy2(md, arch_dst / md.name)
    if (arch_src / "历史快照").exists():
        safe_copy_tree(arch_src / "历史快照", arch_dst / "历史快照", allow_exts={".md"})
    ai_doc = arch_src / "AI协作" / "初代小G开发心法与作曲避坑全书.md"
    if ai_doc.exists():
        (arch_dst / "AI协作").mkdir(parents=True, exist_ok=True)
        shutil.copy2(ai_doc, arch_dst / "AI协作" / ai_doc.name)
    reports_src = arch_src / "AI协作" / "reports"
    if reports_src.exists():
        (arch_dst / "AI协作" / "reports").mkdir(parents=True, exist_ok=True)
        for md in reports_src.glob("*.md"):
            shutil.copy2(md, arch_dst / "AI协作" / "reports" / md.name)
    # 4. .gitignore 与 README.md
    (repo / ".gitignore").write_text(GITIGNORE_TEXT, encoding="utf-8")
    (repo / "README.md").write_text(
        README_TEMPLATE.format(latest_tag=latest_tag, latest_title=latest_title),
        encoding="utf-8",
    )


def ensure_repo(git_exe: str, repo: Path):
    repo.mkdir(parents=True, exist_ok=True)
    if not (repo / ".git").exists():
        run_git(git_exe, repo, ["init", "-b", "main"])
    # 配置仓库级基础署名（如全局未配置）
    name_res = run_git(git_exe, repo, ["config", "--get", "user.name"], check=False)
    if not name_res.stdout.strip():
        run_git(git_exe, repo, ["config", "user.name", "HHLC-creator"])
    mail_res = run_git(git_exe, repo, ["config", "--get", "user.email"], check=False)
    if not mail_res.stdout.strip():
        run_git(git_exe, repo, ["config", "user.email", "HHLC-creator@users.noreply.github.com"])
    run_git(git_exe, repo, ["config", "core.autocrlf", "false"])
    run_git(git_exe, repo, ["config", "core.quotepath", "false"])


def list_previews():
    items = []
    for d in WORKSPACE.iterdir():
        if not d.is_dir():
            continue
        m = PREVIEW_RE.match(d.name)
        if m:
            items.append((int(m.group(2)), m.group(1), d))
    items.sort(key=lambda x: x[0])
    return items


def commit_and_tag(git_exe: str, repo: Path, tag: str, title: str):
    run_git(git_exe, repo, ["add", "-A"])
    st = run_git(git_exe, repo, ["status", "--porcelain"]).stdout.strip()
    if not st:
        print(f"  [NO CHANGES] {tag} ({title})")
        return False
    msg = f"{tag}: {title}"
    run_git(git_exe, repo, ["commit", "-m", msg])
    # 仅在 tag 不存在时创建（避免重写已发布历史 tag）
    existing = run_git(git_exe, repo, ["tag", "-l", tag]).stdout.strip()
    if not existing:
        run_git(git_exe, repo, ["tag", "-a", tag, "-m", msg])
    print(f"  [COMMITTED & TAGGED] {tag} — {title}")
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", default=str(DEFAULT_REPO), help="本地纯净 Git 仓库目录")
    parser.add_argument("--bootstrap", action="store_true", help="按预览号顺序全量导入全部 development-v*-preview* 版本")
    parser.add_argument("--dir", help="要同步的单个新版本目录名（如 development-v5.7.4-preview59）")
    parser.add_argument("--title", default="", help="可选：本次发版标题说明")
    parser.add_argument("--push", action="store_true", help="提交后自动推送 main 与 tags 到 origin")
    args = parser.parse_args()

    git_exe = find_git()
    repo = Path(args.repo).resolve()
    ensure_repo(git_exe, repo)

    if args.bootstrap:
        previews = list_previews()
        if not previews:
            raise RuntimeError("未找到任何 development-v*-preview* 目录！")
        print(f"Bootstrapping {len(previews)} previews into {repo} ...")
        for idx, (pnum, ver, pdir) in enumerate(previews):
            tag = f"v{ver}-preview{pnum}"
            title = extract_title(pdir)
            sync_game_snapshot(pdir, repo)
            if idx == len(previews) - 1:
                sync_workspace_meta(repo, tag, title)
            else:
                (repo / ".gitignore").write_text(GITIGNORE_TEXT, encoding="utf-8")
            commit_and_tag(git_exe, repo, tag, title)
        # 运行一次激进打包压缩，最大化去重压缩效率
        run_git(git_exe, repo, ["gc", "--aggressive", "--prune=now"])
    elif args.dir:
        pdir = (WORKSPACE / args.dir).resolve()
        if not pdir.exists():
            raise FileNotFoundError(f"找不到版本目录: {pdir}")
        m = PREVIEW_RE.match(pdir.name)
        if not m:
            raise ValueError(f"目录名需符合 development-vX.Y.Z-previewNN 格式: {pdir.name}")
        tag = f"v{m.group(1)}-preview{m.group(2)}"
        title = args.title.strip() or extract_title(pdir)
        sync_game_snapshot(pdir, repo)
        sync_workspace_meta(repo, tag, title)
        commit_and_tag(git_exe, repo, tag, title)
    else:
        parser.error("请指定 --bootstrap 或 --dir <version-dir>")

    # 汇报仓库体积与提交统计
    git_size = sum(p.stat().st_size for p in (repo / ".git").rglob("*") if p.is_file())
    log_cnt = len(run_git(git_exe, repo, ["rev-list", "--count", "HEAD"]).stdout.strip() and run_git(git_exe, repo, ["tag", "-l"]).stdout.splitlines())
    print(f"DONE! Repo={repo} | .git size={git_size / 1048576:.2f} MB | tags={log_cnt}")

    if args.push:
        rem = run_git(git_exe, repo, ["remote", "-v"], check=False).stdout.strip()
        if not rem:
            raise RuntimeError("尚未配置 origin 远端，请先关联 GitHub 仓库后再使用 --push。")
        run_git(git_exe, repo, ["push", "-u", "origin", "main"])
        run_git(git_exe, repo, ["push", "origin", "--tags"])
        print("PUSHED main & all tags to origin successfully!")


if __name__ == "__main__":
    main()
