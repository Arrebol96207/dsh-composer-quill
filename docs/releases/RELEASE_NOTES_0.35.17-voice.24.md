[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added a screenshot/visibility role-direction rule to `NEXT_HISTORY_RULES`: when the assistant says it cannot see or access something and asks the user for a screenshot, file, log, or other evidence, predict what the user would send or ask next; never ask the assistant to provide the screenshot or access it just said it lacks. If the user must choose a UI item the assistant cannot see, ask for the exact label or tell the assistant what is visible instead of inventing menu names.
- Reran `next-063` (native path + representative DSH system prompt): overall improved from 3 to 4. The suggestion is now "你自己登进去改吧，我把后台退出了" instead of asking the assistant to screenshot; other candidates are user reports such as "高级选项里有这页了，接下来要怎么改".
- Single-case reruns are stochastic; the rule is also covered by the rule-phrase test.

<a name="简体中文"></a>
## 简体中文

- 在 `NEXT_HISTORY_RULES` 增加截图/可见性场景的角色方向规则：当助手说自己看不到或无法访问某物，并请用户发截图、文件、日志等证据时，预测用户会发送什么或接下来问什么；绝不要让助手提供它刚说拿不到的东西。如果用户必须选择助手看不到的 UI 项，应询问准确标签或告诉助手当前可见的内容，而不是编造菜单名。
- 重跑 `next-063`（原生路径 + 代表性 DSH system prompt）：overall 从 3 升到 4。建议变为“你自己登进去改吧，我把后台退出了”，不再让助手截图；其他候选是用户汇报，如“高级选项里有这页了，接下来要怎么改”。
- 单条重跑有随机性；规则本身也有短语测试固定。
