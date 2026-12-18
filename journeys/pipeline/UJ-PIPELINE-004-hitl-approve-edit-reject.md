---
id: "UJ-PIPELINE-004"
title: "Pause for a human: HITL approve / edit / reject"
priority: "1"
area: "pipeline"
feature: "pipelines"
round_journey: "J4"
spec: "specs/pipeline/journeys/UJ-PIPELINE-004-hitl-approve-edit-reject.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1339-1351, 1353, 1355, 1357, 1359, 1360, 1362, 1363-1367"
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
---

# UJ-PIPELINE-004 — Pause for a human: HITL approve / edit / reject

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Pause for a human: HITL approve / edit / reject |
| Old app path | HITL node, paused chat card |
| Old TMS / auto cases | ELITEA-1339-1351, 1353, 1355, 1357, 1359, 1360, 1362, 1363-1367 |
| NG app equivalent | HITL node, paused chat card |
| Spec | [`UJ-PIPELINE-004-hitl-approve-edit-reject.js`](../../specs/pipeline/journeys/UJ-PIPELINE-004-hitl-approve-edit-reject.js) · `./run.sh UJ-PIPELINE-004` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-004 evidence](../../evidence/pipeline/UJ-PIPELINE-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

Re-run 2026-12-18: run `12180017` PASS (NG, a private project). Dev walk 2026-12-17/18 on QA5-J4-R-dev-hitl (206): paused bar + Run details chip, no Stop; Approve/Edit/Reject markers as before. Other TMS cases: `specs/ctrl-j4-runtime.js`, `ctrl-j4-editor.js`, `ctrl-j4-swarm.js` (KNOWN: #3544/#3894, #2020, #3790). Table: work/J4/table.md. Fixtures: NG pipeline QA5-pj4-hitl-12180017 (id 721).
Env note: NG run in the QA user's **Private project (id 20)** on demo.elitea.ai, because the account gets 403 on a private project. Model: Claude Haiku 5.5.
Old-app quirk: the first message sent from the test panel showed no chat text (the HITL card only appeared after I reloaded the page and sent again). Seen once, not isolated.

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a HITL pipeline over the API | seeded over the old API | fixture exists | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-0.png) |
| 1 | Open the pipeline | canvas: Review node "Human-in-the-loop" + 3 LLM nodes ([j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j4-1.png)) | canvas shows Review, Approved, Edited, Rejected plus End; Review is a HITL node with 3 edges | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-1.png) |
| 2 | Chat: "Refund order 1042 for 30 EUR" | paused card with the 3 buttons ([j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j4-3.png)) | card shows `Review: Refund order 1042…`, Approve/Edit/Reject, no branch marker yet | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-2.png) |
| 3 | Click Approve | `(Approved)` runs, `…-APPROVE` ([j4-4-approve.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j4-4-approve.png)) | reply carries `…-APPROVE` only | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-3.png), `j4-3-reply.png` |
| 4 | New run, click Edit, type feedback, Submit Edit | `(Edited)` runs, `…-EDIT` + typed text ([j4-5-edit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j4-5-edit.png)) | reply carries `…-EDIT` and the typed text | [j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-4.png), `j4-4-reply.png` |
| 5 | New run, click Reject | `(Rejected)` runs, `…-REJECT` ([j4-6-reject.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j4-6-reject.png)) | reply carries `…-REJECT` only | [j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-5.png), `j4-5-reply.png` |

Control run for J4: not needed, no failure to explain. Two earlier NG runs FAILed with no product result (see REPORT §Corrected along the way).

#### J4 — TMS cases checked (dev = source of truth)
20 cases run in this round: 16 same, 3 differ, 1 blocked by an existing issue.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| 1340 | HITL node in palette and on canvas | WORKS | SAME | HITL in Add Node menu, panel has message/routes/edit key. (first pass) | none |
| 1341 | Full run through Approve, Edit, Reject | WORKS | SAME | Full run through all three routes (first pass, run 12091949) | none |
| 1355 | State passes through the HITL node | WORKS | SAME | first pass | none |
| 1339 | Pending HITL notification while paused | WORKS | SAME | first pass | none |
| 1353 | Run details: HITL state before and after | WORKS | SAME | first pass | none |
| 1342 | Approve and Reject routes only | WORKS | SAME | Approve+Reject only, no Edit; each runs its branch | none |
| 1343 | Reject route only | WORKS | SAME | Reject only | none |
| 1346 | State kept across browser refresh while paused | WORKS (pause lost on refresh) | SAME+ | NG keeps the pause after refresh and Approve resumes (extra) | none (see notes) |
| 1347 | F-String user message interpolates state | WORKS | SAME | `Review: Test document`, no raw braces | none |
| 1348 | Fixed user message shown verbatim | WORKS | SAME | fixed message verbatim | none |
| 1357 | Two HITL nodes in one run | WORKS | SAME | two HITL pauses in sequence, fresh buttons | none |
| 1360 | Run chip in progress and Stop during a pause | WORKS | DIFFERS | Dev: "Run N details" chip + paused bar. NG: only "Needs your input", no In progress, no Stop | No run details while HITL is paused |
| 1340/1358 card (canvas handles) | Card handles on the canvas | WORKS (Approve/Edit/Reject handles on card) | DIFFERS | NG card shows only name/type at default zoom | none (see notes) |
| 1349 | User message type dropdown options | WORKS | SAME | type options F-String/Variable/Fixed | none |
| 1344 | Input clears when type changes from F-String | WORKS | SAME | old text gone after type switch (NG run; dev only type list read) | none |
| 1345 | Variable type opens the state-variable dropdown | WORKS | SAME | Variable shows state-variable dropdown | none |
| 1362 | Field tooltips on the HITL panel | WORKS | DIFFERS | NG 1 ⓘ icon, dev 9 | none (see notes) |
| 1351 | End node absent from the Edit route menu | WORKS | SAME | Edit route has no END, Approve route has END | none |
| 1350 | Edit state key stores reviewer feedback | WORKS | SAME | edit state key stored; Edit run in first pass | none |
| 1363–1367 | Swarm Mode + HITL | pause + 3 buttons WORK through Swarm agent; branch after Approve inconclusive (model called transfer_to_main_agent) | BLOCKED | NG Swarm agent chat fails: "This agent turn requires the current execution path" before any pause | existing #2020 |

#### J4 — Extra features in NG and notes (not defects)
- Add Node menu also offers Aggregate, Map, Parallel and SplitOut (old app: Agent, MCP, Code, Printer, Decision, Router, Human-in-the-loop, State modifier, LLM, Toolkit).
- A paused HITL run survives a browser refresh and Approve still resumes it (old app: the test panel is empty after refresh).
- A "Goal / Done when" strip sits above the HITL card in the chat.
- The HITL node panel has one info (i) tooltip in NG and nine on dev (Trigger, Input, User message, Type, Approve, Edit, Edit state key, Reject). Minor, not filed.
- Swarm Mode + HITL (TMS 1363-1367) cannot be checked on NG: the Swarm agent chat fails with the open issue #2020.

#### J4 fixtures
| Fixture | Kind | Marker | Id |
|---|---|---|---|
| `QA5-pj4-hitl-12091949` (NG, a private project, last run) | pipeline | `Ref: QA5-12091949-APPROVE/-EDIT/-REJECT` | 10 |
| `QA5-pj4-hitl-12091942` (NG, a private project, failed run 1, left in place) | pipeline | — | 8 |
| `QA5-pj4-old-hitl-12091951` (dev, the QA's own project) | pipeline | `Ref: QA5-12091951-APPROVE/-EDIT/-REJECT` | 54 |
