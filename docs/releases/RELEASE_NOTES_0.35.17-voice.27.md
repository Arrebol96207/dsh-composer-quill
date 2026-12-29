[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- The default next-message trigger now matches the Codex-style product contract more closely. Automatic predictions run after an assistant turn settles, while opening or switching a session, clearing the draft, and changing attachments only restore a valid stored suggestion. Users who want the previous behavior can select **Always**, and the manual shortcut remains immediate.
- Next-message prompts now allow one to three grounded candidates or an explicit empty result. A valid single candidate is kept as-is, so Quill no longer makes a second model call just to manufacture more choices. This follows the public single-suggestion-or-skip pattern and avoids paying for weaker variants.
- Added a high-precision normalized character-bigram check against the assistant's closing segment. Near-duplicate restatements of the assistant's closing offer are filtered in both the normal and fallback paths, while the existing topic-overlap guard remains unchanged for longer replies.
- The 424-test smoke suite covers the new default, single-candidate behavior, and closing-echo rejection. Public Codex material still does not disclose a confidence score, fixed delay, or clean-turn reason bridge. The client therefore keeps the existing 320 ms settle and running-state fallback.

<a name="简体中文"></a>
## 简体中文

- 下一条消息预测的默认触发现在更接近 Codex 风格。自动预测只在助手回合结束后请求，打开或切换会话、清空草稿和改变附件时只恢复仍有效的已存建议。需要旧行为时可在设置中选择「始终」，手动快捷键仍然立即生效。
- 下一条消息提示词现在允许返回 1–3 条有依据的候选，也允许显式空结果。有效的单条候选会原样保留，不再为了凑够多个选项追加一次模型调用，减少为较弱变体付费的情况。
- 新增针对助手结尾的高精度归一化字符双字相似度检查。接近复述助手结尾提议的候选会在主过滤和兜底路径同时丢弃，长回复仍保留原有的主题重合保护，避免误伤正常追问。
- 424 条 smoke 测试覆盖默认配置、单条候选和结尾回声过滤。公开 Codex 资料仍没有置信度分数、固定延迟或 clean-turn 原因桥接的实现细节，因此客户端继续使用现有 320 ms settle 与 running 状态兼容兜底。
