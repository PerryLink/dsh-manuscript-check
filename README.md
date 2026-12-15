<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png" width="100%" alt="dsh-manuscript-check real tool-result card: the reporting_check call expanded in the DeepSeek Harness Web UI, showing its input arguments and the tool's genuine output">

<sub>Real screenshot (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): the Web UI rendering of the <code>reporting_check</code> tool result — the input is the synthetic CONSORT-style manuscript inline in the repo's `test/analyze-pack.spec.ts`, and the output is the tool's real four-guideline coverage (manuscript 14/14, CONSORT 18/18, STROBE 10/16, PRISMA 6/17) plus 17 missing items. The session is a fixture built from the real tool output and loaded by the host, not a mockup.</sub>

# dsh-manuscript-check

当前版本 `0.1.13`。

**A pre-submission checklist — not a compliance verdict.**

*Sections and declarations with character locators, starter CONSORT / STROBE / PRISMA item coverage (14–18 items), and a submission-directory scan with JSON + Markdown reports.*

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## What it does

- **`manuscript_check`** — detects title/abstract/introduction/methods/results/discussion/conclusion, the usual declarations (ethics, consent, funding, conflicts, data availability, contributions, registration), and checks one guideline (`manuscript` default, `consort`, `strobe`, `prisma`, or `auto` from the wording). Missing items come with advice; present items carry the character range that matched.
- **`reporting_check`** — several guidelines at once, a flat missing-item list ready to paste into a submission checklist.
- **`submission_pack`** — scans a submission directory for manuscript, cover letter, numbered figures (detects numbering gaps), tables, supplements and declarations; writes a JSON + Markdown pack report.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-light.svg" width="100%" alt="dsh-manuscript-check structure: text is split into sections and declarations, matched against 14–18-item guideline lists, scored into missing items with advice and present items with character locators, and a submission-pack scan or REP evidence is produced; the verdict stays with the reviewer">
</picture>

*Structure: analyze → check → record; `missing[]` and `analysis` are the two outputs, the pack scan writes JSON + Markdown under `root`, and a keyword match is presence, not adequacy. The token labels inside the diagram are the real function, tool and field names, so the same picture serves all five languages.*

## What it does not do

- **No compliance verdict.** Presence is detected by keyword patterns. A statement written in different words can be missed, and a present keyword does not mean the content is adequate. The README and tool descriptions say this; so does every report.
- **No PDF/DOCX parsing.** Convert to `.md`/`.txt`/`.tex`, or extract PDF text with `dsh-doc-anchor`.
- **No full guideline reproduction.** These are starter checklists (14–18 items), not the certified CONSORT/STROBE/PRISMA checklists.
- **No upload, no conversion, no renaming.** The pack scan reports; it never moves a file.
- **No journal-specific rules** (word limits, reference styles): those belong to a journal profile, not this plugin.

## Coverage targets

| Guideline | Items | Target |
|---|---:|---:|
| `manuscript` (structure + declarations) | 14 | 80% |
| `consort` (starter) | 18 | 75% |
| `strobe` (starter) | 16 | 75% |
| `prisma` (starter) | 17 | 75% |

Coverage below the target is flagged as "below target"; it is not an error.

## Tools

### `manuscript_check`

`{ text? | path?, guideline?, persist? }` → `{ ok, analysis, evidenceId?, recordPath? }`.
`analysis = { sections, missingCoreSections, wordCount, results[], notes }`.

### `reporting_check`

`{ text? | path?, guidelines?: string[] }` → `{ ok, analysis, missing[], evidenceId? }`.

### `submission_pack`

`{ path?, recursive? }` → `{ ok, pack, exports: {json, markdown} }`.

### Error codes

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `NOT_A_DIRECTORY` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## Compatibility & install

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.1`** (verified 2026-12-12); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (tested `24.22.1`), ESM only |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Runtime dependencies | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-manuscript-check
dsh --profile <name> --dump-config | grep dsh-manuscript-check
```

## Configuration

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` mounts nothing |
| `root` | `.manuscript-check` | store, records and exports root |
| `workspaceRoot` | `process.cwd()` | manuscript paths must resolve inside it |
| `maxChars` | `2000000` | hard cap (fails; never truncates) |
| `persist` | `true` | store the checked text as REP evidence + record |

## Security boundaries

- Read-only on the manuscript; the only writes are under `root`.
- Path containment with `realpath` (symlink escapes rejected).
- Character cap fails loudly instead of truncating; a file is byte-capped
  before it is read, so an oversized file cannot exhaust memory.
- PDF/DOCX are rejected with a clear message rather than parsed unsafely.

## Evaluation

The README hero is now a **real tool-result-card screenshot**, `docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png`: the tool's genuine output was turned by `make-session.mjs` into a host-validated v4 session fixture, rendered by the DSH dsh-v0.3.0-rc.1 Web UI in an isolated `DSH_HOME`, and captured with Playwright (2026-12-13; this repository ships no `samples/quickstart`, so each capture records where its input comes from under `input_constructed`/`input_note` in `capture.json` and in the batch `spec-<repo>.json`; capture pipeline: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). The generated older hero, flow and demo images stay in `docs/assets/` for external links and remain illustrative mockups.

![dsh-manuscript-check benchmark: a real run over 10 synthetic manuscripts — presence precision 0.9924 and recall 0.9630, item accuracy 0.9571, and two of the six measured item misses reported rather than hidden](https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: the real stdout of `node bench/run-manuscripts.mjs` over the frozen `dsh-research-bench` manuscripts dataset (`BENCH_DIR` points at the sibling checkout; no network, deterministic output; re-run 2026-11-21). The last two lines are two of the six measured item misses — four of them are in the content-complete STROBE manuscript — and they are reported, not hidden.*

**22 tests**: section splitting (markdown + plain + mixed markdown-title/plain-section), guideline coverage (complete CONSORT-style fixture ≥90%, missing items with advice, locators), auto-detection, guideline catalogue, pack scanning (complete pack, figure gap, missing declarations, not-ready without a manuscript), runtime (REP record validity, auto guideline + file reading, traversal/binary/oversize rejection including a pre-read byte cap, pack exports), tools (schemas, flat missing list, failure branch), package contract.

### Synthetic manuscript benchmark

A separate deterministic benchmark (dataset `manuscripts` v0.1.0, frozen) lives in the sibling `dsh-research-bench` repository under `data/manuscripts`; it is not vendored into this package. Ten 300–800-word synthetic manuscripts (525–774 words each; 6,361 total) carry **140 item labels** from the 14-item `manuscript` guideline (135 present / 5 missing), plus a document-level `missingCoreSections` label.

Coverage: complete CONSORT-style trial, missing ethics/consent, missing data availability, missing randomization/registration, missing abstract, missing statistical methods, STROBE-style cohort, PRISMA-style review, a plain-text title without markdown `#`, and a mixed Chinese-English title.

The adapter calls `analyzeManuscript(text, [guidelineOf('manuscript')], ['manuscript'])` once per manuscript and writes [`bench/results-manuscripts.json`](bench/results-manuscripts.json) and [`bench/results-manuscripts.md`](bench/results-manuscripts.md) (no timestamps; re-running is byte-identical).

```sh
pnpm run bench:manuscripts   # builds, then reads ../dsh-research-bench/data/manuscripts (BENCH_DIR overrides)
```

| Metric | TP | FP | FN | TN | Precision | Recall | F1 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Item presence (positive = `present`, headline) | 130 | 1 | 5 | 4 | 0.9924 | 0.9630 | 0.9774 |
| Missing-item alert (positive = `missing`) | 4 | 5 | 1 | 130 | 0.4444 | 0.8000 | 0.5714 |

- Item accuracy **0.9571** (134/140); per-document accuracy ranges from 0.7143 to 1.0000.
- Document-level `missingCoreSections` exact match **10/10** (1.0000).
- All 14 items are exact on 7/10 documents.

**Measured misses (labels were not changed).** Four of the five presence misses are in the content-complete STROBE manuscript: `funding` ("supported by"), `conflicts` ("competing financial interests"), `data` ("dataset is deposited"), and `contributions` (a roles line with no "Author contributions" or CRediT cue). The fifth is the plain-text title: the title cue requires `#` or `Title:`, so a standalone plain title line is missed. The single false present is `abstract` in the missing-abstract manuscript, where "In summary" in the discussion matches `summary`. Because missing alerts are what a user acts on, the alert row matters: four missed present items plus the plain title become five false alarms, so alert precision is 0.4444 even though presence coverage is high.

**Label-space limit.** The 14-item `manuscript` guideline has no statistical-methods or randomization item. `ms-0004` (no randomization/registration) and `ms-0006` (no statistical methods) exercise those content gaps, but only `ms-0004`'s missing registration is scored; `ms-0006` is all-14-present by construction. Do not cite this benchmark as evidence that those two gaps are detected.

**Validity caveat.** The ten synthetic manuscripts and the keyword rules were authored by the same project. This is a **regression baseline, not an unbiased estimate** of real-manuscript accuracy. Labels are fixed by the generator; none was changed after seeing the detector.

## Known limitations (v0.1)

- Keyword detection: different wording → false "missing"; keyword present → not an adequacy check.
- English cues only; Chinese manuscripts need their own cue lists.
- No journal-specific requirements (word count, reference style, ORCID, submission-system metadata).
- Pack scan is depth-limited and filename-based; embedded tables are not detected.

## License

Apache-2.0. No third-party runtime code.

## Family & thanks

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
