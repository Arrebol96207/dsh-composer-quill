[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- The size-only `native-size` diagnostic now also runs once when the plugin loads, enumerating already-live Sessions with `ctx.agents.list()`. A reload therefore reports payload sizes even if the client never remounts or sends another `dock-state` beacon.
- `native-size` records `source: "apply"` or `"beacon"`. It still makes no model call and logs no conversation text.
- No prediction behaviour changes.

<a name="简体中文"></a>
## 简体中文

- 只统计大小的 `native-size` 诊断现在也会在插件加载时运行一次，通过 `ctx.agents.list()` 枚举已存活的会话。这样即使客户端没有重新挂载或再发 `dock-state` beacon，重载后也能拿到载荷大小。
- `native-size` 记录 `source: "apply"` 或 `"beacon"`。仍然不调用模型、不记录对话正文。
- 预测行为不变。
