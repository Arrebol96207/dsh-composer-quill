[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Native-history predictions no longer drop the native path just because a long session is over budget. `fitNativeHistory()` keeps the leading system/developer instructions and the final user turn, then adds earlier complete user turns newest-first while they fit the 600,000 JSON-character budget. Cuts only land on user messages, so an assistant tool call is never separated from its tool results. The bounded JSON prompt is now used only when even the final turn cannot fit.
- The native rules were refined against OpenAI's Composer predictions documentation and user reports: predict the next concrete step in the task grounded in the latest assistant result or tool output (inspect the diff or output, run or rerun a check, fix the named failure, ask for missing evidence, extend the deliverable, commit or deploy), name the exact object, allow a grounded correction or criticism when the reply failed or overreached, never repeat a completed step, do not return empty merely because wording is uncertain, and do not invent extra work when the task is clearly finished.
- `next-native-trimmed` records `originalMessages`, `droppedMessages`, the kept message count and the trimmed payload sizes. `next-native-history` now also logs `trimmed` and `droppedMessages`.

<a name="简体中文"></a>
## 简体中文

- 长会话超出预算时，原生历史预测不再直接放弃原生路径。`fitNativeHistory()` 保留开头的 system/developer 指令和最后一个用户回合，再从新到旧补入放得下的完整用户回合，总量控制在 60 万 JSON 字符内；切口只落在 user 消息上，不会拆开 assistant 工具调用与它的 tool 结果。只有连最后一个回合都放不下时才回退有界 JSON 提示词。
- 结合 OpenAI Composer predictions 官方文档与用户反馈细化了原生规则：优先预测任务下一步并落到最新助手结果或工具输出上（看 diff/输出、重跑检查、修具体失败、要缺失证据、扩展交付物、提交或部署），点名具体对象；助手明显失败或越界时允许预测有依据的纠正或批评；不要重复已完成步骤；不要只因为措辞不确定就返回空；任务确实完成时不要硬编下一步。
- 新增 `next-native-trimmed` 事件记录 `originalMessages`、`droppedMessages`、保留条数与裁剪后的载荷大小；`next-native-history` 增加 `trimmed` 与 `droppedMessages`。
