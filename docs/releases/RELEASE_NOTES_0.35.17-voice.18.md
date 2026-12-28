[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added a deterministic post-filter for bare next-message continuations. "继续", "好的", "可以", "行", "ok", "sure" and similar one-word candidates are kept only when the latest assistant message explicitly asks a relevant question or offers to continue. Otherwise they are dropped, and the fallback path cannot bring them back.
- A concrete next step such as "继续完善项目" is never treated as a bare continuation. A genuine answer such as "继续" to "要我现在继续修改吗？" is still allowed, including when the word appears in the assistant's question.
- This complements the voice.17 prompt rules with a hard guard; prompts can be ignored, the filter cannot.
- Test count is now 422; a mutation that disables the filter turns the new test red.

<a name="简体中文"></a>
## 简体中文

- 为下一条消息候选增加确定性的后置过滤：“继续”“好的”“可以”“行”“ok”“sure”等单词候选，只有在最新助手消息明确提出相关问题或询问是否继续时才保留；否则丢弃，且兜底逻辑不能把它们放回来。
- “继续完善项目”这类具体的下一步不会被当成光秃秃的续写；对“要我现在继续修改吗？”回答“继续”仍然允许，即使“继续”出现在助手的问题里。
- 这是对 voice.17 提示词规则的硬兜底：提示词可能被忽略，过滤不会。
- 测试增至 422 条；禁用过滤的变异会让新用例变红。
