# 星屑遗迹 · Stardust Ruins（v5 现代分包源码演进仓）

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

- **v5.26.0-preview96**（v5.26.0 开发预览96《星庭初醒》：独立阳光晨曦绘本序章、三代小G首支完整原创BGM与6项全游戏引导UX修复）
