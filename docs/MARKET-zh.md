# 投稿前稿件检查（dsh-manuscript-check）

`dsh-manuscript-check` 面向科研论文投稿前自查提供确定性稿件与材料包核验：以精确字符锚点识别 IMRaD 标准章节与伦理/基金/利益冲突/数据声明，核查 **CONSORT**、**STROBE**、**PRISMA** 起步条目覆盖率（14–18 项），并只读扫描投稿目录检查投稿信、图表编号跳号、表格与补充材料。

## 核心亮点

- **稿件与单规范核验（`manuscript_check`）**：定位 7 大标准章节与 7 类常见声明，支持 `manuscript`（14 项/80%）、`consort`（18 项/75%）、`strobe`（16 项/75%）、`prisma`（17 项/75%）与 `auto`，附字符偏移与可选 REP v1 留痕。
- **多规范扁平缺项清单（`reporting_check`）**：同时筛查多套报告规范，生成可直接粘贴到投稿清单的扁平缺项与修改建议。
- **投稿材料包扫描（`submission_pack`）**：只读扫描目录中的正文、投稿信、编号图片（捕捉如 Figure 1 → Figure 3 跳号）、表格、补充材料与声明，输出 JSON 与 Markdown 报告。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

## 适用边界与隐私说明

- 纯本地只读、读前校验字节上限与 `workspaceRoot` 内的 `realpath`，绝不修改或重命名任何投稿文件。
- 起步清单仅基于关键词检测，不构成方法学充分性或期刊合规裁定；支持 `.md`/`.txt`/`.tex`，PDF 建议先由 `dsh-doc-anchor` 提取。
