> Published 2026-12-09 by bhargavipatel22. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/pipeline/`](../../evidence/pipeline/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-pipeline`.

# pipelines: user journeys on demo.elitea.ai (2026-12-10)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, Private project 20, Claude Haiku 5.5) deliver what the old ELITEA pipelines feature (https://dev.elitea.ai, project 375, the source of truth) delivers? Journeys, steps and the TMS case tables: `JOURNEYS.md`.
Every verdict was observed in the UI and comes from a recorded run of the journey's spec (`specs/jN-*.js`: video, a screenshot per step, JSON result in `evidence/`). Fixtures carry a marker line (`Ref: QA5-<run>-<WORD>`).

QA: bhargavipatel22 · started 2026-12-09 · Build: demo.elitea.ai (version not shown in the UI)
Filed: see "Defects" (bug numbers are added after filing)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Build, save and run a pipeline with an LLM node (UJ-PIPELINE-001) | **PARTIAL** | Yes: System, Task, Chat history, Model and Output are set, saved, reloaded and run; the reply carries the marker on both apps. 24 TMS cases run: 11 same, 13 differ (node pickers, Editor notes, create form, toolkit clean-up). | `12101111` · `evidence/j1-PASS.webm` |
| J2 | Pass data between steps (UJ-PIPELINE-002) | **PARTIAL** (PASS with 1 Low defect) | Yes: state variables, `{` dropdown, State Modifier and Printer pass data as on dev. 16 cases: 12 same, 3 differ, 1 blocked (#2020). | `12101235` · `evidence/j2-KNOWN.webm` |
| J3 | Branch the flow with Router and Decision (UJ-PIPELINE-003) | **PARTIAL** (PASS with 1 defect) | Yes: a Router and a Decision each send an input down its own branch only. The Decision panel has no Default output field. 9 cases: 7 same, 2 differ. | `12091625` · `evidence/j3-PASS.webm` |
| J4 | Pause for a human, HITL (UJ-PIPELINE-004) | **PARTIAL** (PASS with 1 Low defect) | Yes: Approve, Edit and Reject each resume only their own branch. No run details or In progress/Stop while paused. 20 cases: 16 same, 3 differ, 1 blocked (#2020). | `12091949` · `evidence/j4-PASS.webm` |
| J5 | Call a sub-agent or sub-pipeline from an Agent node (UJ-PIPELINE-005) | **PARTIAL** | The delegation works once the child is attached under Tools. The node picker lists nothing until then, and the nesting limit and `chat_history` behave differently. 7 cases: 1 same, 6 differ. | `12101148` · `evidence/j5-KNOWN.webm` |

## Defects (NG deviates from dev)

Drafts: `bugs/` (local). Rule: dev is the truth; extras and cosmetic differences are in each journey's notes, not here.

| # | Sev | Defect | Journeys |
|---|---|---|---|
| D1 | P2 | Node pickers (Agent node, LLM node toolkits) list only tools already attached under Tools; the Tools section also shows add buttons dev does not have | J1, J5 |
| D2 | P2 | Decision node panel has no Default output field | J3 |
| D3 | P2 | A 4-tier agent is an enabled row in the Agent node picker, no nesting tooltip | J5 |
| D4 | P3 | Run details: Printer step missing from the timeline, Before column empty for State Modifier | J2 |
| D5 | P3 | No run details, In progress or Stop while a HITL node waits | J4 |
| D6 | P3 | Clearing a node's toolkit leaves it in the Tools section after save | J1 |
| D7 | P3 | Pipeline editor has no Editor notes field | J1 |
| D8 | P3 | Create form requires Description (dev: Name only) | J1 |
| D9 | P3 | A `json` state variable type blocks saving | J1 |
| D10 | P3 | Agent node with `chat_history` in `input_mapping` cannot be saved (dev has no such field and does not flag it) | J5 |

Existing issues seen: #2020 (open) blocks Swarm + HITL and subgraph state cases; #2930 (closed) node id with a space still reproduces; #3425 (closed) Swarm in the Agents form, near the Agent node picker Swarm difference (not filed, to be looked at later).

## Not done in this round

Only run cases appear in the journey tables. Cases not run, or run on one side only, are carried into the next, lighter plan: 001: 0925, 0927, 3438; 002: 2443 on NG; 003: three dev chat runs (no route matches, route to END, Decision with no fitting step), save/reload steps; 004: 1352, 1354, 1356, 1361, 2014 and the dev side of 1344, 1345, 1359; 005: 0804, and 0805, 0818, 0823 on NG.

## Repro

Each journey replays with `./run.sh N` (log in to the browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Needs in the project |
|---|---|---|
| 1 | `specs/j1-llm-node.js` | pipelines in a writable project; Claude Haiku 5.5 and GPT-6-Luna selectable |
| 2 | `specs/j2-state-data-flow.js` | pipelines in a writable project; Claude Haiku 5.5 |
| 3 | `specs/j3-router-decision.js` | pipelines in a writable project; Claude Haiku 5.5 |
| 4 | `specs/j4-hitl-approve-edit-reject.js` | pipelines in a writable project; Claude Haiku 5.5 |
| 5 | `specs/j5-agent-node.js` | agents and pipelines in a writable project; Claude Haiku 5.5 |

## Test data left

Nothing was deleted. QA5- fixtures are left in demo Private project 20 and in dev project 375; ids are in each journey's fixtures table in `JOURNEYS.md`.
