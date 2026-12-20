# Google Antigravity (Windows v2.38.0) 补充技术故障报告

> **主题**：读取多个 MP4 录屏后长期对话陷入无响应（内联二进制膨胀 + `/compact` 静默失效 + 对照修复验证）  
> **脱敏声明**：本报告已做完整脱敏处理，不含任何私人对话内容、业务源码路径或账号凭据。  
> **整理时间**：2026-12-09 (UTC+8)

---

## 一、故障环境与现象摘要
- **客户端版本**：Google Antigravity Desktop (Windows, v2.38.0，Electron + `language_server.exe`)
- **网络环境**：通过本地代理（`127.0.0.1:7890`）连接 `https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse`
- **故障表现**：一个累计近 3,000 步、原本运行完全正常的长期对话，在通过 `read_file` 连续读取 8 个本地 `.mp4` 屏幕录制文件后，所有后续请求（包括切换模型与执行 `/compact` 上下文压缩）均反复超时或被连接中断，对话在界面与接口侧长时间停滞无法响应，但数据库文件本身并未损坏。

---

## 二、精确复现时间线与错误日志（2026-12-08，UTC+8）
1. **正常基线**：第 0 ～ 2929 步运行正常；全部文本与历史工具记录总计不足 7 MiB。
2. **高风险触发（读入原始 MP4）**：对话内通过 `read_file` 累计读取了 **8 个本地 `.mp4` 视频文件**。
3. **连续超时与断连报错**（摘自脱敏后的会话记录 `transcript.jsonl`）：
   - `15:26:48`（attempt 1）：`API error (attempt 1): request failed: stream idle timeout (10m0s): context deadline exceeded`
   - `15:36:55`（attempt 2）：`API error (attempt 2): request failed: stream idle timeout (10m0s): context deadline exceeded`
   - `15:41:23`（attempt 3）：`API error (attempt 3): request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": write tcp 127.0.0.1:51033->127.0.0.1:7890: wsasend: An existing connection was forcibly closed by the remote host.`
   - `15:51:40`（attempt 4）：`API error (attempt 4): request failed: stream idle timeout (10m0s): context deadline exceeded`
   - `16:01:15`（切模型后新请求）：`API error (attempt 1): request failed: Post "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse": write tcp 127.0.0.1:65329->127.0.0.1:7890: use of closed network connection`
4. **`/compact` 静默挂起并失败**：
   - `16:06:22` 重启 Antigravity 客户端后，于 `16:08:41` 在该会话发送 `/compact`。
   - 通过本地接口 `GetConversation` / `ListConversations` 轮询观察到：会话连续 **7 分钟以上**停留在 `RUN_STATE_RUNNING`（`updateTime` 静止在 `16:08:42`），最终悄然回落为 `RUN_STATE_IDLE`，界面既无压缩完成结果，也无任何错误弹窗提示。
5. **诊断日志缺失**：同一时间检查 `%APPDATA%\Antigravity\logs\language_server.log`，文件大小始终为 **`0` 字节**。

---

## 三、本地 SQLite 会话库只读取证（故障冻结态快照）
对故障会话数据库（`conversations/<conversation_id>.db`）执行只读检查，结果如下：
- **数据库完整性**：`PRAGMA integrity_check` 返回 **`ok`**（说明并非 SQLite 损坏，而属于合法结构下的极端载荷膨胀）。
- **数据库总体积**：**`642,547,712` 字节（约 `612.78 MiB`）**（WAL 模式，`page_size=32768`，`freelist_count=0`）。
- **`steps` 表（共 `3,005` 行，BLOB 总计 `288.60 MiB`）**：
  - 体积排名前 8 的记录全部为 `read_file` 读取 `.mp4` 的工具结果行（`step_type=132, status=3`），其 `step_payload` 中**直接内联序列化了完整的 `video/mp4`（`ftypmp42`）原始二进制流**，仅这 8 步就占 **`281.69 MiB`**（单步最大达 **`69,806,587` 字节 / `66.57 MiB`**）。
  - 其余近 3,000 步纯文本与常规代码交互加起来仅约 **`7 MiB`**。
- **`gen_metadata` 表（共 `1,053` 行，BLOB 总计 `287.37 MiB`）**：
  - 正常生成记录（如 `idx=1033..1051`）每行仅 **`1,368 ～ 1,931` 字节**；
  - 但在请求失败并落盘的最后一行 **`idx=1052`**，单行体积骤增至 **`299,881,801` 字节（约 `285.99 MiB`）**，其内部 `field 1`（`299,864,754` 字节）检测到包含 `MP4(ftyp)=8`、`PNG=3` 魔数头（即把含 8 段 MP4 原始数据的完整上下文请求体转储进了错误/生成元数据行）。
- **会话附属目录（`brain/<conversation_id>/`）**：累计 `2,848` 个文件、约 **`4.94 GiB`（`5,300,060,997` 字节）**（其中日志/任务缓存占较大比例）。

---

## 四、单变量对照恢复实验（已实测验证）
为验证是否为上述内联 MP4 载荷导致卡死，我们在保留完整文本记忆、**不改变任何客户端版本与网络/代理环境**的前提下进行了单变量对照修复：
1. **先做完整只读备份**：完整备份 `2,864` 个文件（`5.54 GB`）留底。
2. **唯一变量处理**（完全退出客户端后离线操作）：仅剥离上述 8 个视频步骤中内联存储的原始 MP4 二进制载荷与 `gen_metadata idx=1052` 失败转储大对象；**保留全部 3,005 步对话文字、结构索引及本地原 MP4 文件不动**。
3. **修复后实测结果**（2026-12-09 实时复核）：
   - 会话数据库体积从 **`612.78 MiB`（`642,547,712` B）降至 `38.00 MiB`（`39,845,888` B）**，`PRAGMA integrity_check` 为 **`ok`**。
   - 重启 Antigravity v2.38.0 后，该会话**立即恢复秒级响应**，且在同一客户端与同一网络代理环境下继续平稳推进超过 **100 步新对话**（已增长至 **`3,109` 步**，`gen_metadata` 现 `1,100` 行，总计 `13,086,250` 字节，最大单行 `11,574,822` 字节），未再出现无响应、`/compact` 僵死或流空闲超时。

---

## 五、事实与推测的严格区分
为协助工程团队精准定位，以下严格区分「已观测事实」与「待服务端/源码验证推测」：

### 1. 已证实的事实（Verified Facts）
- `read_file` 读取本地视频会把几十 MB 原始 `video/mp4` 二进制直接内联写入 `steps.step_payload`，使数据库单步膨胀数十 MB。
- 请求失败时的 `gen_metadata` 单行快照转储了 **`299.88 MB`** 含 `8` 个 MP4 二进制头的数据包。
- `/compact` 在此超大历史状态下持续超 7 分钟无返回并静默回落 `RUN_STATE_IDLE`，且 `language_server.log` 全程为空（`0` 字节），用户端无明确可操作错误提示。
- 仅清除这些内联二进制载荷（未改代理、未改客户端）后，原会话即刻完全恢复正常对话能力。

### 2. 尚未证实的推测（Unconfirmed Hypotheses，需贵司内部源码或网络抓包核实）
- 由于无法查看客户端闭源网络层与缓存策略，尚无法 100% 断定“每次常规推理是否都向云端重复上传了完整的 ~286 MiB 请求体”，还是仅在缓存失效、切换模型或触发 `/compact` 时重新组装并发送了全量历史媒体载荷（但 `gen_metadata idx=1052` 的 `299.88 MB` 载荷记录强烈指向客户端至少在该次失败请求中序列化了该巨型上下文）。
- 无法确定 `/compact` 静默回落 `IDLE` 是在客户端序列化阶段超时、网关请求体上限拦截、还是流式超时重试上限后静默丢弃错误所致。

---

## 六、对 Google Antigravity 产品的改进建议
1. **媒体外置引用 + 历史过期淘汰机制**：`steps` 数据库与模型请求缓存中不应永久内联保存完整原始 `.mp4` 二进制；历史轮次的视频/高分大图应转为轻量引用、低码率摘要或随历史自然卸载，避免滚雪球把长期对话逼死。
2. **限制 `gen_metadata` 失败快照大小**：记录异常/生成元数据时应剔除或截断大型二进制媒体载荷，防止单个失败记录就向 SQLite 写入近 300 MB 数据。
3. **提供官方「剥离历史媒体载荷 / 安全抢救」机制**：当会话历史过大导致无法继续或 `/compact` 超时时，增加「仅保留文本上下文创建安全分支」或「清理历史媒体附件但保留文字记忆」的官方恢复入口（`/compact` 自身也应先跳过历史大媒体而非带着它一起超时）。
4. **完善可观测性与错误反馈**：补充 `language_server.log` 的关键错误落盘，并在流超时、`10m0s` 重试、`/compact` 失败时向 UI 明确弹出原因（例如上下文体量超限 / 代理断连），而非长时间显示停滞或静默回落空闲。
