[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Next-message predictions now use the Session's own model-visible history, ported from the author's rewrite `dsh-composer-predictions`: `Session.deriveMessages()` role messages (system/developer/user/assistant/tool), `requestHeader().tools` and `toolHistory()` go to the prediction model, followed by one prediction instruction in the final user message. The thread is no longer flattened into a clipped JSON transcript for this path.
- The native path carries Codex-style rules: an app-generated request, intent read from the whole conversation, preferring an operation on material already produced, the user's own voice, empty output for personal/emotional/interpersonal or quiz-answer cases, and no tool calls. It still asks for three distinct editable candidates so the existing `←`/`→` candidate switching keeps working.
- Hosts or test stubs without `deriveMessages()`, and projections that are empty or contain only system/developer rows, fall back to the previous JSON prompt and `NEXT_RULES`. Local style memory, workspace digest, candidate ranking, groundedness filtering, assistant-voice rejection, the 10-second inline completion pause and cost estimates are unchanged.
- A `next-native-history` trace event records the message count, tool count and whether tool history was attached.

<a name="简体中文"></a>
## 简体中文

- 下一条消息预测改用 Session 自己的模型可见历史，移植自作者重写的 `dsh-composer-predictions`：把 `Session.deriveMessages()` 返回的 system/developer/user/assistant/tool 角色消息、`requestHeader().tools` 工具定义和 `toolHistory()` 工具历史交给预测模型，并在最后一条 user 消息里追加一条预测指令。这条路径不再把整段对话压成截断的 JSON 摘要。
- 原生路径采用 Codex 风格规则：声明这是应用生成的请求、从整段对话理解意图、优先对已有产出做操作、用用户自己的口吻、遇到个人/情感/人际或会泄露测验答案时返回空、不调用工具。仍然要求 3 条不同的可编辑候选，保留现有的 `←`/`→` 切换。
- 没有 `deriveMessages()` 的旧宿主或测试桩，以及投影为空、只有 system/developer 行的情况，自动回退到原来的 JSON 提示词和 `NEXT_RULES`。本地语言记忆、工作区摘要、候选排序、相关性过滤、助手口吻拦截、10 秒补写停顿和费用估算都保持不变。
- 新增 `next-native-history` 诊断事件，记录消息数、工具数以及是否带工具历史。
