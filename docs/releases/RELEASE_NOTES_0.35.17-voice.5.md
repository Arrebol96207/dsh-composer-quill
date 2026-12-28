[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Context budgets are raised again, toward full-session history: main and next-message transcript 200,000 characters (2,000 rows), short draft 80,000 (1,500 rows), one message 8,000, default fallback 250,000. On the 1M-token DeepSeek V4.1 Flash route this covers the whole conversation in typical sessions.
- Under budget the transcript starts at the beginning of the conversation, so new turns only append at the tail; the large stable prefix is what provider prompt caching can reuse. This is the closest a plugin can get to Codex's forked-thread prediction: DSH does not expose a thread-sample fork to plugins, so the full transcript is sent in this prediction call instead.
- Recent tool activity grows from 10 to 16 calls, targets are clipped at 160 characters and result excerpts at 240 characters (still masked and bounded).
- Timeouts are widened for the larger prompts with reasoning effort high: host request timeout 30s → 120s (+5s watchdog), browser default timeout 20s → 120s; the timeout setting range becomes 10000–180000 ms.
- A saved config from an older build whose timeout is 60000 ms or less is migrated once to the new 120-second default (schema marker 3); values chosen afterwards are kept.

<a name="简体中文"></a>
## 简体中文

- 上下文预算再次抬升，接近完整会话历史：主路径与「下一句」200000 字符（2000 行）、短草稿 80000（1500 行）、单条消息 8000、默认兜底 250000。在 DeepSeek V4.1 Flash 的 1M token 窗口下，常见会话能整段纳入。
- 未超预算时 transcript 从会话开头开始，新轮次只追加在尾部；这段很大的稳定前缀正是供应商提示词缓存可以复用的部分。这是插件层面能做到的最接近 Codex 分叉线程预测的形态：DSH 没有向插件暴露 thread-sample 分叉接口，因此改为在这次预测调用中携带整段历史。
- 最近工具活动从 10 次扩到 16 次，目标描述上限 160 字符、结果摘录上限 240 字符（仍然脱敏且有界）。
- 为较大提示词与「思考 high」放宽超时：宿主请求超时 30s → 120s（+5s 看门狗），浏览器默认超时 20s → 120s；「超时」设置范围改为 10000–180000 ms。
- 旧版本保存的 60000 ms 及以下超时会一次性迁移到新的 120 秒默认值（schema 标记 3）；之后自己选择的超时值会被保留。
