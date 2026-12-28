[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- The prediction prompt now reads far more conversation history: main and next-message transcript budgets go from 3,200 to 16,000 characters, the short-draft budget from 2,400 to 6,000, one message from 2,200 to 3,000, and the default fallback from 9,000 to 24,000. Costs per prediction rise with the extra input tokens (less when the provider's prefix cache hits).
- `sessionDigest` adds `earlierUserRequests` (up to four earlier requests) and keeps `openingRequest` while the bounded 16-message user window reaches the thread start.
- Prompts now carry a bounded `workspaceContext` block: cwd (from the session header or session object) and the last 10 tool calls (tool name, path/command/query target, short masked result excerpt, error flag). Raw tool output and file contents are never forwarded; secrets are masked and values clipped.
- The next-message rules adopt Codex composer-prediction guidance: read the whole conversation, consider operations on already-produced material first, preserve the requested object and linked requirements.
- The host cache key now includes the latest tool event, so new tool activity invalidates a cached prediction even when the last two chat messages have not changed.

<a name="简体中文"></a>
## 简体中文

- 预测提示词现在读取多得多的对话历史：主路径与「下一句」的 transcript 预算从 3200 提升到 16000 字符，短草稿从 2400 提升到 6000，单条消息从 2200 提升到 3000，默认兜底从 9000 提升到 24000。输入 token 变多，单次预测费用会相应增加（命中供应商前缀缓存时便宜很多）。
- `sessionDigest` 新增 `earlierUserRequests`（最多 4 条更早请求）；在有界的 16 条用户消息窗口能覆盖到会话开头时保留 `openingRequest`。
- 提示词新增有界的 `workspaceContext`：cwd（来自 session 头部或 session 对象）以及最近 10 次工具调用（工具名、路径/命令/查询目标、脱敏后的短结果摘录、错误标记）。不转发原始工具输出与文件内容；敏感信息会脱敏，长度会截断。
- 「下一句」规则吸收 Codex composer predictions 的指导：读整段对话；先考虑对已有产出做操作（改写、扩展、重试、增加条目、精确修改）；保留原对象、交付物和关联约束。
- 宿主缓存键现在包含最近一次工具事件：即使最后两条聊天消息未变，新工具活动也会让旧的缓存预测失效。
