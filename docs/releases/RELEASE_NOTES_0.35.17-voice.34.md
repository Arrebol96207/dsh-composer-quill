[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Next-message predictions now prefer the full raw native prefix when the main model's cache was recently warm (its last call within 10 minutes hit at least 50% of the prompt from cache), the projection is at most 2.5 million JSON characters, and no different model is pinned. In that mode Quill also follows the main conversation's reasoning effort so the provider can reuse its prefix cache.
- If the cache is cold or stale, a different model is pinned, or the projection is longer than that limit, Quill falls back to the previous trimmed 600k-character payload, compact tool parameter schemas, and the configured prediction effort.
- `next-native-history` now records `strategy`, `strategyReason`, `cacheWarm`, `mainCacheAgeMs`, `mainCacheRead`, `mainCacheTotal`, `fullBudget`, `followsSessionModel` and `sessionEffort` so each prediction shows which path ran and why.
- The default change is based on measured A/B runs: full + matching max effort hit 499,200 cached tokens with 1,717 uncached input (estimated $0.001786 per call), versus the trimmed arm's 256 cached and 147,017 uncached ($0.02209).

<a name="简体中文"></a>
## 简体中文

- 下一句预测现在优先发送完整原始原生前缀：当主模型缓存刚热过（最近 10 分钟内的最后一次调用至少 50% 的 prompt 命中缓存）、原始投影不超过 250 万 JSON 字符、且没有指定其他模型时，会跟随主会话的 reasoning effort，让供应商复用前缀缓存。
- 缓存已冷或过期、指定了其他模型、或投影超过上限时，回退到原来的 60 万字符裁剪、工具参数压缩和插件设置的预测强度。
- `next-native-history` 新增 `strategy`、`strategyReason`、`cacheWarm`、`mainCacheAgeMs`、`mainCacheRead`、`mainCacheTotal`、`fullBudget`、`followsSessionModel` 与 `sessionEffort`，可直接看出每次预测走了哪条路及原因。
- 默认策略来自真实 A/B：full + 对齐的 max effort 命中 499,200 缓存 token、未缓存 input 1,717（估算单次 $0.001786）；裁剪臂为 256 缓存、147,017 未缓存（$0.02209）。
