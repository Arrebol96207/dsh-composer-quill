[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Native-history next-message predictions now have a cost ceiling. The JSON characters of the projected messages, tool definitions and `toolHistory()` are measured; above 600,000 (`NATIVE_HISTORY_MAX_CHARS`) the prediction falls back to the bounded JSON prompt (200k-character transcript + digest + workspace) instead of sending the whole projection.
- This comes from real usage on `0.35.17-voice.9`: a session with 1,216 projected messages and 91 tools billed **668,411 input tokens** for one next-message suggestion; a 77-message, 90-tool session billed 111,248. The rewrite sends that projection unbounded. Normal sessions keep the native path; oversized ones now use the bounded path.
- `next-native-history` now also logs `messageChars`, `toolChars`, `toolHistoryChars` and `totalChars`. A new `next-native-skipped` event records `reason: "over-budget"` with the same sizes and the budget, so the log shows why a prediction did not use native history.
- Everything from `0.35.17-voice.10` stays: Session-current-model routing, the lighter native instruction, bounded native grounding, 240-character next candidates with a 768-token base budget, tool-call refusal and printable-text checks.

<a name="简体中文"></a>
## 简体中文

- 原生历史的下一条消息预测现在有成本上限：把投影出的消息、工具定义和 `toolHistory()` 按 JSON 字符数计量，超过 600000（`NATIVE_HISTORY_MAX_CHARS`）时，本次预测回退到有界 JSON 提示词（20 万字符 transcript + 摘要 + 工作区），不再把整个投影发出去。
- 这条规则来自 `0.35.17-voice.9` 的真实用量：一个投影出 1216 条消息、91 个工具的会话，单次下一条消息预测计费 **668411 输入 token**；另一个 77 条消息、90 个工具的会话为 111248。重写版是无界发送的。正常会话继续走原生路径，过大的会话改走有界路径。
- `next-native-history` 现在额外记录 `messageChars`、`toolChars`、`toolHistoryChars` 和 `totalChars`。新增 `next-native-skipped` 事件记录 `reason: "over-budget"`、同样的各项字符数与预算，日志里能直接看出某次为什么没有走原生历史。
- `0.35.17-voice.10` 的改动全部保留：跟随 Session 当前模型、精简原生指令、有界原生 grounding、240 字符候选与 768 token 基础预算、工具调用拒绝和可打印文本检查。
