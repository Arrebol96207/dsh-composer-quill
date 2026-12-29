[English](#user-content-english) · [简体中文](#user-content-简体中文)

<a name="english"></a>
## English

- Stopped rejecting genuine short replies that answer the assistant's question or pick an option it just offered. A declarative reply such as “让判题区叠在下面” or “审批类调用进每日限额” now survives when the assistant asked the user to choose; question-shaped echoes, closing-offer echoes and assistant-voice offers are still dropped.
- Short fragments that also occur earlier in a long assistant reply are no longer treated as echoes by themselves. The echo filter now compares against the assistant's closing segment, and only drops a full-message match when it is a long verbatim block (24+ normalized characters).
- Hardened assistant-voice detection at full-width parenthesis/colon boundaries and for variants such as “需要的话我可以帮你…”, “我来帮你…”, “有问题随时说”.
- Added real next-prediction timing: `result.elapsedMs` (request entry to answer) and `usage-call.ms` (model call time), plus `npm run probe:next-usage` to report p50/p90 latency, candidate counts, token totals and cache-read share from the local diagnostic log.
- Fixed evaluation probe accounting: grading failures no longer inflate display/trigger rates, `avgDistinctPerCase` now averages one count per row, and `rank-weight.mjs` requires an explicit `--corpus=` path.

<a name="简体中文"></a>
## 简体中文

- 不再误杀用户在回答助手选择题时发出的短回复。助手明确让用户选择时，“让判题区叠在下面”“审批类调用进每日限额”这类陈述句现在会保留；把助手问句原样问回去、复述助手结尾提议、助手口吻的提议仍会被过滤。
- 短片段即使也出现在助手长回复的前文，不再单凭这一点判成回声。回声过滤改为与助手结尾段比较；整条助手消息的完全匹配只有在达到 24 个归一化字符以上时才直接丢弃。
- 加固助手口吻识别：支持全角括号/冒号边界，并覆盖“需要的话我可以帮你……”“我来帮你……”“有问题随时说”等变体。
- 增加真实 next 预测耗时字段：`result.elapsedMs`（请求进入到产出）与 `usage-call.ms`（模型调用耗时），并新增 `npm run probe:next-usage`，从本地诊断日志输出 p50/p90 延迟、候选数、token 与缓存命中占比。
- 修正评估探针口径：评分失败不再抬高展示率/触发率，`avgDistinctPerCase` 按每行一次计数求平均，`rank-weight.mjs` 必须显式传 `--corpus=`。
