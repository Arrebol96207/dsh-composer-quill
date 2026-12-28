[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added a synthetic provider-compatibility probe (`dev/probes/tool-history-compat.mjs`): with an assistant `tool_calls` message and a `tool` result in history, DeepSeek chat completions returned HTTP 200 and normal text for all three forms — no `tools`, a simplified parameter schema, and the full schema. This shows the provider does not require full tool schemas for historical tool calls.
- Native prediction requests now keep tool names and full descriptions but replace rich parameter schemas (`properties`/`required`) with `{ "type": "object", "properties": {} }`. Tools that are already minimal are untouched. The same compaction applies to `tools`, a retained `toolHistory.tools`, and `toolHistory.updates[].additions`.
- Real measurements showed parameter schemas were 64–65% of tool characters (34.7k–50.1k per session); this saves roughly 32k–47k JSON characters (about 8–12k tokens) per prediction while still telling the model what tools exist. Predictions still never call tools, and any tool-call reply is rejected.
- Logs now include `compactedTools`, `sendToolChars`, `sendChars`, and `rawToolChars` so the actual saving is visible on the next real prediction.
- The compatibility probe uses DeepSeek's public chat-completions API, not DSH's magpie adapter; the quality impact with real tool definitions has not been A/B tested yet.

<a name="简体中文"></a>
## 简体中文

- 新增合成供应商兼容性探针（`dev/probes/tool-history-compat.mjs`）：在历史里有 assistant `tool_calls` 和 `tool` 结果时，DeepSeek chat completions 对无 `tools`、简化参数 schema、完整 schema 三种形态都返回 HTTP 200 和正常文本。说明供应商不要求为历史 tool-call 重新提供完整工具 schema。
- 原生预测请求现在保留工具名和完整描述，但把含 `properties`/`required` 的参数 schema 替换为 `{ "type": "object", "properties": {} }`；已经最简的工具不动。同样压缩应用于 `tools`、保留的 `toolHistory.tools` 与 `toolHistory.updates[].additions`。
- 实测参数 schema 占工具字符的 64–65%（每个会话 34.7k–50.1k）；压缩后每次预测预计省约 3.2–4.7 万 JSON 字符（约 8–12k token），同时仍让模型知道有哪些工具。预测仍不会调用工具，任何 tool-call 回复都会被拒绝。
- 日志新增 `compactedTools`、`sendToolChars`、`sendChars`、`rawToolChars`，下一次真实预测可看到实际节省。
- 兼容性探针测的是 DeepSeek 公开 chat completions API，不是 DSH 的 magpie 适配器；带真实工具定义的质量影响尚未做 A/B。
