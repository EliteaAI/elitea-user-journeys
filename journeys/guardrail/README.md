# guardrail: user journeys

One file per journey (`UJ-GUARDRAIL-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-GUARDRAIL-001](UJ-GUARDRAIL-001-authorize-sensitive-tool.md) | Authorize a sensitive tool call: the agent asks first and deletes only after Authorize | 1 | WORKS | Corresponds to Old app | 2026-12-09 13:11 UTC · dzianisslava · round | [spec](../../specs/guardrail/journeys/UJ-GUARDRAIL-001-authorize-sensitive-tool.js) | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-001.md) | [history](../../history/guardrail/UJ-GUARDRAIL-001.md) | — |
| [UJ-GUARDRAIL-002](UJ-GUARDRAIL-002-block-sensitive-tool.md) | Block a sensitive tool call: the tool does not run, the agent says so and still uses other tools | 1 | WORKS | Corresponds to Old app | 2026-12-09 13:11 UTC · dzianisslava · round | [spec](../../specs/guardrail/journeys/UJ-GUARDRAIL-002-block-sensitive-tool.js) | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-002.md) | [history](../../history/guardrail/UJ-GUARDRAIL-002.md) | — |
| [UJ-GUARDRAIL-003](UJ-GUARDRAIL-003-block-with-comment.md) | Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons | 1 | WORKS | Corresponds to Old app | 2026-12-09 13:11 UTC · dzianisslava · round | [spec](../../specs/guardrail/journeys/UJ-GUARDRAIL-003-block-with-comment.js) | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-003.md) | [history](../../history/guardrail/UJ-GUARDRAIL-003.md) | — |
| [UJ-GUARDRAIL-008](UJ-GUARDRAIL-008-pipeline-sensitive-tool.md) | A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent | 2 | WORKS | Corresponds to Old app | 2026-12-10 07:41 UTC · dzianisslava · round | [spec](../../specs/guardrail/journeys/UJ-GUARDRAIL-008-pipeline-sensitive-tool.js) | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-008.md) | [history](../../history/guardrail/UJ-GUARDRAIL-008.md) | — |

## Why these journeys (round 2026-12-09, dzianisslava)

Written by `document-user-journeys` from `FEATURE.md` and `journey-candidates.md` (plan of ten journeys). This file holds the journeys documented and run so far: **J1, J2**. One journey = one fresh session.
Env: https://demo.elitea.ai, project 35, 2026-12-09.

Business value of guardrails: *a platform administrator controls what an AI agent may do; a sensitive tool call waits for a human decision and runs only after the user authorizes it.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **The agent must ask before it deletes a file.** The user asks an agent to delete a file; the run pauses on a card; nothing is deleted while it waits; after **Authorize** the file is deleted and the chat goes on | Admin › Guardrails › Sensitive Action Tools; user: card in agent chat | ELITEA-1015, 1012, 1010, 1014, 1006, 1007 | card `sensitive-action-panel` (`ChatHitlActions.tsx`); policy set by an administrator in Admin portal › Guardrails |
| J2 | **The user blocks the sensitive call.** The user asks an agent to delete a file and then read another; on the card the user clicks **Block**; the file is not deleted, the agent says so, does not retry, and still reads the other file | Card in agent chat, button Block | ELITEA-1013, 1001 | same card `sensitive-action-panel`, button `sensitive-action-block-button` |
| J8 | **A sensitive tool in a pipeline run must also ask.** A pipeline whose tool node calls `delete_file` pauses on the card and deletes only after **Authorize**; the same tool inside a nested sub-agent pauses too, and **Block with Comment** reaches the sub-agent | Test Pipeline panel: same card, "Pipeline paused — waiting for your input…"; sub-agent block shows the card | TMS "Sensitive Tool Intercepted in Pipeline Execution", Block with Comment in nested sub-agent; rn-2-0-2 #4346, #4348 | pipeline Chat, card `sensitive-action-panel`; new: the pipeline owner approves the delegation to the sub-agent first |

Selection rationale: see `journey-candidates.md` (J1, J2 = core value, critical TMS cases). J4–J10 are not documented here yet.
