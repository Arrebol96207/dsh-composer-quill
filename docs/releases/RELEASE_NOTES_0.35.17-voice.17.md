[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added two rules learned from the real next-message pilot:
  - Do not return bare acknowledgements or one-word continuations such as "继续", "好的", "可以" or "ok" unless the latest assistant message explicitly offered to proceed and nothing more specific is available; name the concrete next step instead.
  - Do not reverse roles: when the assistant asked the user to test, restart, check, or report something, predict the user's report or next instruction, not a question back to the assistant about the result the user was asked to observe.
- The rules are in both `NEXT_HISTORY_RULES` (native path) and `NEXT_RULES` (legacy JSON path).
- A small re-run of the 10-case pilot moved the native arm from overall 3.3 to 3.4 and adds_info from 3.4 to 3.6, but hard cases stayed at 2/10. The sample is tiny, lacks DSH's real system prompt/tools, and includes two cases with no assistant reply; these numbers are failure-mode evidence, not a quality verdict.

<a name="简体中文"></a>
## 简体中文

- 根据真实 next-message 试点补了两条规则：
  - 除非最新助手消息明确询问是否继续、且没有更具体的内容可给，否则不要返回“继续”“好的”“可以”“ok”这类光秃秃的确认或单词续写；要点名具体的下一步。
  - 不要角色反转：当助手请用户测试、重启、检查或汇报某件事时，预测用户的汇报或下一条指令，而不是把用户该观察的结果反问给助手。
- 两条规则同时写进 `NEXT_HISTORY_RULES`（原生路径）和 `NEXT_RULES`（旧 JSON 路径）。
- 同一 10 条试点的小样本复测：原生臂 overall 从 3.3 到 3.4，adds_info 从 3.4 到 3.6，但硬伤仍是 2/10。样本很小、缺少 DSH 真实 system prompt/工具定义，且包含两条没有助手回复的用例；这些数字只用于发现失败模式，不是最终质量结论。
