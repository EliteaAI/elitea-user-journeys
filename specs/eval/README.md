# eval: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-18 (aliaksandr-valadzko) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/eval/`](../../journeys/eval/) |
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
   ./run.sh UJ-EVAL-001   # → evidence/UJ-EVAL-001-<VERDICT>.webm, UJ-EVAL-001-<step>.png, UJ-EVAL-001.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/eval/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

**Lessons of the re-run** (pod or laptop, the same way): before publishing, put this session's friction in
`LESSONS.md` here, the 7-column table of a round report's §Skill feedback
(`| # | Skill / step | What happened | Cost | Type | Change → file | Status |`, rows `F1`, `F2`…; nothing → no file).
It becomes the re-run report's §Skill feedback (the single `none` row without it); the `consolidate-lessons` skill
takes it into the skills' shared memory from there. `LESSONS.md` is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-EVAL-001](../../journeys/eval/UJ-EVAL-001-weighted-verdict.md) | Define what good looks like and get a verdict | 1 | [`UJ-EVAL-001-weighted-verdict.js`](journeys/UJ-EVAL-001-weighted-verdict.js) | `./run.sh UJ-EVAL-001` | [evidence](../../evidence/eval/UJ-EVAL-001.md) |
| [UJ-EVAL-002](../../journeys/eval/UJ-EVAL-002-dataset-sources.md) | Build the dataset from what I already have | 2 | [`UJ-EVAL-002-dataset-sources.js`](journeys/UJ-EVAL-002-dataset-sources.js) | `./run.sh UJ-EVAL-002` | [evidence](../../evidence/eval/UJ-EVAL-002.md) |
| [UJ-EVAL-003](../../journeys/eval/UJ-EVAL-003-drafted-dimensions.md) | Let ELITEA draft the scoring rules from my instructions | 2 | [`UJ-EVAL-003-drafted-dimensions.js`](journeys/UJ-EVAL-003-drafted-dimensions.js) | `./run.sh UJ-EVAL-003` | [evidence](../../evidence/eval/UJ-EVAL-003.md) |
| [UJ-EVAL-004](../../journeys/eval/UJ-EVAL-004-scoring-engines.md) | Score with the right engine | 1 | [`UJ-EVAL-004-scoring-engines.js`](journeys/UJ-EVAL-004-scoring-engines.js) | `./run.sh UJ-EVAL-004` | [evidence](../../evidence/eval/UJ-EVAL-004.md) |
| [UJ-EVAL-005](../../journeys/eval/UJ-EVAL-005-trajectory-recorded.md) | See how the agent got its answer | 1 | [`UJ-EVAL-005-trajectory-recorded.js`](journeys/UJ-EVAL-005-trajectory-recorded.js) | `./run.sh UJ-EVAL-005` | [evidence](../../evidence/eval/UJ-EVAL-005.md) |
| [UJ-EVAL-006](../../journeys/eval/UJ-EVAL-006-expected-path.md) | Fail an answer that is right for the wrong reason | 1 | [`UJ-EVAL-006-expected-path.js`](journeys/UJ-EVAL-006-expected-path.js) | `./run.sh UJ-EVAL-006` | [evidence](../../evidence/eval/UJ-EVAL-006.md) |
| [UJ-EVAL-007](../../journeys/eval/UJ-EVAL-007-performance-compare.md) | Know if the new version is slower or costlier, without noise | 2 | [`UJ-EVAL-007-performance-compare.js`](journeys/UJ-EVAL-007-performance-compare.js) | `./run.sh UJ-EVAL-007` | [evidence](../../evidence/eval/UJ-EVAL-007.md) |
| [UJ-EVAL-008](../../journeys/eval/UJ-EVAL-008-run-token-stop.md) | Stop a run before it overspends | 1 | [`UJ-EVAL-008-run-token-stop.js`](journeys/UJ-EVAL-008-run-token-stop.js) | `./run.sh UJ-EVAL-008` | [evidence](../../evidence/eval/UJ-EVAL-008.md) |
| [UJ-EVAL-009](../../journeys/eval/UJ-EVAL-009-report-cost-verdict.md) | Get a cost verdict I can trust | 2 | [`UJ-EVAL-009-report-cost-verdict.js`](journeys/UJ-EVAL-009-report-cost-verdict.js) | `./run.sh UJ-EVAL-009` | [evidence](../../evidence/eval/UJ-EVAL-009.md) |
| [UJ-EVAL-010](../../journeys/eval/UJ-EVAL-010-cost-split.md) | See what the run cost and who spent it | 2 | [`UJ-EVAL-010-cost-split.js`](journeys/UJ-EVAL-010-cost-split.js) | `./run.sh UJ-EVAL-010` | [evidence](../../evidence/eval/UJ-EVAL-010.md) |
| [UJ-EVAL-011](../../journeys/eval/UJ-EVAL-011-case-time-step-limit.md) | A hanging case doesn't break my run | 2 | [`UJ-EVAL-011-case-time-step-limit.js`](journeys/UJ-EVAL-011-case-time-step-limit.js) | `./run.sh UJ-EVAL-011` | [evidence](../../evidence/eval/UJ-EVAL-011.md) |
| [UJ-EVAL-012](../../journeys/eval/UJ-EVAL-012-monthly-budget-cap.md) | Never exceed the monthly budget | 1 | [`UJ-EVAL-012-monthly-budget-cap.js`](journeys/UJ-EVAL-012-monthly-budget-cap.js) | `./run.sh UJ-EVAL-012` | [evidence](../../evidence/eval/UJ-EVAL-012.md) |
| [UJ-EVAL-013](../../journeys/eval/UJ-EVAL-013-release-gate.md) | Only ship a version that is not worse | 1 | [`UJ-EVAL-013-release-gate.js`](journeys/UJ-EVAL-013-release-gate.js) | `./run.sh UJ-EVAL-013` | [evidence](../../evidence/eval/UJ-EVAL-013.md) |
| [UJ-EVAL-014](../../journeys/eval/UJ-EVAL-014-enhance-with-ai.md) | Fix what failed with AI | 2 | [`UJ-EVAL-014-enhance-with-ai.js`](journeys/UJ-EVAL-014-enhance-with-ai.js) | `./run.sh UJ-EVAL-014` | [evidence](../../evidence/eval/UJ-EVAL-014.md) |
| [UJ-EVAL-015](../../journeys/eval/UJ-EVAL-015-eval-input-guardrail.md) | No secret or personal data from my test data reaches the model | 1 | [`UJ-EVAL-015-eval-input-guardrail.js`](journeys/UJ-EVAL-015-eval-input-guardrail.js) | `./run.sh UJ-EVAL-015` | [evidence](../../evidence/eval/UJ-EVAL-015.md) |
| [UJ-EVAL-016](../../journeys/eval/UJ-EVAL-016-scheduled-reeval.md) | Keep agents scored without remembering to | 1 | [`UJ-EVAL-016-scheduled-reeval.js`](journeys/UJ-EVAL-016-scheduled-reeval.js) | `./run.sh UJ-EVAL-016` | [evidence](../../evidence/eval/UJ-EVAL-016.md) |
| [UJ-EVAL-017](../../journeys/eval/UJ-EVAL-017-no-dataset-health-check.md) | Score an agent that has no dataset yet | 2 | [`UJ-EVAL-017-no-dataset-health-check.js`](journeys/UJ-EVAL-017-no-dataset-health-check.js) | `./run.sh UJ-EVAL-017` | [evidence](../../evidence/eval/UJ-EVAL-017.md) |
| [UJ-EVAL-018](../../journeys/eval/UJ-EVAL-018-project-monitoring.md) | Watch my important agents on real traffic in one place | 1 | [`UJ-EVAL-018-project-monitoring.js`](journeys/UJ-EVAL-018-project-monitoring.js) | `./run.sh UJ-EVAL-018` | [evidence](../../evidence/eval/UJ-EVAL-018.md) |
| [UJ-EVAL-019](../../journeys/eval/UJ-EVAL-019-analyze-real-traffic.md) | Turn real-traffic problems into a fix | 2 | [`UJ-EVAL-019-analyze-real-traffic.js`](journeys/UJ-EVAL-019-analyze-real-traffic.js) | `./run.sh UJ-EVAL-019` | [evidence](../../evidence/eval/UJ-EVAL-019.md) |
| [UJ-EVAL-020](../../journeys/eval/UJ-EVAL-020-credential-governance.md) | Control who the agent acts for and with which credentials | 1 | [`UJ-EVAL-020-credential-governance.js`](journeys/UJ-EVAL-020-credential-governance.js) | `./run.sh UJ-EVAL-020` | [evidence](../../evidence/eval/UJ-EVAL-020.md) |
