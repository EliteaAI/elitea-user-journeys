# model_configuration: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-28 (SamvelSimonyan) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/model_configuration/`](../../journeys/model_configuration/) |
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
   ./run.sh UJ-MODELCONFIG-001   # → evidence/UJ-MODELCONFIG-001-<VERDICT>.webm, UJ-MODELCONFIG-001-<step>.png, UJ-MODELCONFIG-001.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/model_configuration/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

**Lessons of the re-run** (pod or laptop, the same way): before publishing, put this session's friction in
`LESSONS.md` here, the 7-column table of a round report's §Skill feedback
(`| # | Skill / step | What happened | Cost | Type | Change → file | Status |`, rows `F1`, `F2`…; nothing → no file).
It becomes the re-run report's §Skill feedback (the single `none` row without it); the `consolidate-lessons` skill
takes it into the skills' shared memory from there. `LESSONS.md` is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-MODELCONFIG-001](../../journeys/model_configuration/UJ-MODELCONFIG-001-add-model-use.md) | Add our own model and use it | 1 | [`UJ-MODELCONFIG-001-add-model-use.js`](journeys/UJ-MODELCONFIG-001-add-model-use.js) | `./run.sh UJ-MODELCONFIG-001` | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-001.md) |
| [UJ-MODELCONFIG-002](../../journeys/model_configuration/UJ-MODELCONFIG-002-incomplete-save.md) | A wrong form tells me what is wrong | 1 | [`UJ-MODELCONFIG-002-incomplete-save.js`](journeys/UJ-MODELCONFIG-002-incomplete-save.js) | `./run.sh UJ-MODELCONFIG-002` | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-002.md) |
| [UJ-MODELCONFIG-003](../../journeys/model_configuration/UJ-MODELCONFIG-003-tier-defaults.md) | Set the project's Default / High / Low model | 1 | [`UJ-MODELCONFIG-003-tier-defaults.js`](journeys/UJ-MODELCONFIG-003-tier-defaults.js) | `./run.sh UJ-MODELCONFIG-003` | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-003.md) |
| [UJ-MODELCONFIG-004](../../journeys/model_configuration/UJ-MODELCONFIG-004-test-connection.md) | Prove a model works before relying on it | 2 | [`UJ-MODELCONFIG-004-test-connection.js`](journeys/UJ-MODELCONFIG-004-test-connection.js) | `./run.sh UJ-MODELCONFIG-004` | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-004.md) |
| [UJ-MODELCONFIG-005](../../journeys/model_configuration/UJ-MODELCONFIG-005-refusal-message.md) | When a model refuses, the message says why | 3 | [`UJ-MODELCONFIG-005-refusal-message.js`](journeys/UJ-MODELCONFIG-005-refusal-message.js) | `./run.sh UJ-MODELCONFIG-005` | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-005.md) |
| [UJ-MODELCONFIG-006](../../journeys/model_configuration/UJ-MODELCONFIG-006-page-picker.md) | See the page and pick a model | 2 | [`UJ-MODELCONFIG-006-page-picker.js`](journeys/UJ-MODELCONFIG-006-page-picker.js) | `./run.sh UJ-MODELCONFIG-006` | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-006.md) |
