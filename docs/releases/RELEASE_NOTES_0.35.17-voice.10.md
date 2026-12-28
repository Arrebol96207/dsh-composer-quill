[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Next-message predictions now follow the Session's current model (`agent.model.current()`) before falling back to the last request header, as the rewrite's `modelOf()` does. The cache key uses the same effective route, so switching models cannot reuse an answer from the old one; a model pinned in Quill's settings still wins.
- The native-history instruction is lighter: it no longer repeats the JSON transcript digest or recent tool activity that the role history and `toolHistory()` already contain. It keeps the style profile (whose examples include cross-session language memory) and the working directory.
- Groundedness on the native path reads a bounded tail of the native messages (at most 4,000 characters per message, 24,000 in total) instead of building the 200k-character JSON transcript from events. The legacy JSON path is unchanged.
- Next-message candidates may now be up to 240 characters, matching the rewrite's suggestion limit, and the base next-mode output budget rises from 384 to 768 tokens so three full candidates fit. Inline compose tails keep their 140-character limit and 384-token base.
- Protocol hardening ported from the rewrite: a reply containing a tool-call block is refused entirely, even when text accompanies it; candidate text with control characters, bidi overrides/isolates, lone surrogates or only invisible characters is dropped; native history is used only when the projection contains a user or assistant turn with visible text or an attachment.
- We deliberately did not adopt the rewrite's single suggestion, immediate prediction without our 10-second pause, or removal of inline compose. Three candidates, inline completion/rewrite, assistant-voice rejection, cross-session language memory and cost estimates remain.

<a name="简体中文"></a>
## 简体中文

- 下一条消息预测优先跟随 Session 当前模型 `agent.model.current()`（重写版 `modelOf()` 的做法），拿不到时才回退到上一次请求头。缓存键使用同一个生效路由，所以切换模型后不会复用旧模型的答案；在续笔设置里固定模型仍然优先。
- 原生历史指令减负：不再重复发送角色历史与 `toolHistory()` 已经包含的 JSON 对话摘要和最近工具活动；保留风格画像（其示例含跨会话语言记忆）和工作目录。
- 原生路径的 groundedness 检查改为读取原生消息的有界尾部（单条最多 4000 字符、合计 24000 字符），不再从事件日志另建 20 万字符的 JSON transcript。旧 JSON 路径保持不变。
- 下一条消息候选每条上限提高到 240 字符（与重写版的建议上限一致），next 模式基础输出预算从 384 提到 768 token，让三条完整候选放得下。行内补写尾段仍是 140 字符上限、384 token 基础预算。
- 从重写版移植的协议加固：回复里只要出现工具调用块就整条拒绝，即使同时夹带文本；候选文本含控制字符、双向文本覆盖/隔离符、孤立代理项或全是不可见字符时丢弃；原生历史只有在投影里存在带可见文本或附件的 user/assistant 轮次时才启用。
- 没有照搬重写版的单一建议、取消 10 秒停手的立即预测，也没有删掉行内补写。三条候选、行内补写/整段改写、助手口吻拦截、跨会话语言记忆和费用估算都保留。
