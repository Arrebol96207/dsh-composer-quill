[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added two rules to `NEXT_HISTORY_RULES` targeting the remaining low `adds_info` scores:
  - Every candidate must move the task forward: add a new instruction, a concrete constraint, a named object, or a question the assistant has not already answered. Do not merely confirm, praise, or restate what the assistant already proposed or completed; if a check or cleanup is already finished, propose the next distinct step instead of asking for the same step again.
  - Do not invent specific UI items, menu labels, file names, numbers, or error details that are absent from the conversation; when unsure, ask instead of asserting.
- Reran the six lowest-scoring cases from the 30-case native+system pilot: 4 of 6 improved from overall 3 to 4 (`next-018`, `next-020`, `next-056`, `next-058`), 2 stayed at 3 (`next-019`, `next-063`), hard cases 0/6, average overall 3.67. `next-020` now gives "但是我用的就是SenseNova 官方 API啊，不是 rrx", very close to the real next message.
- Sample is still small and outputs are stochastic; treat this as failure-mode evidence, not a definitive score.

<a name="简体中文"></a>
## 简体中文

- 在 `NEXT_HISTORY_RULES` 补两条针对剩余 `adds_info` 低分的规则：
  - 每条候选都必须把任务向前推进：给出新的指令、具体约束、明确对象，或助手尚未回答的问题。不要只是确认、称赞或复述助手已经提出或完成的步骤；如果某项检查或清理已经完成，应提出下一个不同的步骤，而不是要求重做同一步。
  - 不要臆造对话里没有的具体 UI 项、菜单标签、文件名、数字或错误细节；不确定时应提问而不是断言。
- 重跑 30 条原生+system 试点中最低分的 6 条：4 条从 overall 3 升到 4（`next-018`、`next-020`、`next-056`、`next-058`），2 条保持 3（`next-019`、`next-063`），硬伤 0/6，平均 overall 3.67。`next-020` 现在给出“但是我用的就是SenseNova 官方 API啊，不是 rrx”，与真实下一句非常接近。
- 样本仍小、输出有随机性；这些只作为失败模式证据，不是最终分数。
