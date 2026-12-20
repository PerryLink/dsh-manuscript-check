<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png" width="100%" alt="dsh-manuscript-check 真实工具结果卡片：DeepSeek Harness Web UI 中 reporting_check 工具调用展开后的输入参数与工具真实返回的输出">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：Web UI 对 <code>reporting_check</code> 工具结果的真实渲染——输入为仓内 `test/analyze-pack.spec.ts` 内联的合成 CONSORT 风格稿件，输出是四套报告清单的真实覆盖结果（manuscript 14/14、CONSORT 18/18、STROBE 10/16、PRISMA 6/17）与 17 条缺失项。会话由真实工具输出构造成 fixture 再交给宿主读取并渲染，非示意图。</sub>

# dsh-manuscript-check

当前版本 `0.1.15`。

**投稿前的检查清单 —— 不是合规结论。**

*识别章节与声明并给出字符区间；起步版 CONSORT / STROBE / PRISMA 条目覆盖（14–18 项）；扫描投稿目录并输出 JSON + Markdown 报告。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## 它做什么

- **`manuscript_check`** —— 识别标题/摘要/引言/方法/结果/讨论/结论，以及常见声明（伦理、知情同意、资助、利益冲突、数据可用性、贡献、注册），并检查一套指南（默认 `manuscript`，也可为 `consort`、`strobe`、`prisma`，或由措辞自动判断的 `auto`）。缺失项附带建议；已存在的项会给出命中的字符区间。
- **`reporting_check`** —— 一次检查多套指南，输出一份扁平化缺失项列表，可直接粘贴到投稿检查清单。
- **`submission_pack`** —— 扫描投稿目录中的稿件、cover letter、编号图（能发现编号断档）、表格、补充材料与声明；写出 JSON + Markdown 材料包报告。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-light.svg" width="100%" alt="dsh-manuscript-check 结构图：文本被拆成章节与声明，按 14–18 条的指南清单匹配，输出带建议的缺失项与带字符区间的已存在项，并产出投稿包扫描或 REP 证据；结论留给审阅人">
</picture>

*结构：分析 → 检查 → 记录；`missing[]` 与 `analysis` 是两条输出，投稿包扫描把 JSON + Markdown 写进 `root`，关键词命中只代表“存在”而不代表“充分”。图内只有真实的函数名、工具名与字段名，五语共用同一张结构图。*

## 它不做什么

- **不做合规判定。** 是否存在由关键词模式判断。换个说法写的声明可能被漏掉，而关键词出现也不等于内容充分。README、工具描述和每一份报告都会说明这一点。
- **不解析 PDF/DOCX。** 请先转换为 `.md`/`.txt`/`.tex`，或用 `dsh-doc-anchor` 抽取 PDF 文本。
- **不完整复刻指南。** 这些是起步清单（14–18 项），不是经认证的 CONSORT/STROBE/PRISMA 清单。
- **不上传、不转换、不改名。** 材料包扫描只报告，绝不移动文件。
- **不包含期刊特定规则**（字数限制、参考文献格式）：这些属于期刊 profile，不属于本插件。

## 覆盖目标

| 指南 | 条目数 | 目标 |
|---|---:|---:|
| `manuscript`（结构 + 声明） | 14 | 80% |
| `consort`（起步版） | 18 | 75% |
| `strobe`（起步版） | 16 | 75% |
| `prisma`（起步版） | 17 | 75% |

覆盖率低于目标时会标为“below target”；这不是错误。

## 工具

### `manuscript_check`

`{ text? | path?, guideline?, persist? }` → `{ ok, analysis, evidenceId?, recordPath? }`。
`analysis = { sections, missingCoreSections, wordCount, results[], notes }`。

### `reporting_check`

`{ text? | path?, guidelines?: string[] }` → `{ ok, analysis, missing[], evidenceId? }`。

### `submission_pack`

`{ path?, recursive? }` → `{ ok, pack, exports: {json, markdown} }`。

### 错误码

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `NOT_A_DIRECTORY` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## 兼容性与安装

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`**（2026-12-18 实测）；peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0`（实测 `24.22.1`），仅 ESM |
| Peer 依赖 | `@perrylink/dsh-research-core ^0.1.0`、`@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| 运行时依赖 | **零** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-manuscript-check
dsh --profile <name> --dump-config | grep dsh-manuscript-check
```

## 配置

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 时不挂载任何内容 |
| `root` | `.manuscript-check` | 存储、记录与导出的根目录 |
| `workspaceRoot` | `process.cwd()` | 稿件路径必须解析到该目录内 |
| `maxChars` | `2000000` | 硬上限（超限即失败；绝不截断） |
| `persist` | `true` | 将被检查的文本存为 REP 证据并写入记录 |

## 安全边界

- 对稿件只读；唯一的写入发生在 `root` 下。
- 用 `realpath` 做路径包含校验（拒绝符号链接逃逸）。
- 字符数上限会显式失败，而不是截断；文件在读取前先按字节上限校验，因此超大文件无法耗尽内存。
- PDF/DOCX 会以明确提示拒绝，而不是不安全地解析。

## 评测

README 的 hero 已换成**真实工具结果截图** `docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png`：工具的真实输出经 `make-session.mjs` 构造成宿主校验通过的 v4 会话 fixture，再由隔离 `DSH_HOME` 中的 DSH dsh-v0.3.0-rc.1 Web UI 渲染并用 Playwright 截图（2026-12-13；本仓无 `samples/quickstart`，输入来源与构造说明逐仓记在 `capture.json` 的 `input_constructed`/`input_note` 与同批 `spec-<repo>.json`；采集管线见 [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)）。程序生成的旧 hero、流程图与演示图保留在 `docs/assets/` 供外链使用，均为示意图。

![dsh-manuscript-check 基准评测：10 篇合成稿件的真实运行 —— 存在性 precision 0.9924、recall 0.9630，条目准确率 0.9571，并如实列出 6 条实测误判中的两条](https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是 `node bench/run-manuscripts.mjs` 在冻结的 `dsh-research-bench` manuscripts 数据集上的真实 stdout（`BENCH_DIR` 指向同级 checkout；不联网、输出确定；2026-11-21 复跑）。末尾两行是 6 条实测误判中的两条 —— 其中四条出现在内容完整的 STROBE 稿件里，如实报告而不是隐藏。*

**22 个测试**：章节切分（markdown + 纯文本 + markdown 标题/纯文本章节混排）、指南覆盖（完整的 CONSORT 风格 fixture ≥90%、缺失项带建议、定位信息）、自动识别、指南目录、材料包扫描（完整材料包、图表编号断档、声明缺失、没有稿件时判定未就绪）、运行时（REP 记录合法性、auto 指南 + 文件读取、路径遍历/二进制/超大文件拒绝（含读取前字节上限）、材料包导出）、tools（schema、扁平缺失列表、失败分支）、包契约。

### 合成稿件基准

一份独立的确定性基准（数据集 `manuscripts` v0.1.0，已冻结）位于同级仓库 `dsh-research-bench` 的 `data/manuscripts`，不随本包发布。10 篇 300–800 词的合成稿件（每篇 525–774 词，共 6,361 词）带有 **140 个条目标签**（14 项 `manuscript` 指南；135 个 present / 5 个 missing）以及文档级 `missingCoreSections` 标签。

覆盖：完整 CONSORT 风格试验、缺伦理/同意、缺数据可用性、缺随机化/注册、缺摘要、缺统计方法、STROBE 风格队列、PRISMA 风格综述、无 markdown `#` 的纯文本标题，以及中英混排标题。

适配器逐篇调用 `analyzeManuscript(text, [guidelineOf('manuscript')], ['manuscript'])`，写出 [`bench/results-manuscripts.json`](bench/results-manuscripts.json) 与 [`bench/results-manuscripts.md`](bench/results-manuscripts.md)（不含时间戳；重跑逐字节一致）。

```sh
pnpm run bench:manuscripts   # 先构建，再读取 ../dsh-research-bench/data/manuscripts（BENCH_DIR 可覆盖）
```

| 指标 | TP | FP | FN | TN | 精确率 | 召回率 | F1 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 条目存在（正类 = `present`，主指标） | 130 | 1 | 5 | 4 | 0.9924 | 0.9630 | 0.9774 |
| 缺失告警（正类 = `missing`） | 4 | 5 | 1 | 130 | 0.4444 | 0.8000 | 0.5714 |

- 条目准确率 **0.9571**（134/140）；逐文档准确率在 0.7143–1.0000 之间。
- 文档级 `missingCoreSections` 完全匹配 **10/10**（1.0000）。
- 7/10 篇文档的 14 项全部正确。

**实测漏检/误报（未修改标签）。** 5 个漏检中有 4 个出现在内容完整的 STROBE 稿件里：`funding`（"supported by"）、`conflicts`（"competing financial interests"）、`data`（"dataset is deposited"）、`contributions`（仅列作者分工，没有 "Author contributions" 或 CRediT 线索）。第 5 个是纯文本标题：标题线索只认 `#` 或 `Title:`，独立一行的标题会被漏掉。唯一的 present 误报是缺摘要稿件的 `abstract`：讨论中的 "In summary" 命中了 `summary`。用户真正会据以行动的是“缺失”告警，因此告警行同样重要：4 个漏检的 present 项加上纯文本标题，会变成 5 个缺失告警误报，所以即使存在项覆盖很高，告警精确率仍只有 0.4444。

**标签空间限制。** 14 项 `manuscript` 指南没有“统计方法”或“随机化”条目。`ms-0004`（缺随机化/注册）与 `ms-0006`（缺统计方法）用于覆盖这两类内容缺口，但只有 `ms-0004` 的注册缺失会被计分；`ms-0006` 按构造是 14 项全 present。不要把本基准当作“这两类缺口已被检出”的证据。

**有效性说明。** 10 篇合成稿件与关键词规则由同一项目编写。这是**回归基线，不是无偏的真实稿件准确率估计**。标签由生成器固定，看到检测结果后没有改过任何标签。

## 已知限制（v0.1）

- 关键词检测：措辞不同 → 误报“缺失”；关键词出现 → 也不代表内容充分。
- 只有英文线索词；中文稿件需要自己的线索词表。
- 不含期刊特定要求（字数、参考文献格式、ORCID、投稿系统元数据）。
- 材料包扫描受深度限制，且依据文件名；内嵌表格无法识别。

## 许可

Apache-2.0。运行时不含第三方代码。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
