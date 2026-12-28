[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Settings → Quill → Language memory now shows what the local style memory has learned: saved message count, last update, average length, language, common particles, question/exclamation shares, emoji/greeting/period habits, and the saved masked message samples.
- Refresh reloads the snapshot. Clear language memory asks for a second confirmation, deletes `~/.dsh/composer-quill-style.json`, clears the in-memory cache and shows the empty state. The next prediction starts relearning from the current conversation.
- The settings route reuses the existing token-only `/composer-quill/usage` endpoint (`style: true` / `resetStyle: true`), so no new unauthenticated route is added.

<a name="简体中文"></a>
## 简体中文

- 「设置 → 续笔 → 语言记忆」现在可以查看本地风格记忆学到了什么：已保存消息数量、最近更新时间、平均字数、语言、常用语气词、问句/感叹句占比、表情/寒暄/句号习惯，以及保存的脱敏原话样例列表。
- 点「刷新」重新读取；点「清空语言记忆」需要二次确认，确认后删除 `~/.dsh/composer-quill-style.json`、清空内存缓存并显示空状态。下一次预测会从当前会话重新开始学习。
- 设置页复用已有的仅令牌可访问 `/composer-quill/usage` 路由（`style: true` / `resetStyle: true`），不新增无鉴权路由。
