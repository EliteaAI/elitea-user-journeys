> Published 2026-12-14 by bhargavipatel22. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/pipeline/`](../../evidence/pipeline/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-pipeline`.

# pipelines Plan 2: user journeys on demo.elitea.ai (2026-12-14)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver what the old ELITEA pipelines feature (https://dev.elitea.ai, the source of truth) delivers, for the areas Plan 1 did not cover? Journeys, steps and the TMS case tables: `JOURNEYS.md`. Plan 1 (UJ-PIPELINE-001 to 005) is a separate round.
Each verdict comes from the journey's TMS table (dev walk first, then NG, 2026-12-14). Each journey also has a spec (`specs/jN-*.js`) recorded once on NG on 2026-12-15: video, a screenshot per step and a JSON result in `evidence/`.

QA: bhargavipatel22 · walk 2026-12-14, specs recorded 2026-12-15 · Build: demo.elitea.ai (version not shown in the UI)
Filed: #3780-#3793 in elitea-ng/elitea-platform (2026-12-15)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J6 | HITL editor tail, Swarm + HITL, subgraph state (UJ-PIPELINE-006) | **PARTIAL** | Mostly: the HITL editor cases match dev. Deleting a node fails (#3788). Swarm + HITL and subgraph state are blocked by the open #2020. 15 cases run: 6 same, 2 differ, 1 partly run, 6 blocked. | spec run `12151519` KNOWN · `evidence/j6-KNOWN.webm` |
| J7 | Toolkit node and MCP node (UJ-PIPELINE-007) | **PARTIAL** | Partly: Toolkit and MCP nodes run once a tool is attached under Tools. Clearing a toolkit blocks Save, and an MCP tool with parameters has no input mapping (#3783). 9 cases run: 0 same, 9 differ. | spec run `12151635` FAIL · `evidence/j7-FAIL.webm` (spec run stops at step 9 (spec problem); steps 0-8 match the table) |
| J8 | Versions and the version selector (UJ-PIPELINE-008) | **PARTIAL** | Yes: versions are saved, switched and deleted. The default marker, the Set as default placement and the Agent node version differ (#3789); Save gives no notice (#3790). 14 cases run: 6 same, 8 differ. | spec run `12151514` KNOWN · `evidence/j8-KNOWN.webm` |
| J9 | YAML view and two-way sync (UJ-PIPELINE-009) | **PARTIAL** | Partly: Flow and YAML stay in sync. Code nodes and resume after an interrupt are refused (#3780, #3781); invalid node YAML is lost with no dialog (#3785); Discard closes the editor (#3784). 11 cases run: 3 same, 8 differ. | spec run `12151608` KNOWN · `evidence/j9-KNOWN.webm` |
| J10 | Export, import, fork (UJ-PIPELINE-010) | **PARTIAL** | Partly: export, import and fork work and keep the topology. The export drops the layout (pipeline_settings) (#3787). 6 cases run: 0 same, 6 differ. | spec run `12151620` KNOWN · `evidence/j10-KNOWN.webm` |
| J11 | Triggers: types, defaults and resets (UJ-PIPELINE-011) | **PARTIAL** | Partly: chat, schedule and webhook triggers can be set. Several resets, the Information row and the GitHub example differ (#3782). 14 cases run: 1 same, 8 differ, 5 partly run. | spec run `12151608` KNOWN · `evidence/j11-KNOWN.webm` |
| J12 | Webhooks and schedules (UJ-PIPELINE-012) | **PARTIAL** | Partly: webhooks and schedules run. Webhook type, header, payload, run label, minimum interval and timezone differ from dev (#3782). 15 cases run: 3 same, 10 differ, 2 partly run. | spec run `12151522` KNOWN · `evidence/j12-KNOWN.webm` |
| J13 | Code node: run, debug, state access (UJ-PIPELINE-013) | **FAIL** | No: any pipeline with a Code node is refused at run (#3780, P1). 12 of its 14 cases could not run on NG; 5070 and 2009 compared and differ. 2 cases run: 0 same, 2 differ, 12 not run. | spec run `12151518` KNOWN · `evidence/j13-KNOWN.webm` |
| J14 | Run details and run history (UJ-PIPELINE-014) | **PARTIAL** | Partly: run chips and run details work. Run history has no input, response or filters (#3786); an LLM node with several outputs is refused (#3792). 9 cases run: 4 same, 4 differ, 1 partly run. | spec run `12151648` KNOWN · `evidence/j14-KNOWN.webm` |
| J15 | Dashboard and canvas operations (UJ-PIPELINE-015) | **PARTIAL** | Mostly: dashboard search, tags, table view and canvas edits work. Pin does not move the pipeline (#3793); no duplicate toast (#3790). 14 cases run: 3 same, 10 differ, 1 partly run. | spec run `12151612` FAIL · `evidence/j15-FAIL.webm` (spec run stops at step 6 (spec problems); steps 0-4 match the table) |
| J16 | Agent node and create/chat regression (UJ-PIPELINE-016) | **PARTIAL** | Mostly: agents are created and edited and the nested chain runs. The Agent node has no Version field (#3789); create-from-chat leaves no participant (closed #3395). 7 cases run: 2 same, 5 differ. | spec run `12151628` FAIL · `evidence/j16-FAIL.webm` (all steps ran; one spec check (0823 variant B, fixture) fails) |

## Defects (NG deviates from dev), filed 2026-12-15

Issue type Bug set on all; the `bug` and priority labels need an owner (no triage right). Grouped by page or feature; where NG may have redesigned on purpose, the issue lists it under "Other differences found (ignore if part of the NG design)".

| Issue | Sev | Defect | Journeys |
|---|---|---|---|
| [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) | P1 | Any pipeline with a Code node is refused at run ("Configuration type is not supported") | J9, J13, J14, J15 |
| [#3781](https://github.com/elitea-ng/elitea-platform/issues/3781) | P1 | Resume after a static interrupt (interrupt_before / interrupt_after) is refused | J9 |
| [#3782](https://github.com/elitea-ng/elitea-platform/issues/3782) | P2 | Webhook and schedule triggers differ from dev: type, header, payload, run label, interval, timezone, resets | J11, J12 |
| [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) | P2 | Toolkit / MCP node: clearing the toolkit blocks Save, MCP tool has no input mapping, no "Used by" | J7 |
| [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) | P2 | Editor closes on Discard; no run chip or run history entry in the editor | J9, J15 |
| [#3785](https://github.com/elitea-ng/elitea-platform/issues/3785) | P2 | YAML view: invalid node YAML lost with no dialog, no copy notice, layout differs | J9 |
| [#3786](https://github.com/elitea-ng/elitea-platform/issues/3786) | P2 | Run history: no input or response, no filters; closing it clears the chat | J14 |
| [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787) | P2 | Export drops pipeline_settings (layout), import ignores it; thinner fork dialog | J10 |
| [#3788](https://github.com/elitea-ng/elitea-platform/issues/3788) | P2 | Deleting a node fails ("nodes[1].transition has no YAML form") | J6 |
| [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) | P2 | Versions: Agent node has no Version field; default version has no pin, no per-row Set as default | J8, J16 |
| [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) | P3 | Save stays enabled with no notice; Duplicate node shows no toast | J8, J15 |
| [#3791](https://github.com/elitea-ng/elitea-platform/issues/3791) | P3 | State names result / output dropped with no message | J13 |
| [#3792](https://github.com/elitea-ng/elitea-platform/issues/3792) | P3 | LLM node with several outputs and Structured output off is refused | J14 |
| [#3793](https://github.com/elitea-ng/elitea-platform/issues/3793) | P3 | Pin to top does not move the pipeline to the top | J15 |

Closed issues still reproduced on 2026-12-14 (recorded in `bugs/README.md`, no GitHub comment): [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545), [#3542](https://github.com/elitea-ng/elitea-platform/issues/3542), [#3550](https://github.com/elitea-ng/elitea-platform/issues/3550), [#3543](https://github.com/elitea-ng/elitea-platform/issues/3543), [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549), [#3395](https://github.com/elitea-ng/elitea-platform/issues/3395), [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930), [#3464](https://github.com/elitea-ng/elitea-platform/issues/3464). Open: [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) blocks J6 Swarm + HITL and subgraph cases (owner asked for a retest by 2026-12-17).

Plan 2 totals: 126 TMS cases in the plans (J13 adds 5071 and 5072 to its table), 116 compared on both apps: 28 same, 72 differ, 10 partly run, 6 blocked by #2020, 12 not run on NG (J13, blocked by #3780).

## Not done in this round

Plan 1 carry-overs: run in Plan 2 (J6: 2443, 1352, 1354, 1356, 1361, 2014, 1344, 1345, 1359 and the three Router/Decision dev chat runs; J16: 0925, 0927, 0805, 0818, 0823). Still not run: 3438 (no exhaustible budget on NG) and 0804 (no write access to a dev team project).

Plan 2 not run on NG: J13 1768, 1769, 1770, 2446, 2447, 2448, 2449, 5067, 5068, 5069, 5071, 5072 ran on dev only, because NG refuses every Code node run (#3780). They need an NG fix and a re-run. Partly run (the open part is in each row of the journey table): J6 1345, 1363, 1364, 1365, 1366; J7 0788; J8 3278; J11 0866, 0867, 0868, 0871, 0876, 0887; J12 3231, 3232; J13 5068 (dev side); J14 0830; J15 4719. The J13 debug-bucket check is blocked on NG (403 on the bucket API).

How the round was run: the 2026-12-14 dev and NG walk produced the TMS tables, the screenshots in `evidence/` and `old/`, and the bugs. The specs were not written before the walk, so the walk itself has no video. The specs were written on 2026-12-15 from that walk and recorded once each on NG; the videos and per-step screenshots come from those recordings. The specs of J7, J15 and J16 stop on spec problems (notes in each journey) and are to be repaired with `heal-journey-spec` in the next regression run.

## Repro

Each journey replays with `./run.sh N` (log in to the browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Last recorded run |
|---|---|---|
| 6 | `specs/j6-hitl-editor-swarm-subgraph.js` | KNOWN `12151519` |
| 7 | `specs/j7-toolkit-mcp-node.js` | FAIL `12151635` |
| 8 | `specs/j8-versions-selector.js` | KNOWN `12151514` |
| 9 | `specs/j9-yaml-view-sync.js` | KNOWN `12151608` |
| 10 | `specs/j10-export-import-fork.js` | KNOWN `12151620` |
| 11 | `specs/j11-triggers-types-defaults-resets.js` | KNOWN `12151608` |
| 12 | `specs/j12-webhooks-schedules.js` | KNOWN `12151522` |
| 13 | `specs/j13-code-node-run-debug-state.js` | KNOWN `12151518` |
| 14 | `specs/j14-run-details-history.js` | KNOWN `12151648` |
| 15 | `specs/j15-dashboard-canvas-operations.js` | FAIL `12151612` |
| 16 | `specs/j16-agent-node-regression.js` | FAIL `12151628` |

## Test data left

Nothing was deleted. Plan 2 left QA5-J6- to QA5-J16- fixtures in the same two projects; the J10 fork copies `QA5-J10-multi` are in the QA-approved shared projects (dev "Project backup test", NG "QA TEAM"). The J12 `*/1` NG schedule was removed after the test; the other schedules are weekly or disabled.
