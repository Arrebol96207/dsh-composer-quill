[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Cross-session style memory now derives up to five repeated `commonActions` (for example inspect, run, test, edit, review, commit, push, compare) from the already-stored, masked user examples. The prompt treats them as weak habits, not instructions, and deleting or clearing language memory also removes them.
- Native next-message prompts now include a bounded recent-tool-activity digest when history is trimmed or when the Host projection carries no tool messages. This keeps recent tool names, targets, masked argument excerpts and result excerpts visible, including tool activity from MCP/connected-app tools that remains in the event log.
- Tool digests keep 24 recent calls instead of 16, raise the target/result bounds to 200/400 characters, and include a masked argument excerpt up to 200 characters.
- Added an offline ranking/filter probe over a larger local corpus: 188 next-message cases collected from local sessions, with no model calls. Results: expected next message kept in 172/188 cases, assistant-closing echoes rejected in 188/188, bare “继续” rejected in 179/188. This measures filters and ranking only, not model generation quality or parity with Codex.
- The 424-test smoke suite covers common-action extraction, expanded tool digests, native trimmed-history tool fallback and the new offline evaluation probe.

<a name="简体中文"></a>
## 简体中文

- 跨会话风格记忆新增 `commonActions`：从已经保存、已脱敏的用户示例中统计最多 5 个重复动作（如检查、运行、测试、修改、审查、提交、推送、对比）。提示词只把它们当弱习惯，不覆盖当前对话证据；删除或清空语言记忆也会同时移除它们。
- 原生下一条消息提示在历史被裁剪，或 Host 投影里没有 tool 消息时，会补入有界的最近工具活动摘要。摘要保留最近工具名、目标、脱敏参数片段和结果片段，因此 MCP/连接应用留在事件日志里的工具活动也不会因为裁剪而完全消失。
- 工具摘要从最多 16 次调用扩到 24 次，target/result 上限从 160/240 字符提高到 200/400 字符，并附带最多 200 字符的脱敏原始参数摘要。
- 新增面向更大本地语料的离线排序/过滤探针：从本机会话收集 188 条 next-message 用例，不调用模型。结果：真实下一句保留 172/188，助手结尾回声拒绝 188/188，裸“继续”拒绝 179/188。该探针只衡量过滤和排序，不代表模型生成质量，也不能当作与 Codex 持平的证据。
- 424 条 smoke 测试覆盖动作习惯提取、工具摘要扩展、原生裁剪历史的工具补全和新的离线评估探针。
