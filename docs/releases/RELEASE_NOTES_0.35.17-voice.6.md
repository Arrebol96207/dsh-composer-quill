[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Language-style memory is now persistent across sessions on this machine: `rememberStyle()` keeps up to 60 recent user messages (masked, clipped to 320 characters) in `~/.dsh/composer-quill-style.json`.
- Prediction prompts use `styleProfileForPrompt()`: the current session plus remembered samples from earlier sessions, so a new session starts with your usual wording, particles, punctuation, length and tone. Ranking still uses only the current-session profile.
- The newest user message is always kept as the first style example, even when average length is inflated by a long message; duplicates are deduplicated and probe sessions never read or write the memory.
- Deleting the style memory file and reloading the plugin clears the remembered profile.

<a name="简体中文"></a>
## 简体中文

- 语言习惯画像现在可以跨会话持久保存：`rememberStyle()` 在本机 `~/.dsh/composer-quill-style.json` 中保留最近至多 60 条用户消息（已脱敏、截断到 320 字符）。
- 预测提示词使用 `styleProfileForPrompt()`：当前会话消息与之前会话记住的样例合并，新会话一开始就带上你常用的用词、语气词、标点、句长和语气。候选排序仍只看当前会话的画像。
- 最新一条用户消息始终作为第一条风格示例保留，即使平均句长被某条长消息拉高；重复消息会去重，探针会话不读写这份记忆。
- 删除该风格记忆文件并重新加载插件即可清空记忆。
