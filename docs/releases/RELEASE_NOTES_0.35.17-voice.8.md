[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Settings → Quill → Language memory now lists each saved sample with its own Delete button. Deleting one sample removes it from `~/.dsh/composer-quill-style.json` and shows a short status line.
- Deleted samples leave a tombstone hash in the same local file, so the next prediction scanning the same conversation cannot add that text back. Up to 500 tombstones are kept.
- Clear language memory still resets both the saved samples and the tombstones, then relearns from the current conversation on the next prediction.

<a name="简体中文"></a>
## 简体中文

- 「设置 → 续笔 → 语言记忆」的每条样例旁新增独立「删除」按钮；删除后立即从 `~/.dsh/composer-quill-style.json` 移除并显示提示。
- 被删除的样例会留下一个哈希墓碑（同一本地文件内，最多 500 条），之后预测再次扫描同一会话时不会把它加回来。
- 「清空语言记忆」仍会同时清空样例与墓碑，下一次预测再从当前会话重新学习。
