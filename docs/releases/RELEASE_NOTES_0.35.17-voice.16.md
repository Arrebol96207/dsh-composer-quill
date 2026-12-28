[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Fixed a real data-quality bug: DSH stores automatic context (workspace instructions, runtime context, skill catalogs, timestamps) as `user/message` events with a non-`user` `source.kind`. Quill was treating all of them as human messages, so the local style memory, `sessionDigest`, and the "last user message" used for ranking/grounding were polluted. In the local memory, 33 of 60 saved samples were `<system-reminder>`/timestamp/instruction text.
- `isHumanUserEvent()` now accepts only `user/message` events whose `source.kind` is `'user'` or missing (older/test events). `looksLikeAutomaticContext()` additionally filters known injected text such as `<system-reminder>`, `Time sampled while preparing…`, skill catalogs and bare absolute paths. `recentUserTexts()` and the new `lastHumanUserText()` apply both filters, so style profiles, cross-session language memory, `sessionDigest`, candidate ranking and grounding all learn only from real user speech.
- Existing `~/.dsh/composer-quill-style.json` entries are filtered when read; the next prediction's write persists the cleaned list. The settings panel therefore immediately stops showing injected reminders as learned examples.
- Added a 80-case local next-message corpus, an offline trimming-statistics probe, and `--native` support in the regression harness. A 10-case online pilot (small, noisy) showed the native path at overall 3.3 / hard 2 of 10 versus legacy 3.8 / hard 1 of 10, which motivated this fix and further prompt work.

<a name="简体中文"></a>
## 简体中文

- 修复一个真实的数据质量 bug：DSH 会把工作区指令、运行时上下文、技能目录、时间戳等自动内容存成 `user/message` 事件，但它们的 `source.kind` 不是 `user`。续笔此前把它们全当成人话，导致本地语言记忆、`sessionDigest` 以及用于排序/grounding 的“最后一条用户消息”都被污染。本机记忆的 60 条样例里有 33 条是 `<system-reminder>`/时间戳/指令文本。
- `isHumanUserEvent()` 现在只接受 `source.kind` 为 `'user'` 或缺失（旧事件/测试）的 `user/message`；`looksLikeAutomaticContext()` 额外过滤 `<system-reminder>`、`Time sampled while preparing…`、技能目录和裸绝对路径等已知注入文本。`recentUserTexts()` 与新的 `lastHumanUserText()` 同时应用这两层过滤，因此风格画像、跨会话语言记忆、`sessionDigest`、候选排序和 grounding 都只学习真人消息。
- 已有的 `~/.dsh/composer-quill-style.json` 条目在读取时会被过滤，下一次预测写入时会把清理后的列表落盘；设置面板也会立即不再把注入的提醒当作学到的样例。
- 新增 80 条本地 next-message 语料、离线裁剪统计探针，以及回归探针的 `--native` 支持。10 条最短用例的在线试点（样本小、有噪声）显示原生路径综合 3.3、硬伤 2/10，旧 JSON 路径综合 3.8、硬伤 1/10；这促使我们继续修复上述污染并改进提示词。
