# pipeline: user journeys

One file per journey (`UJ-PIPELINE-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-PIPELINE-001](UJ-PIPELINE-001-llm-node.md) | Build, save and run a pipeline with an LLM node | 1 | WORKS. Minor deviations from TMS | Corresponds to Old app | 2026-12-10 15:10 UTC · bhargavipatel22 · round | [spec](../../specs/pipeline/journeys/UJ-PIPELINE-001-llm-node.js) | [evidence](../../evidence/pipeline/UJ-PIPELINE-001.md) | [history](../../history/pipeline/UJ-PIPELINE-001.md) | — |
| [UJ-PIPELINE-002](UJ-PIPELINE-002-state-data-flow.md) | Pass data between steps: state variables, f-strings, State Modifier and Printer nodes | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-10 15:10 UTC · bhargavipatel22 · round | [spec](../../specs/pipeline/journeys/UJ-PIPELINE-002-state-data-flow.js) | [evidence](../../evidence/pipeline/UJ-PIPELINE-002.md) | [history](../../history/pipeline/UJ-PIPELINE-002.md) | — |
| [UJ-PIPELINE-003](UJ-PIPELINE-003-router-decision.md) | Branch the flow with Router and Decision nodes | 1 | WORKS. Minor deviations from TMS | Corresponds to Old app | 2026-12-10 15:10 UTC · bhargavipatel22 · round | [spec](../../specs/pipeline/journeys/UJ-PIPELINE-003-router-decision.js) | [evidence](../../evidence/pipeline/UJ-PIPELINE-003.md) | [history](../../history/pipeline/UJ-PIPELINE-003.md) | — |
| [UJ-PIPELINE-004](UJ-PIPELINE-004-hitl-approve-edit-reject.md) | Pause for a human: HITL approve / edit / reject | 1 | WORKS | Corresponds to Old app | 2026-12-10 15:10 UTC · bhargavipatel22 · round | [spec](../../specs/pipeline/journeys/UJ-PIPELINE-004-hitl-approve-edit-reject.js) | [evidence](../../evidence/pipeline/UJ-PIPELINE-004.md) | [history](../../history/pipeline/UJ-PIPELINE-004.md) | — |
| [UJ-PIPELINE-005](UJ-PIPELINE-005-agent-node.md) | Call a sub-agent or sub-pipeline (Agent node) | 1 | WORKS | KNOWN | 2026-12-10 15:10 UTC · bhargavipatel22 · round | [spec](../../specs/pipeline/journeys/UJ-PIPELINE-005-agent-node.js) | [evidence](../../evidence/pipeline/UJ-PIPELINE-005.md) | [history](../../history/pipeline/UJ-PIPELINE-005.md) | — |

## Why these journeys (round 2026-12-09, bhargavipatel22)

Env: old app https://dev.elitea.ai (project 375, source of truth), new app https://demo.elitea.ai (Private project 20, because the QA account gets 403 on project 15). 2026-12-09 to 2026-12-10. QA bhargavipatel22.

Business value of pipelines: *a user builds a multi-step workflow visually (model calls, branching, human approval, other agents), saves it and runs it from chat, so a repeatable process runs the same way each time.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Build, save and run a pipeline with an LLM node** | Pipelines > New pipeline > Flow > LLM node > Test Pipeline | ELITEA-0784-0788, 0793, 0795, 0797, 0798, 0800, 0803, 0829, 0830, 0913-0917, 0926, 0929, 2004, 2045 | `/pipelines` > New pipeline > editor > LLM node > Chat |
| J2 | **Pass data between steps** with state variables, f-strings, State Modifier and Printer | State panel, `{` dropdown, State modifier and Printer nodes | ELITEA-0840, 0847, 1332-1338, 2035, 2039, 2443, 2453, 3423-3426 | same panels in the NG editor |
| J3 | **Branch the flow** with Router and Decision nodes | Router / Decision nodes, Test Pipeline | ELITEA-1331, 2016, 2030-2034 | same nodes in the NG editor |
| J4 | **Pause for a human**: HITL approve / edit / reject | HITL node, paused chat card | ELITEA-1339-1351, 1353, 1355, 1357, 1359, 1360, 1362, 1363-1367 | HITL node, paused chat card |
| J5 | **Call a sub-agent or sub-pipeline** from an Agent node | Agent node > Agents & Pipelines picker | ELITEA-0802, 4828-4833 | Agent node picker and Tools section |

Selection rationale: these five cover how a pipeline is built (J1), how data moves (J2), how it branches (J3), how a person takes part (J4) and how it uses other agents (J5). They carry the most critical and high TMS cases in `elitea-platform/pipelines`, `pipeline-nodes` and `pipeline-nodes-hitl`. Triggers, versions and YAML, export and fork, Toolkit and MCP nodes and the Code node are planned as separate journeys.

Rules for the round: dev is the source of truth, and each deviation of NG from dev is a defect unless it adds a feature or is cosmetic (both are listed under each journey's notes). Fixtures are created over the API; every verdict is observed in the UI. Fixture names start `QA5-`; instruction texts carry a marker line `Ref: QA5-<run>-<WORD>`.
