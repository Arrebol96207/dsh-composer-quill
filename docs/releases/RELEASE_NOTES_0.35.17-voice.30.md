[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Prevented assistant-style status reports and offers from appearing as the user's next message. A candidate that announces completion and then asks whether to take another action (for example, “现在好了，旧的那个 junction 要不要删掉”) is now rejected.
- Added explicit saved rules telling the model never to write the assistant's offer or status report as the user's message. Plain user questions such as “旧的那个 junction 要不要删掉？” remain allowed.
- The 424-test smoke suite covers the new rejection and the matching next-message ranking behavior.

<a name="简体中文"></a>
## 简体中文

- 阻止助手口吻的完成汇报和提问混入用户的“下一条消息”。候选如果先宣布某事已完成、再问用户是否继续或是否执行另一个动作（例如“现在好了，旧的那个 junction 要不要删掉”），现在会被过滤。
- 新增明确规则，要求模型不要把助手的提议或完成汇报写成用户消息；用户自己正常提问“旧的那个 junction 要不要删掉？”仍然允许。
- 424 条 smoke 测试覆盖新的过滤规则和下一条消息排序中的对应行为。
