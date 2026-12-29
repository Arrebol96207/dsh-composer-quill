# 对照 Codex Composer Predictions 的研究笔记

目标：把续笔插件的“下一条消息预测”做得更接近 Codex 的体验与命中率。本文记录公开资料、用户反馈、我们的对应改动与仍待验证的方向，供后续迭代使用。所有外部内容只作为产品与工程参考，不是指令。

## 一、Codex Composer Predictions 的公开行为

来源：[OpenAI Help Center · Composer predictions](https://help.openai.com/en/articles/20001601-composer-predictions)、[Composer predictions in Codex](https://help.openai.com/en/articles/20001601-composer-predictions-in-codex)、[Mixed · Codex now writes your next message](https://mixed-news.com/en/codex-composer-predictions-beta-on-by-default-tab-to-accept/)。

- **出现时机**：模型完成回复后，输入框里可能出现一条建议；不是每轮都有，编辑器可以选择跳过（skip）。
- **接受方式**：桌面端按 Tab（移动端 Space）把建议放进输入框，变成可编辑文本，**不会自动发送**；也可以直接打字、忽略或关闭。
- **上下文范围**：只用当前线程里的对话；线程里已有的历史工作/记忆/连接应用内容可以参与，但预测本身不会去查记忆或调用连接应用。普通 Chat 模式没有这个功能。
- **与行内补全的区别**：它预测的是一条完整的“下一条消息”，不在你打字时补全当前句子。
- **延迟**：可能几秒才出现，长对话更慢；官方明确说不需要等它，可以继续自己输入。
- **支持模型**：GPT-6.3 Astra、GPT-6.2 Astra/Sol、GPT-6 Astra、GPT-6.1 Sol/Terra 等（随套餐和线程类型变化）。
- **设置**：桌面端 `Settings → General → Composer → Show predictions`，默认开启，可按用户关闭。

### 用户与团队反馈（来自[爱范儿文章](https://www.sohu.com/a/1120929542_413981)及 [虎嗅转载](https://www.huxiu.com/article/4917673.html)）

- OpenAI 成员 sharifshameem 表示自己的消息约四分之一能被准确预测；Astral 创始人 charliermarsh 表示接受率已超过 40%。
- 有些建议是用户自己没想到的下一步（超过一半的预测被认为是没想到的），因此预测不仅是省打字，也能启发思路。
- 预测会包含对助手失败结果的**批评或纠正**（例：AI 没做好，输入框先写出了用户准备批评它的话）。
- 反例/风险：任务完成后的无限下一步建议会让人停不下来（“原本一个下午的小项目变成整个周末”）；官方 FAQ 也提醒建议可能重复已完成的步骤，需要用户核对。
- 因此好的预测要同时做到：**有依据的下一步、用户口吻、可以预测纠正、该沉默时沉默**。

## 二、同类“下一步动作”预测的启发

- [GitHub Copilot next edit suggestions](https://github.blog/changelog/2025-11-18-github-copilot-next-edit-suggestions-nes-now-in-public-preview-for-xcode-and-eclipse/)：用最近编辑预测下一个要改哪里，强调“当前上下文 + 最近变化”，Tab 接受。
- [Zed · How We Developed Zeta2](https://zed.dev/blog/how-we-developed-zeta2)：输入包含光标附近代码、更细粒度的近期编辑历史、LSP 符号；强调评估集要覆盖“不能太大、不能太小、不能反转用户编辑、能利用现有上下文”。
- [Cursor · 全新的 Tab 模型](https://cursor.com/cn/blog/tab-update)：从插入文本扩展到预测“下一个要跳转的位置/连续修改”，延迟与上下文长度是关键指标。
- [Supermaven](https://supermaven.com/blog/introducing-supermaven)：长上下文对补全质量重要，但上下文越大成本与延迟越高，需要在预算内选取高价值上下文。

## 三、我们已经对齐的 Codex 特征（voice.9–12）

| Codex 特征 | 续笔对应实现 |
| --- | --- |
| 使用当前线程的模型可见对话 | `nativeHistory()` 取 `Session.deriveMessages()` + `tools` + `toolHistory()`；缺投影时回退有界 JSON |
| 回复结束后预测 | 客户端在 running → idle 时立即触发 `next`（`NEXT_DEBOUNCE_MS=320ms`），并保留手动触发 |
| 可接受、可编辑、不自动发送 | 候选只画灰字/占位，Tab 采纳为可编辑文本，不发送 |
| 可以跳过预测 | 模型可返回 `{"candidates":[]}`；个人/情感/测验/无可用内容/任务明确完成时要求返回空 |
| 不边打字边补全下一条 | `next` 只在空输入框显示；行内补写是独立的 compose 功能 |
| 预测任务下一步 | `NEXT_HISTORY_RULES` 明确优先看 diff/输出、重跑检查、修具体失败、要缺失证据、扩展交付物、提交/部署，并点名具体对象 |
| 预测纠正/批评 | `NEXT_HISTORY_RULES` 明确允许在助手明显失败或越界时预测有依据的纠正或批评 |
| 不重复已完成步骤 | `NEXT_HISTORY_RULES` 禁止重复对话里已完成的步骤或已提出的请求 |
| 长对话变慢/变贵 | `fitNativeHistory()` 按完整回合裁剪到 60 万 JSON 字符；`NEXT_HISTORY_RULES` 不再重复 JSON 摘要/工具活动；grounding 只读 24k 字符尾部 |
| 语言/口吻像用户 | 跨会话语言习惯画像 + `rankCandidates` 语言/长度/口吻过滤 + `looksLikeAssistantVoice` |

## 四、仍然存在的差距（下一步方向）

1. **工具定义占比已测出，重复副本已去掉**：voice.14 的 `native-size` 对 6 个存活会话实测，`toolChars` 为 54,643–78,340 字符，`toolHistoryChars` 几乎相同（如 77,867 对 77,890）——`toolHistory.tools` 是当前工具列表的副本。voice.15 在 `toolsMatch=true && updates=0` 时不再发送 `toolHistory`，4/6 会话每次省约 55k–78k 字符；另外 2 个会话工具集确有变化（updates 1–2、additions 3–6），完整保留了 `toolHistory`。同一预算下保留的回合更多（如 252 条消息的会话从 122 条提升到 167 条）。仍需观察下一次真实预测的输入 token 与延迟，评估是否还要压缩工具描述或省略 `tools`。
2. **触发时机**：公开资料只确认助手回复完成后“可能”出现建议，没有固定等待值。当前默认已切到 `nextTrigger='reply'`，只在 `running` 真→假后经现有 320ms settle 请求；`always` 仍作为兼容选项保留挂载/切换、清空草稿和附件变化路径。Host 目前没有把 `turn/end.reason` 桥接到客户端，所以 error/max-tokens/aborted 仍会走 running 兜底，不能把它们声称为 Codex 的 clean-turn 算法。
3. **本地质量评估语料已建立，小样本试点已完成**：安装 `zstandard` 后用 `collect-next.py` 从本机会话生成 80 条真实 next-message 用例（`dev/probes/corpus/next.jsonl`，gitignored，仅本地）；`regress.mjs` 新增 `--native` 支持原生历史路径，`next-corpus-stats.mjs` 可离线统计裁剪。10 条最短用例的在线试点显示旧 JSON 路径综合 3.8、硬伤 1/10，原生路径综合 3.3、硬伤 2/10——样本很小且评审有噪声，但提示原生规则在“具体性/角色不反转”上仍需改进；详见第六、七节。
4. **延迟**：voice.9 日志里原生预测耗时约 10–19 秒。裁剪上下文应降低输入 token，但 reasoning=high 的思考开销仍在；可以评估“下一条消息使用更低思考档位”的独立设置，或在不降低质量的前提下减少工具/历史体积。
5. **前缀缓存稳定性**：`fitNativeHistory()` 每轮从尾部重新填满预算，长会话中起始消息会逐轮滑动，可能降低供应商前缀缓存命中。可考虑按会话记住裁剪起点，或降到 80% 预算形成滞回，但需要权衡新鲜度。
6. **跨会话任务习惯记忆**：目前语言记忆只保存口吻与用词。未来可考虑在用户明确同意下保存“常见下一步动作”（如总是先看 diff、提交但不推送），用于候选排序；Codex 的公开说明强调不会主动检索记忆，因此这一步要谨慎且可清除。
7. **候选置信度**：Codex 公开行为允许单条建议或 skip，本地协议现在允许 1–3 条候选或空结果，不再为了凑满三条追加一次模型调用。模型仍没有公开 confidence 字段，本地继续依靠显式空结果、groundedness、助手口吻、回声和语言过滤。

## 五、voice.12 的验证记录

- 419 条 smoke 测试通过，`tsc` 通过。
- 新增测试：`fitNativeHistory()` 纯函数裁剪（保留 system/developer、最后一个完整回合、旧回合被丢弃、小历史不变、无 user 回合返回 null）；大投影预测走原生路径且只保留最近完整回合；`NEXT_HISTORY_RULES` 的关键规则短语。
- 变异反证：把 `fitNativeHistory()` 的预算判断放宽到 `budget * 100` 后，“大投影保留最近完整回合”用例变红；恢复后通过。
- 部署：`0.35.17-voice.12`，日志确认 `client-row inGraph: true`、`usage-restored`。
- 真实预测日志尚未在 voice.12 下产生；下一次预测应出现 `next-native-history`（含 `trimmed`/`droppedMessages` 与字符数）或 `next-native-trimmed`/`next-native-skipped`。

## 六、voice.14/15 的实测与去重

- 新增 `native-size` 零成本诊断：插件 `apply()` 用 `ctx.agents.list()` 对已存活会话测一次（`source: "apply"`），beacon 再补测（`source: "beacon"`）。不调用模型、不记录正文。
- 6 个真实会话的实测（voice.15）：
  - `session-02254a...`：615 条消息，`messageChars=1,514,759`，`toolChars=77,867`，`toolHistoryChars=77,890`，`toolsMatch=true`，`updates=0`，丢弃 `toolHistory` 后 `sendChars=1,592,626`，裁剪保留 199 条、`fittedChars=511,382`。
  - `session-3dbd2b...`：1142 条消息，`messageChars=2,444,548`，`toolChars=55,116`，`toolHistoryChars=56,387`，`toolsMatch=false`，`updates=2`，保留 `toolHistory`，裁剪保留 258 条、`fittedChars=586,901`。
  - `session-65bc56...`：252 条消息，`messageChars=1,166,055`，`toolChars=78,340`，`toolHistoryChars=78,363`，`toolsMatch=true`，`updates=0`，丢弃后 `sendChars=1,244,395`，裁剪保留 167 条、`fittedChars=551,369`。
  - `session-3ea6d3...`：397 条消息，`toolsMatch=false`，`updates=1`，`additions=3`，保留 `toolHistory`，裁剪保留 146 条、`fittedChars=502,358`。
  - `session-8c2c13...`：81 条消息，`toolsMatch=true`，`updates=0`，丢弃后 `sendChars=458,346`（原 536,236），无需裁剪。
  - `session-41e878...`：134 条消息，`toolsMatch=true`，`updates=0`，丢弃后 `sendChars=282,632`（原 337,298），无需裁剪。
- 结论：去重在多数会话生效且不丢失信息；工具集变化时保留 `toolHistory` 是必要的。下一步可以用同样方式检查 `tools` 本身是否能在预测场景省略（需先验证供应商适配），以及真实预测的延迟/命中率。
- 验证：420 条测试通过，`tsc` 通过；变异反证：把 `redundant` 固定为 `false` 后“重复 toolHistory 被丢弃”用例变红；voice.15 已部署，日志确认 `droppedToolHistory` 与 `sendChars`。

## 七、真实语料试点与“自动消息污染”发现（voice.16）

- 80 条真实 next-message 语料离线统计（纯文本、无工具）：20 条会触发裁剪，60 条无需裁剪，0 条连最后一个回合都放不下；平均 504 条消息，裁剪后平均保留 316 条、丢弃 188 条；总字符 31,363,785 → 19,162,281（省 12,201,504）。
- 10 条最短用例的在线试点（deepseek-flash，`max_tokens=768`，两臂各 10 次生成 + 10 次在线评分）：

| 臂 | overall | hard | sendable | adds_info | 语言错（规则探针） |
| --- | --- | --- | --- | --- | --- |
| 旧 JSON 路径 | 3.8 | 1/10 | 4.7 | 3.8 | 2 |
| 原生历史路径 | 3.3 | 2/10 | 4.1 | 3.4 | 1 |

- 逐条看，原生路径的硬伤来自：`next-030` 给出光秃秃的“继续”（评审认为没有信息量）；`next-025` 把角色弄反，用户问助手“刚才改了 settings.yaml 之后还是报错吗”，而实际应是用户报告结果。旧路径也有“继续”与轻微臆测，说明这是规则/提示词的共同薄弱点，不只是原生路径的问题。
- **重要发现**：真实会话的 `user/message` 事件里，只有 `source.kind === 'user'` 是真人；`agent-instructions`、`runtime-context`、`ptc-mode`、`skill-catalog`、`time-context` 都是 DSH 自动注入。本机 `~/.dsh/composer-quill-style.json` 的 60 条样例中有 **33 条**是 `<system-reminder>`/时间戳/工作区指令，说明旧版语言记忆长期在学系统提醒而不是用户口吻，`lastUserText` 也可能取到自动消息。
- voice.16 修复：`isHumanUserEvent()` 只认 `source.kind` 为 `'user'` 或缺失的 `user/message`；`looksLikeAutomaticContext()` 过滤已知的 `<system-reminder>`、时间戳、技能目录、裸路径等文本；`recentUserTexts()`（样式画像、`sessionDigest`、语言记忆）与 `lastHumanUserText()`（排序/grounding 的最后用户消息）都改用这套过滤；`readStyleMemory()` 在读取时过滤旧版本误存的自动内容，下一次写入时清理文件。
- voice.17 在 `NEXT_RULES`/`NEXT_HISTORY_RULES` 补了两条试点驱动的规则：除非助手明确询问是否继续，否则不要给光秃秃的“继续/好的/可以/ok”，要点名具体下一步；不要把用户该汇报的结果反问给助手。用同一 10 条用例重跑原生臂：overall 3.4（原 3.3），adds_info 3.6（原 3.4），hard 仍 2/10。`next-025` 从角色反转变成“改了还是报同样错，是不是要重启dsh”（评审认为臆测了尚未发生的重试结果）；`next-030` 仍是光秃秃的“继续”。
- **评估方法学警告**：`next-030` 与 `next-029` 的事件里完全没有 assistant 文本（只有用户消息与自动提醒），不符合 Codex“助手回复后预测”的状态；剔除这两条后，旧路径 8 条 overall 4.12、hard 0/8，原生 v16 3.75、hard 1/8，原生 v17 3.75、hard 1/8。语料还缺少 DSH 的真实 system prompt 与工具定义，原生臂在这批试点里处于劣势；因此这些数字只能用于发现失败模式，不能当作最终结论。
- voice.18 把“光秃秃的继续/好的”从提示词规则升级为硬过滤：`bareContinuationAllowed()` 只在最新助手明确提问或询问是否继续时保留这类单词候选，否则丢弃，兜底路径也不会复活；`继续完善项目` 这类具体下一步不受影响。已用单测与变异反证固定，尚未重新跑在线试点。
- 下一步：改进语料（要求预期用户消息之前有 assistant 文本、保留 source.kind、给原生臂提供代表性 system/developer 上下文），扩到 30 条较短用例做配对 A/B；再评估省略 `tools` 的收益与风险。

## 八、v2 语料与回声兜底修复（voice.19）

- 语料采集改进：`collect-corpus.py` 的 `load_messages()` 现在保留 `source.kind`；`collect-next.py` 只把 `source.kind === 'user'`（或缺失）的 `user/message` 作为预期用户消息，构建事件时剔除自动注入消息，并要求预期消息前紧邻一条 assistant 文本。重新生成 77 条 `next-v2.jsonl`：全部有 assistant 回复，自动提醒 0 条；离线裁剪统计为 2 条触发裁剪、75 条不裁剪、0 条放不下（平均 310 条消息、86,570 字符）。
- v2 的 10 条最短用例配对试点（同一 deepseek-flash、各 10 次生成 + 10 次在线评分）：

| 臂 | overall | hard | sendable | adds_info |
| --- | --- | --- | --- | --- |
| 旧 JSON 路径 | 4.5 | 0/10 | 5.0 | 4.5 |
| 原生路径 | 3.7 | 1/10 | 4.4 | 3.7 |

- 原生唯一硬伤 `next-044`：候选“确认后直接把它写进千夏的配置”是助手结尾提议的复述。主过滤已经用 `overlapScore > 0.85` 把它丢掉，但“全部候选被过滤”的兜底路径又把它放回来了。
- voice.18/19 修复：兜底路径现在复用回声、重复、助手口吻、光秃秃续写检查，不再放回被拒绝的回声；对长助手回复（>80 字符）回声参考改为 `closingSegment()` 的结尾 1–2 句，避免用整条长消息做字符重合导致误杀同主题好候选；短回复仍比较整条消息。单跑 `next-044` 展示了“语气再冷一点，少心软”等真实追问。
- 仍需注意：语料没有 DSH 的真实 system prompt 与工具定义，原生臂处于劣势；10 条样本仍不足以定论。下一步扩到 30 条并给原生臂补充代表性的 system/developer 上下文。

## 九、30 条配对试点、最新回复锚点与两条新规则（voice.20）

- 在 v2 语料上取最短 30 条（总字符 351,752），两臂各 30 次生成 + 30 次在线评分：

| 路径 | overall | hard | sendable | adds_info |
| --- | --- | --- | --- | --- |
| 旧 JSON 路径 | 4.17 | 0/30 | 4.80 | 4.30 |
| 原生路径（加“最新助手回复”锚点） | 3.97 | 2/30 | 4.53 | 4.10 |

- 原生路径在指令里新增 `The latest assistant reply`（裁剪到 600 字符，仍保留真实角色历史），弥补长历史里最后一条助手回复被稀释的问题。相比 10 条试点时 3.7 vs 4.5，差距缩小到 3.97 vs 4.17；样本仍小、原生臂仍缺 DSH 的真实 system prompt/工具定义。
- 原生两例硬伤：`next-020`（overall 1）复述助手刚提出的修复方案“把 thinkingLevelMap 里 max 映射到 xhigh”；`next-063`（overall 2）臆测用户已经点开高级选项并发来截图。两者都是“回声/臆测用户行为”的失败模式。
- voice.20 在 `NEXT_HISTORY_RULES` 补两条规则：
  - `Write as the USER, not as the assistant: never continue, echo, or paraphrase the assistant's reply, its diagnosis, or its proposed fix as the user's next message.`
  - `Never state that the user already did something (opened a panel, sent a screenshot, restarted, ran a check) unless the conversation shows they did; ask for it or propose it instead.`
- 只重跑这两条硬伤：`next-020` 从 overall 1 → 4（改为“那你帮我在DSH里找找哪里校验reasoning_effort，为什么列表里没有max”）；`next-063` 从 2 → 4（改为报告高级选项里实际有哪些设置）。模型输出有随机性，但方向与规则一致。
- 下一步：给原生臂补充代表性的 system/developer 上下文后再做 30 条配对；等待一次真实 `voice.20` 预测日志测量延迟/输入 token；评估触发时机与进一步压缩 `tools`。

## 十、补齐代表性 DSH system 上下文后的 30 条配对（voice.20 后）

- 从本机真实会话提取一份 11,717 字符的 DSH system prompt 到临时文件（不提交、不写进语料）；`regress.mjs` 新增 `--system-file=`，原生臂把它作为第一条 `system` 消息加入 `deriveMessages()`，legacy 臂保持原样。
- 同一 30 条 v2 用例、同一批旧路径结果对照：

| 路径 | overall | hard | sendable | adds_info |
| --- | --- | --- | --- | --- |
| 旧 JSON 路径 | 4.17 | 0/30 | 4.80 | 4.30 |
| 原生路径（无 system） | 3.97 | 2/30 | 4.53 | 4.10 |
| 原生路径 + 代表性 DSH system | **4.07** | **0/30** | 4.63 | 4.20 |

- 结论：补齐真实 system 上下文后，原生路径与旧路径的差距从 0.20 缩到 0.10，硬伤从 2 降到 0，已经进入 30 条样本的噪声范围。此前原生臂的大部分劣势来自合成语料缺少 DSH system prompt，而不是原生历史本身。
- 仍存在的低分（overall 3，不是硬伤）主要是 `adds_info`：`next-056` 复述“改完重启 DSH”，`next-020` 复述 max→xhigh 修复并让助手直接改，`next-058` 要求重做助手已完成的验证；另有 `next-063` 臆测了未出现的菜单项（grounded 3）。这些是后续规则/过滤可继续改进的方向。
- 局限：system prompt 来自单个真实会话，未包含真实工具定义/工具结果与 developer 消息；30 条仍小；语料与 prompt 文件均只留本地。

## 十一、工具 schema 字符拆分（voice.22）

`native-size` 增加 `toolNameChars`/`toolDescriptionChars`/`toolParameterChars`。voice.22 重载后 6 个真实会话的实测：

| 会话 | tools | toolChars | 名字 | 描述 | 参数 |
| --- | ---: | ---: | ---: | ---: | ---: |
| session-65bc56… | 91 | 78,340 | 1,541 | 22,781 | 50,093 |
| session-41e878… | 56 | 54,643 | 685 | 16,788 | 34,751 |
| session-3dbd2b… | 57 | 55,116 | 699 | 17,038 | 34,917 |
| session-02254a… | 90 | 77,867 | 1,527 | 22,531 | 49,927 |
| session-8c2c13… | 90 | 77,867 | 1,527 | 22,531 | 49,927 |
| session-3ea6d3… | 59 | 56,640 | 736 | 17,069 | 36,287 |

- 结论：工具名只占约 1–2%，描述约 30%，**JSON 参数 schema 占约 64–65%**。想再大幅节省工具载荷，必须压缩参数 schema 或省略 `tools`；截短描述最多省约 1–2 万字符（约 3–5k token）。
- 风险：预测模型不调用工具，但参数 schema 与工具描述会影响它对“助手能做什么”的认知；压缩/省略需要先验证供应商适配（历史 tool-call/tool 消息在无完整 schema 时是否被接受）并做 A/B。暂不盲目改，保留为 `tools-deeper` 待办。

## 十二、`adds_info` 规则与 6 条低分复测（voice.23）

- 针对 30 条原生+system 试点中 overall=3 的 6 条用例（`next-018/019/020/056/058/063`），在 `NEXT_HISTORY_RULES` 补两条：
  - 每条候选必须推进任务：新指令、具体约束、明确对象或助手未回答的问题；不要只确认/称赞/复述助手已提出或完成的步骤；已完成的检查/清理应提出下一个不同步骤。
  - 不要臆造对话里没有的 UI 项、菜单标签、文件名、数字或错误细节；不确定时提问。
- 用同一 6 条、原生路径 + 代表性 system 重跑并在线评分：

| 用例 | 之前 overall | 之后 overall | 之后建议 |
| --- | ---: | ---: | --- |
| next-018 | 3 | 4 | 我这个插件的源码是放桌面的，能不能挪到别的地方避免以后路径出问题 |
| next-019 | 3 | 3 | 改完还是报错，你看看是不是别的地方也写了 max |
| next-020 | 3 | 4 | 但是我用的就是SenseNova 官方 API啊，不是 rrx |
| next-056 | 3 | 4 | 现在是已经重启生效了吗 |
| next-058 | 3 | 4 | 先把 🟡 后端的部分修了，前端再说 |
| next-063 | 3 | 3 | 我自己改的话，具体勾哪一项？截个图告诉我 |

- 结果：4/6 从 3 升到 4，2/6 保持 3，硬伤 0/6，平均 overall 3.67。`next-020` 与真实下一句（“但是我用的就是SenseNova 官方 API啊”）几乎一致；`next-063` 仍被评审认为角色方向拧（助手说看不到页面、请用户截图，建议反过来让助手截图），是下一轮可继续细化的点。
- 仍是 6 条小样本、模型输出有随机性；只作为失败模式证据。

## 十三、截图/可见性场景的角色方向（voice.24）

- `next-063` 在 voice.23 下从臆测菜单项变成“我自己改的话，具体勾哪一项？截个图告诉我”，但助手刚说看不到页面、请用户截图，建议反过来让助手截图。
- voice.24 在 `NEXT_HISTORY_RULES` 补：当助手说自己看不到/无法访问并请用户提供截图、文件、日志等证据时，预测用户会发送什么或接下来问什么；不要让助手提供它刚说拿不到的东西；必须选择助手看不到的 UI 项时，询问准确标签或告诉助手当前可见内容，而不是编造菜单名。
- 单跑 `next-063`（原生 + 代表性 system）：overall 3 → 4，建议为“你自己登进去改吧，我把后台退出了”；其余候选为“高级选项里有这页了，接下来要怎么改”“高级选项里面没有端口绑定”。不再出现让助手截图的方向错误。

## 十四、工具参数 schema 压缩与供应商兼容性（voice.25）

- 合成兼容性探针 `dev/probes/tool-history-compat.mjs`（只用合成对话，不含用户数据）：在带 assistant `tool_calls` + `tool` 结果历史的请求里，分别测试无 `tools`、简化参数 schema、完整 schema 三种形态。DeepSeek chat completions 三次均返回 HTTP 200 且有正常文本回复（“What else is in this folder?” / “What does it say?” / “Thanks! Can you also tell me how many lines it has?”）。说明供应商不要求为历史 tool-call 重新提供完整工具 schema。
- 基于此，voice.25 的 `compactToolSchema()` 保留工具名与完整描述，把含 `properties`/`required` 的参数 schema 简化为 `{type:"object",properties:{}}`；已经是最简 schema 的工具不动。`compactNativeHistory()` 对 `tools`、保留的 `toolHistory.tools` 与 `updates.additions` 应用同样的压缩。
- 实测 6 个会话的工具参数 schema 占 `toolChars` 的 64–65%（34.7k–50.1k 字符）；压缩后预计每个会话省约 3.2–4.7 万字符（约 8–12k token），同时保留工具名和描述，预测模型仍知道助手能做什么；预测返回的任何 tool-call 仍会被整条拒绝。
- 局限：兼容性探针测的是 DeepSeek 官方 API 的原始 chat completions，不是 DSH 的 magpie 适配器；质量影响尚未做带真实工具定义的 A/B。voice.25 已加入 `compactedTools`/`sendToolChars`/`sendChars` 日志，下一次真实预测可观察实际载荷与耗时。

## 十五、原生历史裁剪的粘性前缀（voice.26）

- 问题：itNativeHistory() 原先每轮从末尾向前尽量填满预算，长会话中起点会逐轮滑动，供应商前缀缓存难以复用（此前研究笔记第四节第 5 点）。
- voice.26 改为：每个会话在进程内记住上次裁剪的起点消息 id（anchor，上限 200 个会话）。只要从该起点到末尾仍放得下预算，就保持同一前缀；旧起点放不下或首次裁剪时，选择最早能满足约 90% 预算的 user 起点，留约 10% 余量，让后续几个回合继续复用同一前缀。切口仍只落在 user 消息上，不拆开工具调用与结果。
- 纯函数验证：20 轮合成会话、预算 150000 时首次裁剪 anchor 为 u4（保留从 u4 起的完整回合，约 130k 字符）；增加到 21 轮后仍从 u4 开始、丢弃条数不变（约 138k 字符）。变异去掉 anchor 后，第二轮起点滑到 u5，用例变红。
- 日志 `next-native-history` 增加 stickyAnchor，下一次真实预测可观察是否复用了旧起点；真实前缀缓存命中率仍需供应商 usage 的 cacheRead 数据验证。

## 十六、跨会话动作习惯、工具活动补全与 188 条离线评估（voice.28）

- **跨会话动作习惯**：`styleProfileFromTexts()` 在已有的长度、语言、语气词和示例之外，增加 `commonActions`（最多 5 个，出现至少 2 次才保留）。它只统计风格记忆里已经存在的用户消息，不新增原始文本存储；删除/清空风格记忆会同时影响它。提示词把它标为“弱习惯”，不能覆盖当前对话证据。
- **工具活动补全**：`toolDigest()` 保留最近 24 次调用（原 16），target 上限 200 字符、结果摘要上限 400 字符（原 160/240），并附带脱敏后的原始参数摘要（最多 200 字符）。原生历史路径在两种情况下会把这份摘要放进最终指令：历史被裁剪，或 Host 的 `deriveMessages()` 没有 tool 消息。这样即使旧回合被裁掉，或 MCP/连接应用工具只留在事件日志里，模型仍能看到最近工具名、目标、参数和结果片段。
- **仍未完全覆盖的部分**：插件仍只读取当前 Session 的事件和本机风格记忆，不能主动查询外部连接应用或跨会话任务结果；工具摘要是有界摘要，不是原始完整工具输出；`commonActions` 是词面动作统计，不是接受率加权的任务策略模型。
- **大样本离线评估**：`collect-next.py --cases 200 --per-session 6` 从本机会话收集了 188 条真实 next-message 用例（本地 `dev/probes/corpus/next-v4.jsonl`，不提交）。`next-corpus-stats.mjs`：188 条中 3 条触发裁剪、185 条完整放入预算；平均 315 条消息、原始平均 86,970 字符。
- **排序/过滤探针**：新增 `dev/probes/next-ranking-eval.mjs`，不调用模型，把真实下一条用户消息与 2 条确定性干扰项、助手结尾回声和“继续”一起送入 `rankCandidates()`。188 条结果：真实下一句保留 172/188（91.5%），助手结尾回声被拒绝 188/188，裸“继续”被拒绝 179/188（95.2%），真实下一句排第一 74/188（39.4%）。最后一项只是随机干扰项下的诊断，不是模型生成质量或 Codex benchmark；部分语料本身包含重复上一条用户消息或助手回声，会被产品过滤。
- **仍待补的在线评估**：30 条在线配对仍是最新的模型生成质量样本；本次扩大的是本地用例数和离线排序/过滤覆盖。要做“是否接近 Codex”的结论，还需要用同一批 188 条（或更大）做带真实 system/developer/tool 上下文的在线评分，并记录成本、延迟和评分失败率。

## 十七、包名重命名后的客户端模块 id 修复（voice.29）

- 包名改为 `dsh-composer-quill-codex` 后，DSH 能加载宿主模块，但对话里看不到插件：日志只有 `client-row inGraph: false`，没有 `module`/`dock` beacon。
- 根因是 `client/wrapper.js` 仍把 `window.__ModuleLoader__.load` 的 id 写死为旧包名 `dsh-composer-quill`。DSH 要求浏览器 bundle 的 lazy factory id 等于 package name；宿主侧的 `clientPath()`/`graph` 自检也仍查询旧 id。
- voice.29 把 wrapper id、宿主自检和本地 profile 来源识别都改为 `dsh-composer-quill-codex`。desktop profile 的 `dsh.profile.bundles`、`dependencies`、`pnpm-lock.yaml` 和 `node_modules` junction 也需要同步到新包名；旧 junction 可以保留，但不再作为加载入口。

## 十八、助手完成汇报/提议混入下一条用户消息（voice.30）

- 用户反馈插件又生成了一句问话口吻的候选：“现在好了，旧的那个 dsh-composer-quill junction 要不要删掉”。日志确认这是 next 模型生成的真实候选，不是客户端显示了助手原文。
- voice.30 在 `ASSISTANT_VOICE_PATTERNS` 增加两种高精度过滤：
  - 先报告完成/修好（“现在好了”“已经修好了”等），随后用“要不要/需要我/要我/我可以……”向用户发问或提议；
  - 带第一人称的助手式提议（“要不要我删掉”“要我把……吗”等），同时要求后面出现明确的动作词。
- 同时保留普通用户提问，例如“旧的那个 junction 要不要删掉？”；单测同时验证了助手式完成汇报被拒绝、普通用户问句继续可用、以及正常用户候选仍能排在第一。
- `NEXT_RULES` 与 `NEXT_HISTORY_RULES` 各补一条规则，明确禁止把助手的完成汇报或提议写成用户消息。

## 十九、回答选择题的误杀、真实 next 用量与评估口径（voice.31）

- **误杀审计**：188 条离线语料中 16 条真实下一句被过滤。6 条是重复上一条用户消息（有意去重），10 条与助手相关。逐条复算后，5 条是用户在选择助手刚给出的选项，属于误杀：
  - next-055「只装、你自己挑时间重启」——助手问“要我**现在就装并重启**，还是**只装、你自己挑时间重启**？”
  - next-080「审批类调用进每日限额」——助手表格里“是否进每日限额——**仍在等你拍板**”
  - next-083「完成后跟我说一声，我接手后面全部配置：」——助手前文有同样的加粗指令
  - next-093「把热点切到 5GHz」——助手列出的第 1 个方案
  - next-183「让判题区叠在下面」——助手问“是不是希望……让判题区叠在下面？你说哪种，我改。”
- **voice.31 规则**：
  - 新增 `answersAssistantQuestion()`：助手结尾句在问选择/确认（问号或“要不要/是否/哪种/哪个/还是/等你拍板”等），候选 ≤40 字符、陈述/祈使句、不是问句（不含结尾问号/`吗`/`呢`/`要不要`/`是否`）、不是助手口吻；候选出现在结尾段、与结尾段 `overlapScore ≥ 0.75`、或出现在助手整条消息里（仅限短陈述句）时放行。
  - 助手原文包含检查从整条消息改为 `closingSegment()`；整条消息只对 ≥24 个归一化字符的完全匹配直接丢弃。短片段是否回声交给结尾段重合与 `closingEchoScore` 判断。
  - 仍保持拒绝：next-119（接受结尾提议）、next-130（长表格复述）、next-146（把助手问句问回去）、next-150（复述助手建议）、next-086（助手式“我可以帮你修”）。
- **188 条离线结果**（`node dev/probes/next-ranking-eval.mjs --corpus=dev/probes/corpus/next-v4.jsonl --json`）：

| 指标 | voice.30 | voice.31 |
| --- | ---: | ---: |
| 真实下一句保留 | 172/188（91.5%） | **177/188（94.1%）** |
| 助手结尾回声拒绝 | 188/188 | **188/188** |
| 裸“继续”拒绝 | 179/188 | **179/188** |
| 真实下一句排第一（诊断） | 74/188（39.4%） | **78/188（41.5%）** |

- **助手口吻边界**：`ASSISTANT_VOICE_PATTERNS` 的句首边界补上 `（(：「【` 与全角/半角冒号；新增“需要的话我可以……”“我来帮你……”“有问题随时说”等变体。保留普通用户句（“需要的话我自己来。”“我可以自己重启。”）。
- **真实 next 用量**：`result` 增加 `elapsedMs`（请求进入到产出），`usage-call` 增加 `ms`（单次模型调用耗时）。新增 `dev/probes/next-usage.mjs`（`npm run probe:next-usage`），按 `requestId` 配对 request/result/usage-call，排除 `probe-` 会话，输出各 build 的 p50/p90、候选数分布、token 与 cacheRead 占比。
  - 截至 voice.31 开发时的本机日志：64 个 next 请求、50 个 result、p50 7,990 ms、p90 20,213 ms、最大 25,156 ms；47 条有 usage 的调用中 1 条 `hasUsage:false`；cacheRead 913,360 / (input 3,312,299 + cacheRead 913,360) = 21.6%。voice.28 的 cacheRead 占比 28.5%，voice.30 为 21.5%，前缀缓存并非每轮稳定命中，后续可结合 `stickyAnchor` 日志继续分析。
  - 旧日志没有新字段时，报告回退到 request/result 时间戳配对；缺失 `hasUsage` 单独计数，不当作 0 用量。
- **评估探针口径**：`score.mjs` 的展示/触发率只统计有评分的行，grading error 单独进 `failed`；`rank-policy.mjs` 的 `avgDistinctPerCase` 改为先按行取去重候选数再求平均（1、1、3 → 1.67）；`rank-weight.mjs` 去掉不存在的 `production.jsonl`，改为必须传 `--corpus=`。这些都有合成用例钉住，不需要真实语料或网络。

## 二十、next 缓存低命中排查与 A/B 开关（voice.32）

- **现象**：长会话 `session-02254a04` 的 voice.31 两次 next 预测：
  - 10:53:33Z：`droppedMessages=80`、`stickyAnchor=false`、input 132,949、cacheRead **256**、elapsedMs 11,186
  - 10:55:35Z：`droppedMessages=80`、`stickyAnchor=true`、input 147,017、cacheRead **256**、elapsedMs 14,693
- **前缀核对**：从会话事件按 DSH `SurfaceManager` 的 `replace` 语义重建 `deriveMessages()`，两次预测的原始消息数 282/302；保留同一个 system 消息（seq 12090）与同一条锚点用户消息（seq 12351），裁剪后 202/222 条，前 202 条逐条哈希完全一致；工具列表 96 个、hash 一致；10:53–10:55 之间没有新的 `system/message`、`request/header` 或 `compaction`。所以不是裁剪起点或标题前缀漂移，`stickyAnchor` 确实生效。
- **对照**：同一时段主模型在两次预测之间连续调用约 10 次，每次 cacheRead 247,296–260,352；另一个近乎不裁剪的会话 `session-65bc56f1`（`droppedMessages=1`，两次请求 totalChars 都是 503,791）在空闲 33 分钟后再次预测时 cacheRead **128,768**、input 730（缓存占比 99.4%）。结论最符合证据：裁剪后的预测提示词与主模型提示词在开头就分叉，无法复用主模型的热缓存；它自己的前缀缓存条目又被中间的主模型调用挤掉，只剩约 256 token 的公共头部。
- **voice.32 诊断**：`next-native-history` 增加 `experiment` 与只读哈希字段 `prefixHash`（前 8 条消息 + tools + toolHistory）、`prefixMessagesHash`、`toolsHash`、`toolHistoryHash`、`payloadHash`、`prefixMessages`，不记录任何正文。
- **voice.32 A/B 开关（开发用）**：状态目录的 `next-cache-experiment.json` 写 `{"mode":"full"}` 后，下一次 next 请求跳过 600k 裁剪与工具 schema 压缩，直接发送 `nativeHistory()` 原始投影；删除文件回到默认臂。开关每次请求重新读取，不需要重启。两臂用 `next-native-history` 的 `experiment`/`prefixHash`/`toolsHash`/`toolHistoryHash`/`payloadHash` 与 `usage-call` 的 `input`/`cacheRead`/`ms` 对比。
- **实验假设**：B 臂完整前缀若命中主模型热缓存，cacheRead 应达到 20 万 token 以上、未缓存 input 降到几千；长会话原始投影约 105 万 JSON 字符（约 26 万 token），需同时观察上下文窗口、成本与延迟。实验结果待真实 next 请求回填。

### voice.32 A/B 首轮结果

- A 臂（`session-3ea6d303`，trim）：messages 118 / dropped 351，tools 98（compacted），totalChars 482,359，input **154,315**，cacheRead **512**，elapsedMs 30,359。
- B 臂（`session-02254a04`，full）：messages 590 / dropped 0，tools 96（未压缩），totalChars 1,785,157，input **454,397**，cacheRead **4,608**，elapsedMs 13,909。
- B 臂触发前一秒，同一会话主模型刚以 max effort 命中 cacheRead 455,936；B 的消息列表前 589 条与主模型完全一致，tools/toolHistory 也相同，但 B 的 `reasoning` 是插件设置的 **high**，主模型是 **max**。推测供应商按 reasoning effort 分缓存桶，或该参数改变了隐藏前缀。
- voice.33 扩展实验文件：`{"mode":"full","reasoning":"max"}` 会把实验请求的思考强度固定为主会话的 max，用来验证这个推测；默认裁剪臂不受影响。

### voice.33 full + max 复测结果

同一会话 `session-02254a04` 的三次请求对比：

| 臂 | 时间 | 裁剪/工具 | input（未缓存） | cacheRead | output | 总 token | 耗时 | 估算费用 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| A（trim + high） | 10:55:35Z | 裁剪 80，tools 压缩 | 147,017 | 256 | 57 | 147,330 | 14,693 ms | $0.02209（¥0.157） |
| B（full + high） | 12:19:24Z | 不裁剪，tools 未压缩 | 454,397 | 4,608 | 216 | 459,221 | 13,909 ms | $0.06830（¥0.485） |
| B（full + max） | 13:06:38Z | 不裁剪，tools 未压缩 | **1,717** | **499,200** | 51 | 500,968 | 16,733 ms | **$0.001786（¥0.0127）** |

- `full + max` 命中主模型缓存，cacheRead 占比 99.66%；未缓存 input 只有 1,717，估算费用约为 A 臂的 **1/12.4**。
- B 臂 `full + high` 只有 4,608 cacheRead，费用是 A 臂的 3.1 倍；消息前缀、tools 和 toolHistory 都与主模型一致，唯一差异是 reasoning effort（high vs max）。这确认了供应商按思考强度区分缓存命名空间（或该参数改变了隐藏前缀）。
- 代价：`full + max` 的总 prompt token 约 50 万，是 A 臂的 3.4 倍；延迟 16.7s，比 A 的 14.7s 略高。只有命中主模型缓存时费用才低，冷缓存下 full 臂会明显更贵。
- 默认仍是 A 臂（裁剪 + 工具压缩）；实验文件已删除。是否把「预测时跟随主会话的 reasoning effort」和「大前缀对齐主模型缓存」做成默认策略，需要再决定，并应保留冷缓存/超长会话的回退。

### voice.34 默认策略

- 默认优先 `full`：主模型最近 10 分钟内的最后一次 assistant 调用满足 `cacheReadTokens / totalTokens ≥ 0.5`（`mainCacheWarm()`），原始投影 ≤2,500,000 JSON 字符，且没有指定其他模型（`routeOf(override) === undefined`）。
- `full` 时跟随主会话 `requestHeader().config.reasoningEffort`；如果用户固定了其他模型，或缓存冷/过期/超长，则回退到 600k 裁剪 + 工具 schema 压缩 + 插件设置的预测强度。
- `next-native-history` 记录 `strategy`/`strategyReason`/`cacheWarm`/`mainCacheAgeMs`/`mainCacheRead`/`mainCacheTotal`/`fullBudget`/`followsSessionModel`/`sessionEffort`，便于确认为什么走 full 或 trim。
- 默认仍可用实验文件强制 `full` 或指定 `reasoning` 复测；文件缺失或损坏按默认策略处理。

### voice.35 修正：同模型固定路由也算跟随会话

- voice.34 首次真实复测仍走 `trim`，`strategyReason=model-override`；日志显示 `pinnedModel=openkodo/deepseek-v4.1-flash-1214` 与主会话相同，主模型刚以 `max` 命中 558,208/559,682 缓存。原因：`followsSessionModel` 只检查 `routeOf(override) === undefined`，把任何显式固定的模型都当成不同模型。
- voice.35 用 `sessionModelFollowed()` 比较 override 与 sessionRoute / requestHeader.config：provider 和 model 都相同就视为跟随会话；只有真正不同的模型才回退裁剪。
