# `dsh-manuscript-check` Configuration & Tool Reference

## Plugin Configuration

| Key | Default | Meaning |
| --- | --- | --- |
| `enabled` | `true` | Set to `false` to disable tool registration |
| `root` | `.manuscript-check` | Local root for evidence store, records, and pack exports |
| `workspaceRoot` | `process.cwd()` | Security boundary; manuscript and submission paths must resolve inside it |
| `maxChars` | `2000000` | Hard character cap (byte-capped pre-read; exceeding fails, never truncates) |
| `persist` | `true` | Store checked manuscript text as REP v1 evidence and record |

## Coverage Targets

| Guideline | Items | Target |
| --- | --- | --- |
| `manuscript` (structure + declarations) | 14 | 80% |
| `consort` (starter) | 18 | 75% |
| `strobe` (starter) | 16 | 75% |
| `prisma` (starter) | 17 | 75% |

## Tool Parameters

### `manuscript_check`
`{ text? | path?, guideline?, persist? }` -> `{ ok, analysis, evidenceId?, recordPath? }`
- `guideline`: `manuscript` (default), `consort`, `strobe`, `prisma`, or `auto`.

### `reporting_check`
`{ text? | path?, guidelines?: string[] }` -> `{ ok, analysis, missing[], evidenceId? }`

### `submission_pack`
`{ path?, recursive? }` -> `{ ok, pack, exports: { json, markdown } }`
Scans a submission directory for manuscript, cover letter, numbered figures (flagging numbering gaps), tables, supplements, and declarations.

## Error Codes

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `NOT_A_DIRECTORY` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`
