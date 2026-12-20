# 星屑遗迹 v5.4.3 开发预览44《风街新居》

代码改在 `src/`，音频与贴图放在 `assets/`。在本目录用 本机 Python 3.12 运行以下命令。三种导出共用同一份源码。

| 命令 | 输出 | 用途 |
| --- | --- | --- |
| `& D:/components/python/py312/python.exe build.py` | `dist/split/index.html` 和旁边的 `assets/` | 用浏览器打开 HTML 日常试玩。复制试玩版时带上整个 `split/`。 |
| `& D:/components/python/py312/python.exe build.py --mode single` | `dist/星屑遗迹_v5.4.3_预览44_风街新居.html` | 发给朋友离线试玩。 |
| `& D:/components/python/py312/python.exe build.py --mode ai` | `dist/ai/` 和 `dist/星屑遗迹_AI协作_预览44.zip` | 发单个模块或整包代码给 AI。 |
| `& D:/components/python/py312/python.exe build.py --mode all` | 上面三种输出 | 一次更新所有产物。 |

AI 返回的修改应用到 `src/` 下的对应文件，然后重建试玩版验证。需要让 AI 通读时可以发 ZIP。要直接读内容或修改少量逻辑，发下面对应的代码文件。

| 要改哪里 | `src/` 中的文件 |
| --- | --- |
| 星环、物品详情、镶嵌动效及音效 | `js/ui/inventory-star-ring.js`、`css/inventory-star-ring.css` |
| 行囊装备和键盘分区 | `js/ui/inventory-legacy.js`、`js/ui/inventory-keyboard.js` |
| 星能、凝息回血、蓄力斩 | `js/battle/star-energy-and-skills.js` |
| 普攻、移动与碰撞 | `js/core/attack-input.js`、`js/battle/physics-and-collisions.js` |
| 星针成长与锻造面板 | `js/battle/growth.js`、`js/ui/forge-panel.js` |
| 各章关卡和地图路线 | `js/chapter1/` 至 `js/chapter4/` |
| 第一、二章首领 | `js/battle/chapter1-2-bosses.js` |
| 阿格尼斯战斗、画面和开战条件 | `js/chapter3/boss-agnes.js`、`js/chapter3/boss-agnes-art.js`、`js/chapter3/boss-entrance-and-relays.js` |
| 第四章首领 | `js/chapter4/boss-and-rendering.js` |
| 手绘地图、地图旅行和星引 | `js/ui/parchment-map.js`、`js/ui/map-travel-and-input.js`、`js/ui/star-guide-and-pause.js` |

`src/index.html` 中的 `/* @include 路径 */` 决定原有脚本拼接顺序。游戏模块共享原脚本作用域，编辑后通过构建命令拼装，避免改动模块执行顺序。新音频和图片放入 `assets/audio/` 或 `assets/img/`，代码使用相对路径。原有四组 WebP 图集的对应目录用于还原预览 42 的单文件格式。
