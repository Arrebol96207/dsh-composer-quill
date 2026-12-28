[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- `native-size` now splits the tool-definition payload into `toolNameChars`, `toolDescriptionChars` and `toolParameterChars`. This is a size-only local diagnostic (no model call, no conversation text) and tells us whether the remaining 54k–78k characters are mostly tool names, descriptions or JSON parameter schemas before deciding whether tools can be compressed or omitted for predictions.
- No prediction behaviour changes.

<a name="简体中文"></a>
## 简体中文

- `native-size` 现在把工具定义载荷拆成 `toolNameChars`、`toolDescriptionChars`、`toolParameterChars` 三项。这仍是纯本地的大小诊断（不调用模型、不记录正文），用来判断去重后剩下的 5.4–7.8 万字符主要是工具名、描述还是 JSON 参数 schema，再决定预测场景能否压缩或省略工具定义。
- 预测行为不变。
