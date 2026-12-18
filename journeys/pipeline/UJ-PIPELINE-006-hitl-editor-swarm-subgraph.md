---
id: "UJ-PIPELINE-006"
title: "Finish the HITL editor cases, Swarm + HITL and subgraph state left from Plan 1"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J6"
spec: "specs/pipeline/journeys/UJ-PIPELINE-006-hitl-editor-swarm-subgraph.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1331, 1344, 1345, 1352, 1354, 1356, 1359, 1361, 1363-1367, 2014, 2443"
written: "2026-12-18 bhargavipatel22"
report: "reports/pipeline/2026-12-18-bhargavipatel22.md"
---

# UJ-PIPELINE-006 — Finish the HITL editor cases, Swarm + HITL and subgraph state left from Plan 1

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Finish the HITL editor cases, Swarm + HITL and subgraph state left from Plan 1 |
| Old app path | HITL node panel, Router mapping, Swarm agent with a HITL pipeline tool, subgraph |
| Old TMS / auto cases | ELITEA-1331, 1344, 1345, 1352, 1354, 1356, 1359, 1361, 1363-1367, 2014, 2443 |
| NG app equivalent | same nodes and panels in the NG editor |
| Spec | [`UJ-PIPELINE-006-hitl-editor-swarm-subgraph.js`](../../specs/pipeline/journeys/UJ-PIPELINE-006-hitl-editor-swarm-subgraph.js) · `./run.sh UJ-PIPELINE-006` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-006 evidence](../../evidence/pipeline/UJ-PIPELINE-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J6 — TMS cases checked (dev = source of truth)
Re-run 2026-12-17/18 (counts and rows from this re-run, see reports/pipeline/2026-12-18-bhargavipatel22.md).
Cases in plan: 15 · Run: 15 · Same: 8 · Differs: 7 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-1331 | No f-string dropdown on `{` in State Modifier and Router fields | `{` typed literally, no dropdown | WORKS | SAME | Re-run 12-18 (run 12181020 step 5): `{` and `{{ project_id }}` typed literally in State Modifier and Router, no dropdown. Dev walk 12-18 same ([j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-5.png)) | none |
| ELITEA-1352 | HITL node menu: Make entrypoint, Delete | Menu with Make/Remove entrypoint and Delete; second HITL deletes cleanly | WORKS | SAME | Dev: no right-click menu (TMS outdated), panel buttons Make Entrypoint / Duplicate node / Delete node; Delete asks confirm and removes the node. NG now the same: Delete removes Gate_copy, no "no YAML form" banner ([j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-1.png), 1-after-delete.png) | #3788 FIXED |
| ELITEA-1354 | HITL YAML reflects all configured fields | input, user_message, three routes, edit_state_key in YAML | WORKS | SAME | Dev YAML: input, user_message fstring, three routes, edit_state_key hitl_edit; NG YAML has the same blocks ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-2.png)) | none |
| ELITEA-1356 | HITL as entry point: run starts at HITL | Run pauses at HITL, message shown, Approve runs the Approve node | WORKS | SAME | Entrypoint badge, run pauses at once, Approve runs node_a on both ([j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-4.png)). Dev node_a then errors on empty content (fixture has no chat_history, not a finding) | none |
| ELITEA-1361 | Flow view and YAML view stay in sync | YAML edit of USER MESSAGE shows in Flow | WORKS | SAME | YAML edit to `Please verify` shows in the Flow panel on both ([j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-3.png)) | none |
| ELITEA-2014 | HITL configuration and router mapping | All sections present, saved, restored after reload | WORKS | DIFFERS | Values persist after Save and reload on both. NG puts Input in a collapsed ADVANCED section (dev: top of panel); icon count differs ([j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-3.png)) | difference noted, not a bug (QA) |
| ELITEA-1344 | Input field clears when type changes from F-String | Field empty after each type change | WORKS | SAME | Dev: type selector sits on USER MESSAGE (TMS outdated); F-String to Fixed keeps text, to Variable clears. NG the same ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-2.png)) | none |
| ELITEA-1345 | Variable type shows a state-variable dropdown | Dropdown active, lists state variables | WORKS | SAME | Dev and NG: Variable shows a Value picker (combobox). Option list not opened on either ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-2.png)) | none |
| ELITEA-1359 | Router mapping collapse/expand keeps values | Values kept after collapse and expand, and after Save | WORKS | SAME | Route values equal after collapse/expand and after Save+reload on both. NG has a collapsible group (extra) ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-2.png), 3.png) | none |
| ELITEA-1363 | Swarm + HITL: Approve / Reject / Edit routes | Three buttons, each choice accepted, branch continues | WORKS | DIFFERS | Dev walk 12-18: Swarm agent pauses, Approve/Edit/Reject buttons shown, run continues (dev Swarm agent only prints a transfer note, as on 12-14). NG chat: "This agent turn requires the current execution path." + Message ID, no reason named, no pause ([j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-7.png), j6-ng-2020-details.png) Control 12-18: refusal follows any agent turn with an application tool (new UI-built 1-HITL pipeline alone works; no-swarm agent with it as tool, and plain agent as tool, are refused); Swarm switch disabled "Not available on this worker"; details show Message ID only, no reason; no toolkit/credential so not #4028 (work/rerun-1217/2020-check.md) | #2020 STILL REPRODUCES (closed 12-17 as fixed); product refusal, reopen candidate (bugs/reopen-candidates.md) |
| ELITEA-1364 | Swarm + HITL: two sequential HITL nodes | Both approvals, pipeline completes | WORKS | DIFFERS | Dev 12-18: first pause Approve/Reject, after Approve a second pause with a button is shown. NG: same generic refusal before the first pause ([j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-8.png)) Control 12-18: refusal follows any agent turn with an application tool (new UI-built 1-HITL pipeline alone works; no-swarm agent with it as tool, and plain agent as tool, are refused); Swarm switch disabled "Not available on this worker"; details show Message ID only, no reason; no toolkit/credential so not #4028 (work/rerun-1217/2020-check.md) | #2020 STILL REPRODUCES (closed 12-17 as fixed); product refusal, reopen candidate (bugs/reopen-candidates.md) |
| ELITEA-1365 | Swarm + HITL in Chat: Approve/Reject buttons | Chat shows buttons, Reject completes | WORKS | DIFFERS | Dev: Chat-page # picker attaches the agent (agent used its own lookup tool, no pause on Chat page; pause seen in agent chat). NG: # picker lists and attaches the agent, send gives the refusal ([j6-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-9.png)) Control 12-18: refusal follows any agent turn with an application tool (new UI-built 1-HITL pipeline alone works; no-swarm agent with it as tool, and plain agent as tool, are refused); Swarm switch disabled "Not available on this worker"; details show Message ID only, no reason; no toolkit/credential so not #4028 (work/rerun-1217/2020-check.md) | #2020 STILL REPRODUCES (closed 12-17 as fixed); product refusal, reopen candidate (bugs/reopen-candidates.md) |
| ELITEA-1366 | Swarm + HITL across LLM models | Same behaviour on three models | WORKS | DIFFERS | Dev: Claude Haiku 5.5 only (PARTLY RUN: GPT and Sonnet variants not run). NG: blocked before any pause, so no model can be varied ([j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-7.png)) Control 12-18: refusal follows any agent turn with an application tool (new UI-built 1-HITL pipeline alone works; no-swarm agent with it as tool, and plain agent as tool, are refused); Swarm switch disabled "Not available on this worker"; details show Message ID only, no reason; no toolkit/credential so not #4028 (work/rerun-1217/2020-check.md) | #2020 STILL REPRODUCES (closed 12-17 as fixed); product refusal, reopen candidate (bugs/reopen-candidates.md) |
| ELITEA-1367 | Swarm + HITL on the Agents page | Buttons shown, Approve completes | WORKS | DIFFERS | Dev: Agents page chat pauses with Approve/Edit/Reject. NG: refusal on the Agents page chat ([j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-7.png)) Control 12-18: refusal follows any agent turn with an application tool (new UI-built 1-HITL pipeline alone works; no-swarm agent with it as tool, and plain agent as tool, are refused); Swarm switch disabled "Not available on this worker"; details show Message ID only, no reason; no toolkit/credential so not #4028 (work/rerun-1217/2020-check.md) | #2020 STILL REPRODUCES (closed 12-17 as fixed); product refusal, reopen candidate (bugs/reopen-candidates.md) |
| ELITEA-2443 | Subgraph state sharing, common variables | Timeline: one collapsed child entry; state shared | WORKS | DIFFERS | Dev 12-18: parent prints state_1=from-parent state_2=11, Run details: Init, one child entry, Show. NG: refusal, parent run never starts ([j6-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-10.png)) Control 12-18: refusal follows any agent turn with an application tool (new UI-built 1-HITL pipeline alone works; no-swarm agent with it as tool, and plain agent as tool, are refused); Swarm switch disabled "Not available on this worker"; details show Message ID only, no reason; no toolkit/credential so not #4028 (work/rerun-1217/2020-check.md) | #2020 STILL REPRODUCES (closed 12-17 as fixed); product refusal, reopen candidate (bugs/reopen-candidates.md) |
| (no ID) | Router: no route matches | Falls back to the default output | WORKS | SAME | Both route to the default node General ([j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-6.png)) | none |
| (no ID) | Router: route to END | Run ends with no node reply | WORKS | DIFFERS | Dev prints a reply bubble `END`; NG shows "Pipeline completed." ([j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-6.png), check D3) | difference noted, not a bug (QA) |
| (no ID) | Decision: no fitting step | Falls back to the default output | WORKS | SAME | Both reach the default node General ([j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-6.png)) | none |

#### J6 — Bugs and existing issues
- Re-run 12-18: [#3788](https://github.com/elitea-ng/elitea-platform/issues/3788) FIXED (D2 not reproduced). [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (closed 12-17 as fixed) STILL REPRODUCES: generic refusal, no reason named (`bugs/reopen-candidates.md`). D3 = minor difference, not a bug (QA).
- Full 7-column table: `work/J6/table.md`.

#### J6 — Extra features in NG and notes (not defects)
- ROUTER MAPPING is a collapsible group in NG; dev lists the three route fields directly.
- NG shows a "Goal / Done when" strip over the HITL card.
- HITL panel: Input field sits in a collapsed ADVANCED section at the bottom (dev: top of the panel) and has 1 info icon (dev: 9)
- Router route to END: dev prints a bubble "END"; NG prints "Pipeline completed." and no bubble
