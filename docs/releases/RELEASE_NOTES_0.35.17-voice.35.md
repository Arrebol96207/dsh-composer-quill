[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Fixed the default full-prefix strategy treating a pinned model as an override even when its provider and model match the main conversation. A same-model pin now counts as following the session, so the warm full prefix and the session's reasoning effort are used as intended.
- A genuinely different pinned model still falls back to the trimmed payload and the configured prediction effort.

<a name="简体中文"></a>
## 简体中文

- 修复默认完整前缀策略的一个判断问题：插件固定了模型时，即使 provider 和 model 与主会话完全相同，也会被当成“指定了其他模型”而强制裁剪。现在同模型固定也视为跟随会话，会按预期走热缓存完整前缀并跟随主会话 reasoning effort。
- 只有真正与主会话不同的固定模型才会回退到裁剪和插件设置的预测强度。
