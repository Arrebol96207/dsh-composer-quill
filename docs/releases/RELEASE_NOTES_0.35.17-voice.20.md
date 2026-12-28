[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- The native-history instruction now includes a focus anchor: `The latest assistant reply` (clipped to 600 characters, JSON-quoted as data). The real role history stays in place; this only highlights the reply the user is reacting to when a long thread buries it.
- Added two rules to `NEXT_HISTORY_RULES` after the 30-case pilot:
  - Never continue, echo, or paraphrase the assistant's reply, diagnosis, or proposed fix as the user's next message.
  - Never state that the user already opened a panel, sent a screenshot, restarted, or ran a check unless the conversation shows they did; ask for it or propose it instead.
- 30-case realistic-corpus pilot (each arm 30 generations + 30 online grades): legacy overall 4.17 / hard 0 of 30; native (with the anchor) 3.97 / hard 2 of 30. The gap narrowed from the earlier 10-case 4.5 vs 3.7. The two native hard cases were an echo of the assistant's proposed fix (`next-020`) and a hallucinated user action (`next-063`); rerunning just those two with the new rules scored both 4.
- The native arm still lacks DSH's real system prompt and tool definitions in this synthetic corpus, and 30 cases is still a small sample; treat the numbers as failure-mode evidence.

<a name="简体中文"></a>
## 简体中文

- 原生历史指令新增焦点锚点：`The latest assistant reply`（裁剪到 600 字符，以 JSON 字符串作为数据引用）。真实角色历史保持不变，只是当长线程把最后一条助手回复埋没时把它重新标出来。
- 30 条试点后在 `NEXT_HISTORY_RULES` 补两条规则：
  - 不要把助手的回复、诊断或提出的修复方案继续、复述或改写成用户的下一条消息。
  - 除非对话明确显示，否则不要声称用户已经点开面板、发来截图、重启或运行了检查；应请用户去做或提出建议。
- 30 条真实语料配对试点（两臂各 30 次生成 + 30 次在线评分）：旧 JSON 路径 overall 4.17、硬伤 0/30；原生路径（带锚点）overall 3.97、硬伤 2/30。差距比之前 10 条时的 4.5 对 3.7 缩小。原生两例硬伤分别是复述助手提出的修复方案（`next-020`）和臆测用户操作（`next-063`）；只重跑这两条，新规则下都得到 4 分。
- 原生臂在合成语料里仍缺少 DSH 的真实 system prompt 与工具定义，30 条也仍是小样本；这些数字只作为失败模式证据。
