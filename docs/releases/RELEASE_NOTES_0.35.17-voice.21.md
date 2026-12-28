[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added a `Next-message trigger` setting (Settings → Quill → Mode section) with two values:
  - **Always** (default, original behaviour): automatic next-message predictions still run when opening/switching a session, clearing the draft, or changing attachments, as well as when a turn ends.
  - **Only after an assistant reply**: automatic next-message predictions run only when a turn finishes (`running` true → false), like Codex Composer predictions. Opening/switching a session, clearing the draft, and attachment changes still restore an already stored suggestion but do not start a model call. The manual shortcut and manual retry still work.
- Existing configs without the field migrate to `always`; malformed values fall back to `always`.
- The settings panel now has a select for this option with Chinese and English labels, and both README settings tables document it.
- Test count is now 423; a mutation that removes the mount gate turns the new reply-only test red.

<a name="简体中文"></a>
## 简体中文

- 新增「下一条消息自动预测」设置（设置 → 续笔 → 模式区域），有两个值：
  - **始终**（默认，保持原行为）：打开/切换会话、清空草稿、附件变化以及回合结束时，仍会自动请求下一条消息预测。
  - **仅助手回复后**：只在回合结束（`running` 真→假）时自动请求下一条消息预测，行为对齐 Codex Composer predictions。打开/切换会话、清空草稿、附件变化仍会恢复已存建议，但不会发起模型调用；手动快捷键与手动重试仍然可用。
- 旧配置缺少该字段时迁移为 `always`；非法值回退到 `always`。
- 设置面板新增该下拉框（中英文文案已补齐），中英文 README 的设置表都已记录。
- 测试增至 423 条；去掉挂载闸门的变异会让新的 reply-only 用例变红。
