[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Added hash-only prefix diagnostics to `next-native-history`: `prefixHash` covers the first eight messages plus `tools` and `toolHistory`; `prefixMessagesHash`, `toolsHash`, `toolHistoryHash` and `payloadHash` make it possible to compare cached prefixes across requests without logging any message text.
- Added a development-only A/B switch for the next-prediction cache. Writing `{"mode":"full"}` to `next-cache-experiment.json` in the plugin state directory makes the next request skip trimming and tool-schema compaction and send the raw native projection; deleting the file restores the default trimmed arm. Missing or malformed files always use the default arm.
- The default behavior is unchanged: 600k-character trim budget and compacted tool parameters remain the shipped path. The full arm is only for measuring whether the prediction prefix can reuse the main model's hot cache.

<a name="简体中文"></a>
## 简体中文

- `next-native-history` 新增只记录哈希的前缀诊断：`prefixHash` 覆盖前 8 条消息加 `tools` 与 `toolHistory`；另有 `prefixMessagesHash`、`toolsHash`、`toolHistoryHash` 与 `payloadHash`，以后对比缓存前缀不需要读取或记录消息正文。
- 新增仅用于开发的下一句缓存 A/B 开关。在插件状态目录写入 `next-cache-experiment.json`，内容为 `{"mode":"full"}`，下一次预测会跳过裁剪与工具参数压缩，发送原始原生投影；删除该文件即回到默认裁剪臂。文件缺失或损坏都按默认臂处理。
- 默认行为不变：600k 字符裁剪预算与工具参数压缩仍是正式路径；完整臂只用于测量预测前缀能否复用主模型的热缓存。
