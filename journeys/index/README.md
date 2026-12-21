# index: user journeys

One file per journey (`UJ-INDEX-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = every bug of elitea-ng/elitea-platform that names the journey, open first, with its status (open · closed · closed, but reproduced = the journey failed again after the close) ([all](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-INDEX-001](UJ-INDEX-001-create-index.md) | Create an index and see it complete | 1 | WORKS | Corresponds to Old app | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-001-create-index.js) | [evidence](../../evidence/index/UJ-INDEX-001.md) | [history](../../history/index/UJ-INDEX-001.md) | — |
| [UJ-INDEX-002](UJ-INDEX-002-stop-run.md) | Watch progress and stop a run | 1 | WORKS | Corresponds to Old app | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-002-stop-run.js) | [evidence](../../evidence/index/UJ-INDEX-002.md) | [history](../../history/index/UJ-INDEX-002.md) | — |
| [UJ-INDEX-003](UJ-INDEX-003-search-index.md) | Search an index | 1 | WORKS | Corresponds to Old app | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-003-search-index.js) | [evidence](../../evidence/index/UJ-INDEX-003.md) | [history](../../history/index/UJ-INDEX-003.md) | — |
| [UJ-INDEX-004](UJ-INDEX-004-safe-reindex.md) | Reindex safely | 1 | NOT OBSERVED | Corresponds to Old app | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-004-safe-reindex.js) | [evidence](../../evidence/index/UJ-INDEX-004.md) | [history](../../history/index/UJ-INDEX-004.md) | [#3562](https://github.com/elitea-ng/elitea-platform/issues/3562 "[BUG] Indexes: after a failed reindex the Run tab is disabled and the index cannot be searched") (P1) closed |
| [UJ-INDEX-005](UJ-INDEX-005-save-reindex.md) | Save vs Save & Reindex | 1 | WORKS. Minor deviations from TMS | Corresponds to Old app | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-005-save-reindex.js) | [evidence](../../evidence/index/UJ-INDEX-005.md) | [history](../../history/index/UJ-INDEX-005.md) | [#3689](https://github.com/elitea-ng/elitea-platform/issues/3689 "[BUG] Indexes: Save & Reindex starts the reindex without the confirmation dialog") (P2) closed |
| [UJ-INDEX-006](UJ-INDEX-006-summary-history.md) | Read the indexing summary and history | 1 | WORKS | KNOWN | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-006-summary-history.js) | [evidence](../../evidence/index/UJ-INDEX-006.md) | [history](../../history/index/UJ-INDEX-006.md) | [#4238](https://github.com/elitea-ng/elitea-platform/issues/4238 "[BUG] Indexes: the indexing summary does not name the files that were skipped, not indexed or failed") (P2) open<br>[#4239](https://github.com/elitea-ng/elitea-platform/issues/4239 "[BUG] Indexes: a new index writes two History entries, an empty 'Created' row and a 'Reindexed' row for the first run") (P3) open |
| [UJ-INDEX-007](UJ-INDEX-007-chunking-config.md) | Chunk size follows the per-type config | 1 | WORKS | Corresponds to Old app | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-007-chunking-config.js) | [evidence](../../evidence/index/UJ-INDEX-007.md) | [history](../../history/index/UJ-INDEX-007.md) | [#3796](https://github.com/elitea-ng/elitea-platform/issues/3796 "[BUG] Indexes: .docx and .xlsx files are skipped as 'Unsupported format'") closed |
| [UJ-INDEX-008](UJ-INDEX-008-scheduled-run.md) | A schedule really runs, unattended, and the result is searchable | 1 | WORKS | KNOWN | 2026-12-21 13:10 UTC · Sshchornyi · rerun | [spec](../../specs/index/journeys/UJ-INDEX-008-scheduled-run.js) | [evidence](../../evidence/index/UJ-INDEX-008.md) | [history](../../history/index/UJ-INDEX-008.md) | [#3940](https://github.com/elitea-ng/elitea-platform/issues/3940 "[BUG] Toolkits: a schedule that is on never runs at its time, so the new file is not indexed") (P1) open |

## Why these journeys (round 2026-12-09, Sshchornyi)

Written by `document-user-journeys` from sources + one old-app walk (dev.elitea.ai project 508). New-app: orientation only, **not verified yet** (demo.elitea.ai project 17). 2026-12-09. Plan and rationale: `JOURNEYS-PLAN.md`.

Business value of Indexes: *turn external content (repos, wikis, issues, files, designs, tests) into searchable knowledge that agents, pipelines and chat can use, and keep it fresh.*

| # | Journey (end-user goal) | Old status | Key old TMS | New app entry (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Create an index and see it complete** | WORKS | 3712, 3716, 3718 | `/app/toolkits/all/:id` → Indexes tab → Add index. ⚠ `index_data` listed in `unavailable_tools` for toolkits 1, 4, 5 |
| J2 | **Watch progress, stop a run** | WORKS | 3714, 3715, 3716 | Run controls; e2e `index.streaming.spec` |
| J3 | **Search an index** | WORKS | 3718, 5362 | Index → Search (chat pane on the index page) |
| J4 | **Reindex safely** (active index stays usable) | PARTLY OBSERVED | 3074–3077, 3091, 3092, 3094 | Reindex button; e2e re-index spec |
| J5 | **Save vs Save & Reindex** | DIFFERS (confirm dialog) | 2833, 2880–2883 | Configuration tab; `indexes.save-reindex.spec` |
| J6 | **Read the indexing summary and history** | WORKS | 3717, 3983–3985 | History tab; `indexes.indexing-summaries.spec` |
| J7 | **Chunk size follows the per-type config** (docx / md / xlsx) | WORKS | 5361, 5362, 5368, 5369 | New Index form → Chunking Config; Search |
| J8 | **A schedule really runs, unattended, and the result is searchable** | WORKS | 2884, 3396 | Index → Schedule (switch + gear modal) |

Selection rationale: see `JOURNEYS-PLAN.md`. Left out: per-source guides (J1 control), DOCX image descriptions, toolkit "Copy" icons, delete index (end step of J1/J4).

## Facts that apply to every journey

- **Index Name limit = 32 characters.** Typed 7/8/32/33/40 chars: kept 7, 8, 32, 32, 32 — in **both** apps (`old/len.yml`, new `notes/new-name40.png`). ⚠ old docs (`indexing-tools.mdx` lines 44, 161, 206, 251) say `max_length=7`: docs error. No limit rule found in code; backend schedule column is 256.
- Old New-Index form fields: Index Name*, Clean Index, Progress Step (0–100, default 10), Chunking Config (JSON, `max_tokens` 512 for text types), Folder, Include/Skip Extensions. Index button disabled until a name is typed.
- Old UI traps: "What's New" modal and bottom-right toasts hide controls. Dismiss them (`Got it`; toast ✕), or click via `eval`. Leaving an editor raises a `beforeunload` dialog (`./opw dialog-accept`).
- Prerequisites in project 508 are met (PgVector `elitea-pgvector`, embedding `text-embedding-3-small`). Project 17 (new app) toolkits have no `pgvector_configuration` in settings: check before J1.
