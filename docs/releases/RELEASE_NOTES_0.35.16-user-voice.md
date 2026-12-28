[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Local patch on top of 0.35.16 for issue #14 (assistant-voice leaks). The compose rules now forbid continuing the assistant's side, include a worked counter-example, and end with a speaker check.
- A high-precision `looksLikeAssistantVoice` guard rejects stock assistant offers, hypothetical follow-ups that ask the user to send logs, and help-desk sign-offs in draft appends, sentence fallbacks, whole-draft rewrites and next-message candidates. Explicitly requested sample replies stay eligible. When the only candidate is assistant voice, Quill shows nothing.

<a name="简体中文"></a>
## 简体中文

- 在 0.35.16 上针对 issue #14（助手口吻泄漏）的本地补丁。补写规则禁止续写助手那一侧，加入一条反例，并以说话人检查收尾。
- 新增高精度的 `looksLikeAssistantVoice` 拦截：草稿补写、句子兜底、整段改写和「下一句」候选都会丢弃助手式的主动帮忙、假设出错后让用户发日志、客服式收尾等话术。明确要求代拟的示例不受影响；唯一候选是助手口吻时宁可不显示。
