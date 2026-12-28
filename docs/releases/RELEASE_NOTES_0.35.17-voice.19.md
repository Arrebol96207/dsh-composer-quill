[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Improved the evaluation corpus: `collect-next.py` now keeps `user/message` `source.kind`, targets only human messages, skips DSH-injected reminders when building events, and requires an assistant reply immediately before the expected user message. The regenerated local corpus has 77 cases, all with an assistant turn and zero automatic reminders.
- A 10-case realistic-corpus pilot gave legacy 4.5 overall / 0 of 10 hard and native 3.7 / 1 of 10 hard. The native hard case, `next-044`, was a paraphrase of the assistant's closing offer ("确认后我可以直接把它写进千夏的配置"). The main filter had already dropped it as an echo, but the "all candidates were filtered" fallback resurrected it.
- The lenient fallback now applies the same echo, repeat, assistant-voice and bare-continuation checks as the main filter, so it cannot bring a rejected echo back. If nothing usable remains, no suggestion is shown.
- Echo overlap for long assistant replies now compares against the assistant's closing sentences (`closingSegment`) instead of the whole long message. This catches the closing-offer echo while keeping genuine follow-ups about the same answer. Short replies still use the whole message.
- A single-case rerun of `next-044` showed a genuine follow-up instead of the echo; the filter itself is covered by unit tests and mutation proof.

<a name="简体中文"></a>
## 简体中文

- 改进评估语料：`collect-next.py` 现在保留 `user/message` 的 `source.kind`，只把真人消息当作目标，构建事件时跳过 DSH 注入的提醒，并要求预期用户消息前紧邻一条助手回复。重新生成的本地语料有 77 条，全部带助手回合、自动提醒为 0。
- 10 条真实语料试点：旧 JSON 路径 overall 4.5、硬伤 0/10；原生路径 overall 3.7、硬伤 1/10。原生硬伤 `next-044` 是复述助手结尾的提议（“确认后我可以直接把它写进千夏的配置”）。主过滤其实已经把它当回声丢掉，但“全部候选被过滤”的兜底路径又把它放回来了。
- 兜底路径现在应用与主过滤相同的回声、重复、助手口吻和光秃秃续写检查，不会再放回被拒绝的回声；没有可用候选时不显示建议。
- 对长助手回复，回声重合度改为只与助手结尾句比较（`closingSegment`），不再与整条长消息比较；这样既能抓住结尾提议的回声，也不会误杀关于同一答案的真实追问。短回复仍比较整条消息。
- 单独重跑 `next-044` 时展示出了真实追问而非回声；过滤本身有单测和变异反证。
