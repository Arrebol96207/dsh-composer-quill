[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Automatic compose completion now waits for 10 seconds without typing by default (`COMPOSE_DEBOUNCE_MS = 10000`). The Pause setting accepts 1000–60000 ms. Every keystroke or deletion cancels the pending timer and starts a new wait; drafts covered by an on-screen proposal also wait at least the configured pause (`max(1200, pause)`). The old per-keystroke adaptive cadence was removed. Manual shortcut requests stay immediate.
- A saved config from an older build that still carries a pause of 2000 ms or less is migrated once to the new 10-second default (`dsh.composer-quill.pauseSchema = 2`); a pause chosen afterwards is kept.
- `styleProfile` now reads up to 30 recent user messages and adds `examples` (up to four masked, clipped real user messages near the user's typical length), `commonParticles`, `questionShare`, `exclamationShare` and `usesEmoji`. Prompts instruct compose and next-message predictions to imitate the user's wording, rhythm, punctuation and particles from these examples while using them only as style data, never copying old topics or facts.

<a name="简体中文"></a>
## 简体中文

- 自动草稿补写默认改为停手 10 秒才请求（`COMPOSE_DEBOUNCE_MS = 10000`）；「停顿」设置范围改为 1000–60000 ms。每次输入或删除都会取消旧计时并重新等待；草稿仍在旧建议里的情况也至少等设置值（`max(1200, 设置值)`）。原来的逐字节奏自适应已移除；手动快捷键仍然立即请求。
- 旧版本保存的设置里停顿为 2000 ms 及以下的，会一次性迁移到新的 10 秒默认值（`dsh.composer-quill.pauseSchema = 2`）；之后你自己改的停顿值会被保留。
- `styleProfile` 现在读取最近至多 30 条用户消息，新增 `examples`（最多 4 条真实用户原话，按接近用户典型长度挑选，脱敏截断）、`commonParticles`、`questionShare`、`exclamationShare`、`usesEmoji`。补写与「下一句」提示词要求模型从这些示例里模仿用户的用词、节奏、标点和语气词，但仅作为风格数据，不复制旧话题或事实。
