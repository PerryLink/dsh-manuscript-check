# dsh-manuscript-check

**面向 DeepSeek Harness 的投稿前稿件与材料包检查插件：核查章节与声明定位、CONSORT / STROBE / PRISMA 起步条目覆盖率与投稿目录完整性。**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

[English](README-en.md)

![dsh-manuscript-check 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,144**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-manuscript-check)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-manuscript-check` 在论文投稿前提供确定性的结构与材料包自查。它自动识别标准章节与伦理/基金/利益冲突/数据可用性声明并记录字符区间，对照 **CONSORT**、**STROBE** 与 **PRISMA** 起步清单（14–18 项）统计覆盖率，扫描投稿目录中的投稿信、编号图件（检测跳号）、表格与补充材料，并按需写入 REP v1 证据记录。

## 快速上手

在 DeepSeek Harness 配置中安装核心协议与本插件：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

安装后在对话中直接试一句：`用 manuscript_check 按 auto 规范检查 ./manuscript.md，再用 submission_pack 扫描 ./submission/ 投稿目录`。需要一次性核对多套规范时可调用 `reporting_check`。

## 核心能力

- **稿件结构与单规范检查（`manuscript_check`）**：检测标题、摘要、引言、方法、结果、讨论、结论及常见投稿声明，并按 `manuscript`（14 项，目标 80%）、`consort`（18 项，目标 75%）、`strobe`（16 项，目标 75%）、`prisma`（17 项，目标 75%）或 `auto` 自动判定执行核查。
- **多规范缺项平铺清单（`reporting_check`）**：同时评估多套报告规范，输出可直接粘贴到投稿核对表的扁平缺项清单与修改建议。
- **投稿目录扫描（`submission_pack`）**：清点稿件、投稿信、编号图件（自动发现如 Figure 1 跳到 Figure 3 的缺号）、表格、补充材料与声明文件，导出 JSON 与 Markdown 报告。

## 工作原理

![dsh-manuscript-check 稿件核查与材料包扫描流程图](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` 在读取前先执行 `workspaceRoot` 路径 containment 与字节上限检查，随后切分章节并匹配规范条目。
2. 已命中条目附带精确字符位置，缺失条目附带补充建议，并可选写入 REP v1 证据库。
3. `submission_pack` 只读扫描目标目录文件名，绝不移动或重命名文件，并在 `<root>` 下写出 JSON 与 Markdown 报告。

## 命令、工具与界面

| 工具名 | 用途 |
| --- | --- |
| `manuscript_check` | 检查稿件章节、投稿声明及单套规范（`manuscript`、`consort`、`strobe`、`prisma` 或 `auto`） |
| `reporting_check` | 同时评估多套报告规范并输出扁平缺项清单 |
| `submission_pack` | 扫描投稿目录中的正文、投稿信、编号图件、表格、补充材料与声明 |

## 配置

各规范覆盖率目标、字符上限、持久化开关与错误码详情，请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **稿件只读与读前字节上限**：绝不修改、转换或重命名投稿文件；使用 `realpath` 限制访问范围，读入内存前即拦截超大文件。
- **关键词自查而非合规裁定**：14–18 项起步清单仅检测陈述是否存在，不判定方法学充分性，也不替代官方完整版 CONSORT/STROBE/PRISMA 或期刊专属排版规则。
- **仅限纯文本格式**：直接支持 `.md`、`.txt` 与 `.tex`；PDF 请先用 `dsh-doc-anchor` 提取文本，DOCX 请先转换。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · 系统：Windows / macOS / Linux · 许可证：Apache-2.0
<!-- automd:compat -->

## 扩展与进阶

- **合成稿件基准测试**：运行 `pnpm run bench:manuscripts` 可在本地离线复现 `dsh-research-bench` 合成稿件集的准确率与召回率指标。

## FAQ

**覆盖率低于 75% 或 80% 会直接报错中断吗？**
不会。工具仅标注为“below target”，方便你核对哪些缺项确实适用于当前研究设计。

**`submission_pack` 会自动重命名或整理我的图片文件吗？**
不会。该工具严格只读，仅报告缺失材料与图件编号缺口。

## 生态与互操作

`dsh-manuscript-check` 已内置于 `dsh-research-pack` 合集包，与 `dsh-research-core`、`dsh-doc-anchor`、`dsh-cite-verify`、`dsh-claim-verify` 及 `dsh-academic-workbench` 原生协作。完整 99 个插件目录请参阅 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm build
```

基于 [Apache-2.0 许可证](LICENSE) 开源。社区插件，与 DeepSeek 官方无关。

<!-- automd:footer -->
