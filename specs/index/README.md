# index: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-09 (Sshchornyi) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/index/`](../../journeys/index/) |
| `controls/ctrl-*.js` | control runs that isolate a defect (not journeys) |
| `harness/lib/` | spec helpers (`_helpers.js` core, `_ng.js` NG UI), prepended to every spec by `run.sh` |
| `harness/envcheck.sh`, `harness/api.sh`, `harness/pw` | env/login probe · `/api/v2` fetch inside the logged-in page · playwright-cli on the session |
| `run.sh` | the runner: `check`, `<ID>…`, `ctrl-<x>`, `list` |
| `round.env` | target env: `BASE`, `PW_SESSION`; no project: run with your own private project, `RUN_PID=<id>` |

## Re-run a journey

1. Have playwright-cli: `npx @playwright/cli --version` (0.1.25 or later).
2. Open the browser session and log in **yourself** (the specs never type credentials):
   `npx @playwright/cli -s=demo open https://demo.elitea.ai --persistent --headed --browser=chrome`
3. From this folder:
   ```bash
   harness/envcheck.sh      # env up, session logged in, project reachable
   ./run.sh check           # syntax gate
   ./run.sh UJ-INDEX-001   # → evidence/UJ-INDEX-001-<VERDICT>.webm, UJ-INDEX-001-<step>.png, UJ-INDEX-001.json
   ```
   Give your own private project every time (there is no default): `RUN_PID=<id> ./run.sh <ID>`.
   Another env: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh <ID>`.

Each spec creates its own run-stamped fixtures in step 0. Verdicts: PASS · KNOWN (only checks tagged with a known
defect failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN · DRIFT (a locator/navigation broke before any check of
its step ran: heal with the `heal-journey-spec` skill) · UNAPPROVED (the spec's checks differ from `.baseline/`: run
refused until the area owner approves). A fixed defect prints `known Dn: not reproduced`.

## Publish a re-run

A re-run (regression check, or retest after a fix) can be published by anyone, not only the round's QA. From the
`elitea-ng` skills folder (`.claude/skills/elitea-ng/`), with `QA_ID` in `~/.config/elitea-ng/env`:

```bash
python3 _shared/scripts/publish.py --rerun <this folder> [--reason regression|retest] [--note "…"] --dry-run
python3 _shared/scripts/publish.py --rerun <this folder> [--reason retest]       # after looking at the screenshots
```

It publishes only the journeys whose `evidence/<ID>.json` has a new run stamp (ENV/LOGIN runs are skipped), through a
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/index/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

**Lessons of the re-run** (pod or laptop, the same way): before publishing, put this session's friction in
`LESSONS.md` here, the 7-column table of a round report's §Skill feedback
(`| # | Skill / step | What happened | Cost | Type | Change → file | Status |`, rows `F1`, `F2`…; nothing → no file).
It becomes the re-run report's §Skill feedback (the single `none` row without it); the `consolidate-lessons` skill
takes it into the skills' shared memory from there. `LESSONS.md` is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-INDEX-001](../../journeys/index/UJ-INDEX-001-create-index.md) | Create an index and see it complete | 1 | [`UJ-INDEX-001-create-index.js`](journeys/UJ-INDEX-001-create-index.js) | `./run.sh UJ-INDEX-001` | [evidence](../../evidence/index/UJ-INDEX-001.md) |
| [UJ-INDEX-002](../../journeys/index/UJ-INDEX-002-stop-run.md) | Watch progress and stop a run | 1 | [`UJ-INDEX-002-stop-run.js`](journeys/UJ-INDEX-002-stop-run.js) | `./run.sh UJ-INDEX-002` | [evidence](../../evidence/index/UJ-INDEX-002.md) |
| [UJ-INDEX-003](../../journeys/index/UJ-INDEX-003-search-index.md) | Search an index | 1 | [`UJ-INDEX-003-search-index.js`](journeys/UJ-INDEX-003-search-index.js) | `./run.sh UJ-INDEX-003` | [evidence](../../evidence/index/UJ-INDEX-003.md) |
| [UJ-INDEX-004](../../journeys/index/UJ-INDEX-004-safe-reindex.md) | Reindex safely | 1 | [`UJ-INDEX-004-safe-reindex.js`](journeys/UJ-INDEX-004-safe-reindex.js) | `./run.sh UJ-INDEX-004` | [evidence](../../evidence/index/UJ-INDEX-004.md) |
| [UJ-INDEX-005](../../journeys/index/UJ-INDEX-005-save-reindex.md) | Save vs Save & Reindex | 1 | [`UJ-INDEX-005-save-reindex.js`](journeys/UJ-INDEX-005-save-reindex.js) | `./run.sh UJ-INDEX-005` | [evidence](../../evidence/index/UJ-INDEX-005.md) |
| [UJ-INDEX-006](../../journeys/index/UJ-INDEX-006-summary-history.md) | Read the indexing summary and history | 1 | [`UJ-INDEX-006-summary-history.js`](journeys/UJ-INDEX-006-summary-history.js) | `./run.sh UJ-INDEX-006` | [evidence](../../evidence/index/UJ-INDEX-006.md) |
| [UJ-INDEX-007](../../journeys/index/UJ-INDEX-007-chunking-config.md) | Chunk size follows the per-type config | 1 | [`UJ-INDEX-007-chunking-config.js`](journeys/UJ-INDEX-007-chunking-config.js) | `./run.sh UJ-INDEX-007` | [evidence](../../evidence/index/UJ-INDEX-007.md) |
| [UJ-INDEX-008](../../journeys/index/UJ-INDEX-008-scheduled-run.md) | A schedule really runs, unattended, and the result is searchable | 1 | [`UJ-INDEX-008-scheduled-run.js`](journeys/UJ-INDEX-008-scheduled-run.js) | `./run.sh UJ-INDEX-008` | [evidence](../../evidence/index/UJ-INDEX-008.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-j2-finish.js`](controls/ctrl-j2-finish.js) | `./run.sh ctrl-j2-finish` |
| [`ctrl-j6-renamed.js`](controls/ctrl-j6-renamed.js) | `./run.sh ctrl-j6-renamed` |
| [`ctrl-j7-default.js`](controls/ctrl-j7-default.js) | `./run.sh ctrl-j7-default` |
| [`ctrl-j8-manual.js`](controls/ctrl-j8-manual.js) | `./run.sh ctrl-j8-manual` |
