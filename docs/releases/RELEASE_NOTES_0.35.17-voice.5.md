[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Context budgets are raised again, toward full-session history: main and next-message transcript 200,000 characters (2,000 rows), short draft 80,000 (1,500 rows), one message 8,000, default fallback 250,000. On the 1M-token DeepSeek V4.1 Flash route this covers the whole conversation in typical sessions.
- Under budget the transcript starts at the beginning of the conversation, so new turns only append at the tail; the large stable prefix is what provider prompt caching can reuse. This is the closest a plugin can get to Codex's forked-thread prediction: DSH does not expose a thread-sample fork to plugins, so the full transcript is sent in this prediction call instead.
- Recent tool activity grows from 10 to 16 calls, targets are clipped at 160 characters and result excerpts at 240 characters (still masked and bounded).

<a name="简体中文"></a>
## 简体中文

- 上下文预算再次抬升，接近完整会话历史：主路径与「下一句」200000 字符（2000 行）、短草稿 80000（1500 行）、单条消息 8000、默认兜底 250000。在 DeepSeek V4.1 Flash 的 1M token 窗口下，常见会话能整段纳入。
- 未超预算时 transcript 从会话开头开始，新轮次只追加在尾部；这段很大的稳定前缀正是供应商提示词缓存可以复用的部分。这是插件层面能做到的最接近 Codex 分叉线程预测的形态：DSH 没有向插件暴露 thread-sample 分叉接口，因此改为在这次预测调用中携带整段历史。
- 最近工具活动从 10 次扩到 16 次，目标描述上限 160 字符、结果摘录上限 240 字符（仍然脱敏且有界）。
