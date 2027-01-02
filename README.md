# dsh-manuscript-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Pre-submission manuscript and submission-pack checklist for DeepSeek Harness: sections, declarations, starter CONSORT/STROBE/PRISMA coverage, and directory scans.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)]()

![dsh-manuscript-check real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,144**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-manuscript-check)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Run `manuscript_check` on `./manuscript.md` with guideline `"auto"`, then run `submission_pack` on `./submission/`.

## Overview

`dsh-manuscript-check` runs a deterministic pre-submission checklist on draft manuscripts and submission folders. It locates standard IMRaD sections and declarations with exact character ranges, checks starter **CONSORT**, **STROBE**, and **PRISMA** item coverage (14–18 items), scans submission directories for cover letters, numbered figures (flagging numbering gaps), tables, and supplements, and records optional REP v1 evidence.

## Quick Start

Install `dsh-research-core` and `dsh-manuscript-check` into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

Try a first prompt in chat: `Run manuscript_check on ./manuscript.md with guideline "auto", then run submission_pack on ./submission/`. Use `reporting_check` when screening multiple guidelines at once.

## Core Capabilities

- **Manuscript & Single-Guideline Check (`manuscript_check`)**: Detects standard sections (title, abstract, introduction, methods, results, discussion, conclusion) and declarations (ethics, consent, funding, conflicts, data availability, contributions, registration), then evaluates `manuscript` (14 items, 80% target), `consort` (18 items, 75%), `strobe` (16 items, 75%), `prisma` (17 items, 75%), or `auto`.
- **Multi-Guideline Flat Missing List (`reporting_check`)**: Screens several reporting guidelines simultaneously and returns a flat missing-item list with actionable advice ready to paste into a submission checklist.
- **Submission-Directory Audit (`submission_pack`)**: Scans a submission folder for manuscript, cover letter, numbered figures (catching gaps such as Figure 1 → Figure 3), tables, supplements, and declarations, exporting JSON and Markdown pack reports.

## How It Works

![dsh-manuscript-check analysis and pack scan flow](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` validates path containment inside `workspaceRoot` and enforces a pre-read byte cap before splitting sections and matching guideline patterns.
2. Matched items record exact character offsets; missing items carry concrete remediation advice and optional REP v1 evidence persistence.
3. `submission_pack` inspects filenames in the target directory without moving or renaming any file, writing JSON and Markdown reports under `<root>`.

## Commands, Tools & UI

| Tool | Purpose |
| --- | --- |
| `manuscript_check` | Checks manuscript sections, declarations, and one guideline (`manuscript`, `consort`, `strobe`, `prisma`, or `auto`) |
| `reporting_check` | Evaluates multiple reporting guidelines at once and outputs a flat missing-item checklist |
| `submission_pack` | Scans a submission directory for manuscript, cover letter, numbered figures, tables, supplements, and declarations |

## Configuration

Coverage targets, character caps, persistence options, and error codes are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only on manuscripts & pre-read byte cap**: Never modifies, converts, or renames submission files; enforces `realpath` containment and rejects oversized files before loading into memory.
- **Keyword presence, not compliance verdict**: Starter checklists (14–18 items) detect keyword presence rather than methodological adequacy and do not replace certified CONSORT/STROBE/PRISMA checklists or journal-specific style rules.
- **Plain text formats only**: Accepts `.md`, `.txt`, and `.tex`; extract PDF text with `dsh-doc-anchor` or convert DOCX first.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- /automd:compat -->

## Extensions & Advanced Usage

- **Synthetic benchmark**: Run `pnpm run bench:manuscripts` against the companion `dsh-research-bench` manuscripts dataset to reproduce precision/recall metrics locally without network access.

## FAQ

**Is coverage below 75% or 80% treated as an error?**
No. It is flagged as "below target" so you can review which missing items actually apply to your study design.

**Does `submission_pack` rename or reorganize my figure files?**
No. It is strictly read-only and only reports missing files or figure-numbering gaps.

## Ecosystem & Interoperability

`dsh-manuscript-check` is bundled in `dsh-research-pack` and integrates with `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-verify`, and `dsh-academic-workbench`. See all 99 plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
<!-- /automd:footer -->
