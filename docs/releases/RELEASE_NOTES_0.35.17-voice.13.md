[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added a size-only `native-size` diagnostic. On a dock mount/state beacon, once per Session per process, Quill measures the live Session's native projection (`deriveMessages()`, tool definitions and `toolHistory()`) and logs the raw and trimmed payload sizes. It makes no model call and records no conversation text.
- The report includes message/tool counts, `messageChars`, `toolChars`, `toolHistoryChars`, `totalChars`, whether the projection fits the 600,000-character budget, whether it would be trimmed, how many messages would be kept/dropped, and `fittedChars`.
- This lets the tool-schema share be measured without waiting for a paid prediction. Prediction behaviour is unchanged.

<a name="简体中文"></a>
## 简体中文

- 新增只统计大小的 `native-size` 诊断：在 dock 挂载/状态 beacon 上，每个进程每个会话测量一次当前 Session 的原生投影（`deriveMessages()`、工具定义和 `toolHistory()`），记录原始与裁剪后的载荷大小。不调用模型，也不记录对话正文。
- 报告包含消息/工具数量、`messageChars`、`toolChars`、`toolHistoryChars`、`totalChars`、是否在 60 万字符预算内、是否会被裁剪、会保留/丢弃多少条消息，以及 `fittedChars`。
- 这样不用等一次付费预测就能测出工具 schema 占多大比例。预测行为不变。
