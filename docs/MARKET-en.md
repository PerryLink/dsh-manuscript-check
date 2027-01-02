# Pre-Submission Manuscript Check (dsh-manuscript-check)

`dsh-manuscript-check` runs a deterministic pre-submission checklist on draft manuscripts and submission folders inside DeepSeek Harness: locates IMRaD sections and declarations with character offsets, checks starter **CONSORT**, **STROBE**, and **PRISMA** coverage (14–18 items), and audits submission directories for cover letters, numbered figures, tables, and supplements.

## Highlights

- **Manuscript & Single-Guideline Check (`manuscript_check`)**: Detects standard sections and declarations across `manuscript` (14 items, 80% target), `consort` (18, 75%), `strobe` (16, 75%), `prisma` (17, 75%), or `auto`, with exact character locators and optional REP v1 evidence.
- **Multi-Guideline Missing-Item List (`reporting_check`)**: Screens multiple guidelines at once into a flat checklist with actionable advice.
- **Submission-Directory Audit (`submission_pack`)**: Read-only scan catching missing files and figure-numbering gaps (e.g., Figure 1 → Figure 3), exporting JSON and Markdown reports.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

## Boundaries & Privacy

- Offline and strictly read-only with pre-read byte caps and `realpath` containment inside `workspaceRoot`; never renames or moves files.
- Keyword-presence starter checklists only (not a compliance verdict); accepts `.md`, `.txt`, and `.tex` (extract PDFs first with `dsh-doc-anchor`).
