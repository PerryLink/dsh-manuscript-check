# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.21] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.20] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.19] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.18] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.17] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.1.16] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.15] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.14] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.13] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

## [0.1.12] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `reporting_check` output. The repository ships no samples/quickstart. The tool input is the synthetic CONSORT-style manuscript that lives inline in the repo's own test test/analyze-pack.spec.ts (extracted verbatim; the first manuscript_check call runs with persist:false so the second call can register its page-once evidence). The output is the tool's genuine render() text. `capture.json` (new) and `screenshots.json` (new) record the capture as `real: true` with `input_constructed: true` together with the session fixture, generation command, selectors, assertions and sha256. README version lines synced to 0.1.12; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.1.11] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.10] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.9] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.8] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.6] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.5] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.4] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.3] - 2026-11-18

### Added

- Deterministic 10-manuscript synthetic benchmark adapter: `bench/run-manuscripts.mjs`
  and the `bench:manuscripts` script. It reads `../dsh-research-bench/data/manuscripts`,
  scores the 14 `manuscript` items against generator-frozen labels, and writes
  `bench/results-manuscripts.json` / `bench/results-manuscripts.md` (no timestamps;
  re-running is byte-identical).
- README / README-zh evaluation sections now report the measured 140-label
  metrics (presence micro P/R/F1, missing-alert P/R/F1, per-document accuracy,
  core-section exact match) and the measured keyword misses.

### Notes

- The benchmark data live in `dsh-research-bench` and are not vendored. Labels
  are fixed by the generator, never derived from plugin output.

## [0.1.2] - 2026-11-08

### Fixed

- pack scan cap + manuscript benchmark.

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- A manuscript file is rejected from its byte size before `readFile`, so the
  character cap no longer permits reading a multi-gigabyte file into memory.
- `check` rejects a non-string `text` as `INVALID_INPUT` instead of failing
  inside the analyzer.
- The "plain-text headings" claim now has a regression test; the README
  previously described this branch without exercising it.
- Section detection no longer gives up on plain headings when a markdown
  heading exists: a markdown title plus plain ABSTRACT/METHODS/RESULTS
  headings is now split correctly.

### Changed

- Test count is now 20; README/CHANGELOG list the new failure branches.

First release: the pre-submission checklist.

### Added

- `manuscript_check`: section detection, declaration statements (ethics,
  consent, funding, conflicts, data availability, contributions, registration)
  and one guideline (`manuscript`, `consort`, `strobe`, `prisma`, `auto`), with
  locators for present items and advice for missing ones.
- `reporting_check`: several guidelines at once plus a flat missing-item list.
- `submission_pack`: submission-directory scan (manuscript, cover letter,
  numbered figures with gap detection, tables, supplements, declarations) and
  JSON + Markdown exports.
- REP v1 integration: checked text becomes immutable evidence with one check per
  guideline item, plus a valid record.
- 18 tests covering sections, coverage, detection, pack scanning, path safety,
  oversize/binary rejection and the tool surface.

### Notes

- Presence is keyword-based; this is a checklist, not a compliance verdict.
- Starter checklists only (14–18 items); certified guideline checklists and
  journal-specific rules are out of scope.
