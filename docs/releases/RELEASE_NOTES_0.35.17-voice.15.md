[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Real `native-size` measurements from live Sessions showed tool definitions at 54,643–78,340 JSON characters, while `toolHistoryChars` was almost identical (e.g. 77,867 vs 77,890): DSH's `toolHistory.tools` is a copy of the current tool list. Sending both doubled the tool payload for no new information.
- `compactNativeHistory()` now drops `toolHistory` when its tool names match the current `tools` list and it has no updates. A different tool set or any update keeps `toolHistory` intact. This saves roughly 55,000–78,000 JSON characters (about 15,000–20,000 tokens) per prediction on the measured Sessions and leaves more of the 600,000-character budget for recent conversation turns.
- `native-size` and `next-native-history` now log `toolsMatch`, `toolHistoryUpdates`, `toolHistoryAdditions`, `droppedToolHistory`, `sendChars` and `rawToolHistoryChars`, so the deduplication is visible in the log.
- Test count is now 420, including a case that verifies a changed tool history is still sent.

<a name="简体中文"></a>
## 简体中文

- 真实 `native-size` 测量显示：工具定义约 54,643–78,340 JSON 字符，而 `toolHistoryChars` 几乎完全相同（例如 77,867 对 77,890）——DSH 的 `toolHistory.tools` 就是当前工具列表的副本，两者都发等于把工具载荷翻倍却没有新信息。
- `compactNativeHistory()` 现在会在 `toolHistory` 的工具名与当前 `tools` 一致且 `updates` 为空时不再发送 `toolHistory`；工具集不同或存在任何更新时仍完整保留。按实测会话，每次预测可省约 55,000–78,000 JSON 字符（约 15,000–20,000 token），并把 60 万字符预算更多留给最近的对话回合。
- `native-size` 与 `next-native-history` 现在记录 `toolsMatch`、`toolHistoryUpdates`、`toolHistoryAdditions`、`droppedToolHistory`、`sendChars`、`rawToolHistoryChars`，日志里能直接看到去重效果。
- 测试增至 420 条，包含“工具集变化时仍发送 toolHistory”的用例。
