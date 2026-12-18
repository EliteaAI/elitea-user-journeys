# pipeline: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-18 (bhargavipatel22) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/pipeline/`](../../journeys/pipeline/) |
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
   ./run.sh UJ-PIPELINE-001   # → evidence/UJ-PIPELINE-001-<VERDICT>.webm, UJ-PIPELINE-001-<step>.png, UJ-PIPELINE-001.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/pipeline/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

**Lessons of the re-run** (pod or laptop, the same way): before publishing, put this session's friction in
`LESSONS.md` here, the 7-column table of a round report's §Skill feedback
(`| # | Skill / step | What happened | Cost | Type | Change → file | Status |`, rows `F1`, `F2`…; nothing → no file).
It becomes the re-run report's §Skill feedback (the single `none` row without it); the `consolidate-lessons` skill
takes it into the skills' shared memory from there. `LESSONS.md` is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-PIPELINE-001](../../journeys/pipeline/UJ-PIPELINE-001-llm-node.md) | Build, save and run a pipeline with an LLM node | 1 | [`UJ-PIPELINE-001-llm-node.js`](journeys/UJ-PIPELINE-001-llm-node.js) | `./run.sh UJ-PIPELINE-001` | [evidence](../../evidence/pipeline/UJ-PIPELINE-001.md) |
| [UJ-PIPELINE-002](../../journeys/pipeline/UJ-PIPELINE-002-state-data-flow.md) | Pass data between steps: state variables, f-strings, State Modifier and Printer nodes | 1 | [`UJ-PIPELINE-002-state-data-flow.js`](journeys/UJ-PIPELINE-002-state-data-flow.js) | `./run.sh UJ-PIPELINE-002` | [evidence](../../evidence/pipeline/UJ-PIPELINE-002.md) |
| [UJ-PIPELINE-003](../../journeys/pipeline/UJ-PIPELINE-003-router-decision.md) | Branch the flow with Router and Decision nodes | 1 | [`UJ-PIPELINE-003-router-decision.js`](journeys/UJ-PIPELINE-003-router-decision.js) | `./run.sh UJ-PIPELINE-003` | [evidence](../../evidence/pipeline/UJ-PIPELINE-003.md) |
| [UJ-PIPELINE-004](../../journeys/pipeline/UJ-PIPELINE-004-hitl-approve-edit-reject.md) | Pause for a human: HITL approve / edit / reject | 1 | [`UJ-PIPELINE-004-hitl-approve-edit-reject.js`](journeys/UJ-PIPELINE-004-hitl-approve-edit-reject.js) | `./run.sh UJ-PIPELINE-004` | [evidence](../../evidence/pipeline/UJ-PIPELINE-004.md) |
| [UJ-PIPELINE-005](../../journeys/pipeline/UJ-PIPELINE-005-agent-node.md) | Call a sub-agent or sub-pipeline (Agent node) | 1 | [`UJ-PIPELINE-005-agent-node.js`](journeys/UJ-PIPELINE-005-agent-node.js) | `./run.sh UJ-PIPELINE-005` | [evidence](../../evidence/pipeline/UJ-PIPELINE-005.md) |
| [UJ-PIPELINE-006](../../journeys/pipeline/UJ-PIPELINE-006-hitl-editor-swarm-subgraph.md) | Finish the HITL editor cases, Swarm + HITL and subgraph state left from Plan 1 | 2 | [`UJ-PIPELINE-006-hitl-editor-swarm-subgraph.js`](journeys/UJ-PIPELINE-006-hitl-editor-swarm-subgraph.js) | `./run.sh UJ-PIPELINE-006` | [evidence](../../evidence/pipeline/UJ-PIPELINE-006.md) |
| [UJ-PIPELINE-007](../../journeys/pipeline/UJ-PIPELINE-007-toolkit-mcp-node.md) | Call a toolkit or an MCP tool from a pipeline node and map its inputs | 2 | [`UJ-PIPELINE-007-toolkit-mcp-node.js`](journeys/UJ-PIPELINE-007-toolkit-mcp-node.js) | `./run.sh UJ-PIPELINE-007` | [evidence](../../evidence/pipeline/UJ-PIPELINE-007.md) |
| [UJ-PIPELINE-008](../../journeys/pipeline/UJ-PIPELINE-008-versions-selector.md) | Keep versions of a pipeline, pick the default, compare the selector with Agents and Skills | 2 | [`UJ-PIPELINE-008-versions-selector.js`](journeys/UJ-PIPELINE-008-versions-selector.js) | `./run.sh UJ-PIPELINE-008` | [evidence](../../evidence/pipeline/UJ-PIPELINE-008.md) |
| [UJ-PIPELINE-009](../../journeys/pipeline/UJ-PIPELINE-009-yaml-view-sync.md) | Edit a pipeline in YAML and keep the Flow view in sync | 2 | [`UJ-PIPELINE-009-yaml-view-sync.js`](journeys/UJ-PIPELINE-009-yaml-view-sync.js) | `./run.sh UJ-PIPELINE-009` | [evidence](../../evidence/pipeline/UJ-PIPELINE-009.md) |
| [UJ-PIPELINE-010](../../journeys/pipeline/UJ-PIPELINE-010-export-import-fork.md) | Move a pipeline between projects: export, import, fork | 2 | [`UJ-PIPELINE-010-export-import-fork.js`](journeys/UJ-PIPELINE-010-export-import-fork.js) | `./run.sh UJ-PIPELINE-010` | [evidence](../../evidence/pipeline/UJ-PIPELINE-010.md) |
| [UJ-PIPELINE-011](../../journeys/pipeline/UJ-PIPELINE-011-triggers-types-defaults-resets.md) | Choose how a pipeline starts: chat, schedule or webhook, and what resets the trigger | 2 | [`UJ-PIPELINE-011-triggers-types-defaults-resets.js`](journeys/UJ-PIPELINE-011-triggers-types-defaults-resets.js) | `./run.sh UJ-PIPELINE-011` | [evidence](../../evidence/pipeline/UJ-PIPELINE-011.md) |
| [UJ-PIPELINE-012](../../journeys/pipeline/UJ-PIPELINE-012-webhooks-schedules.md) | Start a pipeline from an external call or on a schedule | 2 | [`UJ-PIPELINE-012-webhooks-schedules.js`](journeys/UJ-PIPELINE-012-webhooks-schedules.js) | `./run.sh UJ-PIPELINE-012` | [evidence](../../evidence/pipeline/UJ-PIPELINE-012.md) |
| [UJ-PIPELINE-013](../../journeys/pipeline/UJ-PIPELINE-013-code-node-run-debug-state.md) | Run Python inside a pipeline and read and write state | 2 | [`UJ-PIPELINE-013-code-node-run-debug-state.js`](journeys/UJ-PIPELINE-013-code-node-run-debug-state.js) | `./run.sh UJ-PIPELINE-013` | [evidence](../../evidence/pipeline/UJ-PIPELINE-013.md) |
| [UJ-PIPELINE-014](../../journeys/pipeline/UJ-PIPELINE-014-run-details-history.md) | See what each run did and look up earlier runs | 2 | [`UJ-PIPELINE-014-run-details-history.js`](journeys/UJ-PIPELINE-014-run-details-history.js) | `./run.sh UJ-PIPELINE-014` | [evidence](../../evidence/pipeline/UJ-PIPELINE-014.md) |
| [UJ-PIPELINE-015](../../journeys/pipeline/UJ-PIPELINE-015-dashboard-canvas-operations.md) | Find pipelines on the dashboard and edit nodes and edges on the canvas | 2 | [`UJ-PIPELINE-015-dashboard-canvas-operations.js`](journeys/UJ-PIPELINE-015-dashboard-canvas-operations.js) | `./run.sh UJ-PIPELINE-015` | [evidence](../../evidence/pipeline/UJ-PIPELINE-015.md) |
| [UJ-PIPELINE-016](../../journeys/pipeline/UJ-PIPELINE-016-agent-node-regression.md) | Use an agent inside a pipeline, and create agents and pipelines from chat | 2 | [`UJ-PIPELINE-016-agent-node-regression.js`](journeys/UJ-PIPELINE-016-agent-node-regression.js) | `./run.sh UJ-PIPELINE-016` | [evidence](../../evidence/pipeline/UJ-PIPELINE-016.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-j2-api-reserved.js`](controls/ctrl-j2-api-reserved.js) | `./run.sh ctrl-j2-api-reserved` |
| [`ctrl-j2-clean-printer.js`](controls/ctrl-j2-clean-printer.js) | `./run.sh ctrl-j2-clean-printer` |
| [`ctrl-j2-clear.js`](controls/ctrl-j2-clear.js) | `./run.sh ctrl-j2-clear` |
| [`ctrl-j2-config.js`](controls/ctrl-j2-config.js) | `./run.sh ctrl-j2-config` |
| [`ctrl-j2-filters.js`](controls/ctrl-j2-filters.js) | `./run.sh ctrl-j2-filters` |
| [`ctrl-j2-run-details.js`](controls/ctrl-j2-run-details.js) | `./run.sh ctrl-j2-run-details` |
| [`ctrl-j2-state-reset.js`](controls/ctrl-j2-state-reset.js) | `./run.sh ctrl-j2-state-reset` |
| [`ctrl-j2-subgraph.js`](controls/ctrl-j2-subgraph.js) | `./run.sh ctrl-j2-subgraph` |
| [`ctrl-j4-editor.js`](controls/ctrl-j4-editor.js) | `./run.sh ctrl-j4-editor` |
| [`ctrl-j4-runtime.js`](controls/ctrl-j4-runtime.js) | `./run.sh ctrl-j4-runtime` |
| [`ctrl-j4-swarm.js`](controls/ctrl-j4-swarm.js) | `./run.sh ctrl-j4-swarm` |
| [`ctrl-j5-tools-list.js`](controls/ctrl-j5-tools-list.js) | `./run.sh ctrl-j5-tools-list` |
| [`ctrl-j5b-agent-chat.js`](controls/ctrl-j5b-agent-chat.js) | `./run.sh ctrl-j5b-agent-chat` |
| [`ctrl-j5b-one-level.js`](controls/ctrl-j5b-one-level.js) | `./run.sh ctrl-j5b-one-level` |
| [`ctrl-j5b-ui-attach.js`](controls/ctrl-j5b-ui-attach.js) | `./run.sh ctrl-j5b-ui-attach` |
