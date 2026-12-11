# pipeline: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-09 (bhargavipatel22) on
https://demo.elitea.ai project 15.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/pipeline/`](../../journeys/pipeline/) |
| `controls/ctrl-*.js` | control runs that isolate a defect (not journeys) |
| `harness/lib/` | spec helpers (`_helpers.js` core, `_ng.js` NG UI), prepended to every spec by `run.sh` |
| `harness/envcheck.sh`, `harness/api.sh`, `harness/pw` | env/login probe · `/api/v2` fetch inside the logged-in page · playwright-cli on the session |
| `run.sh` | the runner: `check`, `<ID>…`, `ctrl-<x>`, `list` |
| `round.env` | target env: `BASE`, `PID`, `PW_SESSION` |

## Re-run a journey

1. Have playwright-cli: `npx @playwright/cli --version` (0.1.25 or later).
2. Open the browser session and log in **yourself** (the specs never type credentials):
   `npx @playwright/cli -s=demo open https://demo.elitea.ai --persistent --headed --browser=chrome`
3. From this folder:
   ```bash
   harness/envcheck.sh      # env up, session logged in, project reachable
   ./run.sh check           # syntax gate
   ./run.sh UJ-PIPELINE-001   # → evidence/UJ-PIPELINE-001-<VERDICT>.webm, UJ-PIPELINE-001-<step>.png, UJ-PIPELINE-001.json
   ```
   Another env or project: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh <ID>`.

Each spec creates its own run-stamped fixtures in step 0. Verdicts: PASS · KNOWN (only checks tagged with a known
defect failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN. A fixed defect prints `known Dn: not reproduced`.

## Publish a re-run

A re-run (regression check, or retest after a fix) can be published by anyone, not only the round's QA. From the
`elitea-ng` skills folder (`.claude/skills/elitea-ng/`), with `QA_ID` in `~/.config/elitea-ng/env`:

```bash
python3 _shared/scripts/publish.py --rerun <this folder> [--reason regression|retest] [--note "…"] --dry-run
python3 _shared/scripts/publish.py --rerun <this folder> [--reason retest]       # after looking at the screenshots
```

It publishes only the journeys whose `evidence/<ID>.json` has a new run stamp (ENV/LOGIN runs are skipped), through a
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/pipeline/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-PIPELINE-001](../../journeys/pipeline/UJ-PIPELINE-001-llm-node.md) | Build, save and run a pipeline with an LLM node | 1 | [`UJ-PIPELINE-001-llm-node.js`](journeys/UJ-PIPELINE-001-llm-node.js) | `./run.sh UJ-PIPELINE-001` | [evidence](../../evidence/pipeline/UJ-PIPELINE-001.md) |
| [UJ-PIPELINE-002](../../journeys/pipeline/UJ-PIPELINE-002-state-data-flow.md) | Pass data between steps: state variables, f-strings, State Modifier and Printer nodes | 1 | [`UJ-PIPELINE-002-state-data-flow.js`](journeys/UJ-PIPELINE-002-state-data-flow.js) | `./run.sh UJ-PIPELINE-002` | [evidence](../../evidence/pipeline/UJ-PIPELINE-002.md) |
| [UJ-PIPELINE-003](../../journeys/pipeline/UJ-PIPELINE-003-router-decision.md) | Branch the flow with Router and Decision nodes | 1 | [`UJ-PIPELINE-003-router-decision.js`](journeys/UJ-PIPELINE-003-router-decision.js) | `./run.sh UJ-PIPELINE-003` | [evidence](../../evidence/pipeline/UJ-PIPELINE-003.md) |
| [UJ-PIPELINE-004](../../journeys/pipeline/UJ-PIPELINE-004-hitl-approve-edit-reject.md) | Pause for a human: HITL approve / edit / reject | 1 | [`UJ-PIPELINE-004-hitl-approve-edit-reject.js`](journeys/UJ-PIPELINE-004-hitl-approve-edit-reject.js) | `./run.sh UJ-PIPELINE-004` | [evidence](../../evidence/pipeline/UJ-PIPELINE-004.md) |
| [UJ-PIPELINE-005](../../journeys/pipeline/UJ-PIPELINE-005-agent-node.md) | Call a sub-agent or sub-pipeline (Agent node) | 1 | [`UJ-PIPELINE-005-agent-node.js`](journeys/UJ-PIPELINE-005-agent-node.js) | `./run.sh UJ-PIPELINE-005` | [evidence](../../evidence/pipeline/UJ-PIPELINE-005.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-j2-clean-printer.js`](controls/ctrl-j2-clean-printer.js) | `./run.sh ctrl-j2-clean-printer` |
| [`ctrl-j2-filters.js`](controls/ctrl-j2-filters.js) | `./run.sh ctrl-j2-filters` |
| [`ctrl-j2-run-details.js`](controls/ctrl-j2-run-details.js) | `./run.sh ctrl-j2-run-details` |
| [`ctrl-j2-state-reset.js`](controls/ctrl-j2-state-reset.js) | `./run.sh ctrl-j2-state-reset` |
| [`ctrl-j5-tools-list.js`](controls/ctrl-j5-tools-list.js) | `./run.sh ctrl-j5-tools-list` |
