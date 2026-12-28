[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Native-history trimming now uses a sticky per-Session prefix anchor. The host remembers the first kept message id (up to 200 Sessions per process). While the suffix from that anchor still fits the 600,000-character budget, the next prediction keeps the same prefix instead of sliding the window every turn, which helps provider prefix caching.
- When the old anchor no longer fits (or on the first trim), the window starts at the earliest user message whose suffix fits about 90% of the budget, leaving ~10% headroom so the following turns can keep the same prefix. Cuts still land only on user messages, so a tool call and its result are never separated.
- `next-native-history` now logs `stickyAnchor`. A pure test verifies that a 20-turn history trimmed at budget 150,000 starts at `u4` and a 21-turn history keeps `u4`; removing the anchor makes the test slide to `u5` and fail.
- Real provider cache-hit impact still needs the next real prediction's `cacheRead` usage data.

<a name="简体中文"></a>
## 简体中文

- 原生历史裁剪现在使用每个会话的粘性前缀起点（anchor）：宿主记住上次保留的第一条消息 id（每进程最多 200 个会话）。只要从该起点到末尾仍放得下 60 万字符预算，下一次预测就保持同一前缀，而不是每轮滑动窗口，从而利于供应商前缀缓存。
- 旧起点放不下或首次裁剪时，选择最早能满足约 90% 预算的 user 消息作为起点，留出约 10% 余量，让后续几个回合继续复用同一前缀。切口仍只落在 user 消息上，不会拆开工具调用与结果。
- `next-native-history` 新增 `stickyAnchor` 日志。纯函数测试验证：20 轮历史在 150000 预算下从 `u4` 开始，增加到 21 轮后仍保持 `u4`；去掉 anchor 后起点滑到 `u5`，用例变红。
- 真实供应商缓存命中收益仍需下一次真实预测的 `cacheRead` 用量数据验证。
