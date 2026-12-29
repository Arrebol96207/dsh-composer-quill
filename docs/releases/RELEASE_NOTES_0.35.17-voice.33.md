[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- The next-cache experiment file now accepts an optional `"reasoning"` field (`off`, `low`, `high`, `max`). When `"mode":"full"` is active, that effort is used for the experimental prediction so it can match the main conversation's reasoning setting; it is ignored in the default trimmed arm.
- This exists to test whether the provider keeps prompts with different reasoning effort in different cache namespaces. Default product behavior is unchanged.

<a name="简体中文"></a>
## 简体中文

- 下一句缓存实验文件新增可选的 `"reasoning"` 字段（`off`、`low`、`high`、`max`）。仅在 `"mode":"full"` 时，用该档位运行这次实验预测，使它能与主会话的思考强度对齐；默认裁剪臂忽略该字段。
- 该开关用于验证供应商是否按思考强度区分缓存命名空间。默认产品行为不变。
