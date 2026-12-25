# 星屑遗迹 · v5.12.0 开发预览73《沉月传承》

代码改在 `src/`，音频与贴图放在 `assets/`。在本目录用本机 Python 3.12 运行以下命令。三种导出共用同一份源码。

第一章新增月相三灯、沉月兵冢和守望试炼。旧档已有朔印也可在残月圣座按 R 参加传承。F9 的「沉月兵冢 · 残月圣座」提供隔离练习。

默认 U 免费连射。先按上（W / ↑）再点 U，耗 1 格星能向前释放已装备的远射星纹。先按住 U 再按上或下可免费竖射。手机点「星纹」强化远射。

按 Q 选择已习得的主动星技，按 K 选槽，A / D 切换，K 确定，W / S 返回。星技槽 I、II 默认用 I、O 施放，支持在键位工坊分别改绑。试锋时若未装备穿刺星矛，可在藤网前按 R 或点「借矛试锋」。

| 命令 | 输出 | 用途 |
| --- | --- | --- |
| `& D:/components/python/py312/python.exe build.py` | `dist/split/index.html` 和旁边的 `assets/` | 用浏览器打开 HTML 日常试玩。复制试玩版时带上整个 `split/`。 |
| `& D:/components/python/py312/python.exe build.py --mode single` | `dist/星屑遗迹_v5.12.0_预览73_沉月传承.html` | 发给朋友离线试玩。 |
| `& D:/components/python/py312/python.exe build.py --mode ai` | `dist/ai/` 和 `dist/星屑遗迹_AI协作_预览73.zip` | 发单个模块或整包代码给 AI。 |
| `& D:/components/python/py312/python.exe build.py --mode all` | 上面三种输出 | 一次更新所有产物。 |

AI 返回的修改应用到 `src/` 下的对应文件，然后重建试玩版验证。需要让 AI 通读时可以发 ZIP。要直接读内容或修改少量逻辑，发下面对应的代码文件。

| 要改哪里 | `src/` 中的文件 |
| --- | --- |
| 封面布局和启动音乐 | `css/frontend-screens.css`、`js/core/runtime.js` |
| 星环、物品详情、镶嵌动效及音效 | `js/ui/inventory-star-ring.js`、`css/inventory-star-ring.css` |
| 行囊装备和键盘分区 | `js/ui/inventory-legacy.js`、`js/ui/inventory-keyboard.js`、`js/ui/inventory-star-ring.js` |
| 星能、凝息回血、蓄力斩 | `js/battle/star-energy-and-skills.js` |
| 普攻、移动与碰撞 | `js/core/attack-input.js`、`js/battle/physics-and-collisions.js` |
| 星灯技能和槽位扩容 | `js/ui/engravings.js`、`js/ui/inventory-legacy.js` |
| 星露瓶和探索奖赏 | `js/battle/supplies-and-root-bloom.js`、`js/ui/mobile-input.js` |
| 星针成长与锻造面板 | `js/battle/growth.js`、`js/ui/forge-panel.js` |
| 各章关卡和地图路线 | `js/chapter1/` 至 `js/chapter4/` |
| 第一、二章首领 | `js/battle/chapter1-2-bosses.js` |
| 阿格尼斯战斗、画面和开战条件 | `js/chapter3/boss-agnes.js`、`js/chapter3/boss-agnes-art.js`、`js/chapter3/boss-entrance-and-relays.js` |
| 第四章首领 | `js/chapter4/boss-and-rendering.js` |
| 手绘地图、地图旅行和星引 | `js/ui/parchment-map.js`、`js/ui/map-travel-and-input.js`、`js/ui/star-guide-and-pause.js` |

`src/index.html` 中的 `/* @include 路径 */` 决定原有脚本拼接顺序。游戏模块共享原脚本作用域，编辑后通过构建命令拼装，避免改动模块执行顺序。新音频和图片放入 `assets/audio/` 或 `assets/img/`，代码使用相对路径。原有四组 WebP 图集的对应目录用于还原预览 42 的单文件格式。


## 2026-12-12 · 预览 51

预览 50 第八十三版的独立后续。运行 python tools/forge51.py 可重新生成三条普通斩、两条蓄力释放和一条重击叠层，随后运行 python build.py --mode all。蓄力和满蓄提示由 Web Audio 生成。自动检查见 codex_audio_check/verify_edition84.cjs。

## 2026-12-11 · 预览 50

基于预览 49《星声回响》。39 条实录 MP3 覆盖 19 种动作、战斗与交互音效。首次手势建立音频上下文后异步解码。样本就绪前沿用预览 49 的合成音效。

网页托管的分包优先读取 `assets/audio/sfx/` 下的原始 MP3。托管样本无法读取时，以及双击打开分包或离线单文件时，从 HTML 内嵌数据解码。AI 协作包只含源码。

弹反、首领命中、甲壳命中、受击、死亡和首领吼叫支持设备振动及手柄双马达反馈，静音时仍可触发。验证结果见[第八十一版自动验收](codex_audio_check/results_edition81.json)。

## 封面与启动音频沿革 · 2026-12-07

基于预览 47 的源码与资源构建。封面标题组上移并放大，浏览器允许时载入即播放标题曲。需要用户手势时，封面提示轻触或按键，首次有效输入会同时解锁背景音乐与游戏音效。

64 个 JS 文件通过 `node --check`，三种产物均已构建。无头 Chrome 检查了 1920×1080、844×390 横屏、严格自动播放下的鼠标／键盘／触控解锁、离线单文件，以及允许自动播放时的直接起播。截图在 `codex_ui_check/`。

## 基线工程记录 · 2026-12-07

制作人确定了统一货币、星灯配装、星露瓶以及测试传送和空间修复的范围。Codex 基于预览 46 完成工程实现，当时的产物供协作方继续打磨并验收。

- **✦ 星屑**。每颗首次发现的地图星屑入账 5，地图计数仍按颗数统计。普通敌人掉 1–2，精英、重型与甲壳敌人掉 3–5，首次获得每种章节锻材奖励 25。星针 Ⅱ–Ⅴ 分别花费 120、240、380、540，并要求对应锻材。现有余额和历史累计写入 `stardust_growth30`，旧星灯余额按原价格结算后与旧星铁余额按 1:1 合并。
- **星灯**。默认 3 格，扩到 4–8 格分别花费 60、110、170、240、320。技能解锁与装备分开，切换配装免费。旧刻印全部保留装备，容量按旧配装需要补足。
- **✦ 星露瓶**。最多两瓶，使用一瓶恢复 4 格星能。8 / 16 颗地图星屑各奖一瓶。第一章保留两处补给，第二章在根系枢纽和巨树心室放置补给，第三章保留守炉人休息所、蓄水槽、记忆库及保温壶。凝息仍消耗 4 格星能恢复两心。星愈每收集 12 颗地图星屑提供 2 格星能。
- **F9 与传动总室**。各章首领传送会准备战斗条件并重置首领。传动总室保留四批 15 台机械，出场上限为 3 台，优先选择视野内的空位。空中单位以现有栈台为参照，铸钳督工的首选点为 x=9680。
- **空间修复**。第三章灰烬城门、记忆库、地下档案星灯分别移到房间内 x=420、1220、1180。移除记忆库穿过隔墙的中栈台，同一颗星屑移到地面并保留编号。工匠街手记避开调节器，余烬眺台的档案与观景点分开，顶阶与泄压栈台端部收短。第二章的根下入口和回环开关避开对应攀藤。第四章索道降低垂度、调整站台和支塔接点，回程滑索跨过风车叶尖，货梯导轨止于街面。

| 星灯技能 | 解锁花费 | 槽位 |
| --- | ---: | ---: |
| 拾光 | 6 | 1 |
| 寻迹 | 12 | 1 |
| 星愈 | 18 | 2 |
| 余辉 | 26 | 2 |
| 踏光 | 34 | 2 |
| 守候 | 44 | 3 |
| 星芒步 | 55 | 2 |
| 聚能晶 | 65 | 2 |

星芒步将冲刺冷却从 0.24 秒缩到 0.18 秒，冲刺后短时提升 15% 移速，并给予近战 20% 概率造成 1.5 倍伤害。聚能晶使有效近战命中有 35% 概率额外增加 1 格星能，并扩大蓄力弧。



## 基线验证记录

构建命令 `D:/components/python/py312/python.exe build.py --mode all` 生成分包、离线单文件和 AI 协作包。63 个 JavaScript 文件通过 `node --check`，分包与单文件均在无头 Chrome 中启动，AI ZIP 的 65 项与源码逐字吻合。

| 验证 | 结果 |
| --- | --- |
| 旧档迁移与重载 | 旧钱包 75、旧星灯余额 18 合为 93，历史累计 398。星针 Ⅲ、两件锻材、两枚碎片和六个旧刻印全部保留。六个刻印占 11 格，迁移后容量 11。第四章观风台旧档的三颗地图星屑标识均纳入防重复记录。再次重载余额、累计和容量相同。 |
| 地图与战斗收入 | 地图拾取计数 +1、钱包 +5，同一颗复测及重载余额仍为 5。核对 3/4 碎片条件及 8 / 16 两档补瓶。普通与重型结晶分别覆盖 1–2 和 3–5，重复击败继续产生结晶，首次锻材 +25。 |
| 花费与配装 | 通过星灯面板解锁、自动装备、满槽限制、卸下与逐级扩容。实际长按锻造星针 Ⅱ–Ⅴ，分别扣 120、240、380、540。聚能晶的 35% 边界与蓄力角度、星芒步的 0.18 秒冷却均通过。 |
| 星露瓶和凝息 | 第 1–4 章实按 H，状态从 1 心、0 星能、2 瓶变为 1 心、4 星能、1 瓶。再按 F 变为 3 心、0 星能、1 瓶。桌面按钮、满星能保护和第四章模拟横屏触摸通过。第二章两处补给只补瓶。 |
| F9 首领 | 7 章各传送 2 次，分别覆盖未解锁或未激活与已击败的状态，14 次均满血开战。按章节顺序满血为 28、24、70、24、16、20、24。F9 加减 100、补满星露瓶、解锁 8 技能和容量 8、发放遗物与风羽通过。 |
| 传动总室 | 在 x=9450、9780、10150、10350 分别模拟窗口内出场和敌人行动，在测试中按时标记击败。四次均按 3 / 4 / 4 / 4 生成并清关，同时最多 3 台。每次 6 个远程或飞行单位均有有效栈台。督工出场点为 9680、9530、9680、9820，均在控制台西侧。 |
| 空间检查 | 第二章 28 个交互点最小间距 153 px，13 条启用的藤蔓没有平台穿插。第三章检查 32 个房间，54 个交互点最小间距 198.08 px。灰烬城门灯与返回点、记忆库灯与联锁台、地下档案灯与记录柜分别间隔 320、315、450 px。 |
| 第四章净空 | 按 1 px 步长横扫索道下的 7 座房屋，车底最低净空 60.87 px，按车身全宽和外沿测得 56.11 px。滑索乘客对东段屋顶、六座小风车叶尖、观风台大风车叶尖的最小净空分别为 116.52、39.85、289.53 px。 |

人工手感与美术验收待做。共享编年史、交付指针和结构索引位于本候选目录外，本目录保留在制记录和重新生成的结构索引。

## 基线改动文件

| 目录 | 文件 |
| --- | --- |
| 工程根目录 | `build.py`、`README.md`、`SYSTEM_INDEX.md` |
| `src/` | `index.html` |
| `src/js/battle/` | `growth.js`、`physics-and-collisions.js`、`supplies-and-root-bloom.js` |
| `src/js/chapter1/` | `explore.js`、`three-tier-map.js` |
| `src/js/chapter2/` | `world.js` |
| `src/js/chapter3/` | `boss-agnes.js`、`escape-and-enemies.js`、`lift-train-and-locks.js`、`music.js`、`power-and-trials.js`、`pressure-and-platforms.js`、`scenery.js`、`workshop.js`、`world.js` |
| `src/js/chapter4/` | `town-expansion.js`、`world-and-wind.js` |
| `src/js/core/` | `attack-input.js`、`dialogue-audio-and-rewards.js`、`music-cues-and-revisits.js`、`world-drawing.js`、`world-entry.js` |
| `src/js/ui/` | `controls.js`、`dev-tools.js`、`engravings.js`、`forge-panel.js`、`hud-and-wall-rendering.js`、`inventory-legacy.js`、`inventory-star-ring.js`、`mobile-input.js`、`parchment-map.js`、`pause-explore-and-tutorial.js` |
| `dist/` | `split/index.html`、离线单文件、`ai/`、AI 协作 ZIP |
