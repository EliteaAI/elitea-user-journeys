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
written: "2026-12-18 bhargavipatel22"
report: "reports/pipeline/2026-12-18-bhargavipatel22.md"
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

Re-run 2026-12-18: run `12180017` PASS (NG, a private project). Dev walk 2026-12-17/18: paused bar + Run details chip, no Stop; Approve/Edit/Reject markers as before. Other TMS cases: `specs/ctrl-j4-runtime.js`, `ctrl-j4-editor.js`, `ctrl-j4-swarm.js` (KNOWN: #3544/#3894, #2020, #3790). Table: work/J4/table.md. Fixtures: NG pipeline QA5-pj4-hitl-12180017 (id 721).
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
Re-run 2026-12-17/18 (counts and rows from this re-run, see reports/pipeline/2026-12-18-bhargavipatel22.md).
Cases in plan: 30 · Run: 30 · Same: 16 · Differs: 13 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-1339 | Pending HITL notification while paused, clears after decision | bell/marker while paused, cleared after decision | WORKS | DIFFERS | Dev: 'Pipeline paused' bar + Run details chip. NG: 'Pipeline paused' bar and 'Needs your input' marker, but no run chip (cleared after decision: yes, j4 step 3) | #3544 → follow-up #3894 (open) |
| ELITEA-1340 | HITL node in palette, 3 route handles on card, config panel | HITL in menu; card with Approve/Edit/Reject handles; panel sections | WORKS | DIFFERS | Menu + panel sections same; NG card shows only name/type, no Approve/Edit/Reject handles; Input field sits under ADVANCED (dev: top) | none (minor difference, not a bug) |
| ELITEA-1341 | Full run through Approve, Edit, Reject | each route runs its own branch | WORKS | SAME | j4 PASS run 12180017: pause card, 3 buttons, only own marker per route | none |
| ELITEA-1342 | Approve and Reject routes only | no Edit; each route runs | WORKS | SAME | ctrl-j4-runtime step 1 ok | none |
| ELITEA-1343 | Reject route only | only Reject active | WORKS | SAME | ctrl-j4-runtime step 2 ok | none |
| ELITEA-1344 | Input clears when type changes away from F-String | old text gone | WORKS | DIFFERS | Dev: text kept when switching F-String to Fixed, cleared on Variable (TMS partly outdated). NG clears on Fixed too (matches TMS) | none (NG matches TMS; minor, not a bug) |
| ELITEA-1345 | Variable type opens state-variable dropdown | dropdown listing state variables | WORKS | SAME | dev: 9 comboboxes after Variable; NG dropdown shown | none |
| ELITEA-1346 | State kept across browser refresh while paused | pause + buttons survive refresh | WORKS | DIFFERS | Dev loses the pause on refresh (Approve count 0); NG keeps it and Approve resumes (NG better than dev) | none (NG better than dev, not a bug) |
| ELITEA-1347 | F-string USER MESSAGE interpolates state | no raw braces | WORKS | SAME | 'Review: Test document' | none |
| ELITEA-1348 | Fixed USER MESSAGE verbatim | same text for 2 inputs | WORKS | SAME | ctrl-j4-runtime step 4 ok | none |
| ELITEA-1349 | USER MESSAGE type options | F-String, Variable, Fixed | WORKS | SAME | same 3 options | none |
| ELITEA-1350 | EDIT STATE KEY stores reviewer feedback | feedback reaches state | WORKS | SAME | j4 step 4: reply repeats typed text | none |
| ELITEA-1351 | End absent from Edit route menu | no END on Edit, END on Approve/Reject | WORKS | SAME | Edit [LLM_1, LLM_2]; Approve has END (dev same) | none |
| ELITEA-1352 | Context menu Make entrypoint / Delete | options present, entrypoint badge | WORKS | SAME | Panel footer Make Entrypoint, Duplicate, Delete on both; badge after Make (Delete click not run) | none |
| ELITEA-1353 | Run details: state before/after decision | Before/After state, decision recorded | WORKS | PARTLY RUN: no run details while paused (#3544); after-run details not reachable (#2020 refusal, see 2020-check.md) | Dev: Run 1 details after run shows Before/After state. NG details after a finished run not captured · #2020 check 12-18 (work/rerun-1217/2020-check.md): NG refuses any agent turn with an application tool (pipeline/agent) attached; plain agent and pipeline alone work; Swarm switch 'Not available on this worker'; not #4028 | #3544 → follow-up #3894 (open) |
| ELITEA-1354 | HITL node YAML reflects all fields | type hitl, routes, edit_state_key, user_message | WORKS | SAME | NG YAML has all fields (whole doc read) | none |
| ELITEA-1355 | State passes through the HITL node | downstream gets input | WORKS | SAME | j4 step 3 reply has Approve marker + input text | none |
| ELITEA-1356 | HITL as entry point | badge, run starts at HITL | WORKS | SAME | Entrypoint badge on NG card; j4 pipeline starts at Review | none |
| ELITEA-1357 | Multiple HITL nodes in one run | 2 pauses, Reject2 runs | WORKS | DIFFERS | Both pauses shown, but the Reject on the second is refused: 'This agent turn requires the current execution path.' + Message ID, no reason named (dev runs Rejected2). Run details after the run: not captured: the #2020 refusal stops multi-turn runs · #2020 check 12-18 (work/rerun-1217/2020-check.md): NG refuses any agent turn with an application tool (pipeline/agent) attached; plain agent and pipeline alone work; Swarm switch 'Not available on this worker'; not #4028 | #2020 STILL REPRODUCES (closed) → bugs/reopen-candidates.md |
| ELITEA-1358 | HITL defaults and layout when first added | sensible defaults, clean layout | WORKS | SAME | sections USER MESSAGE, ROUTER MAPPING, Edit state key, ADVANCED; defaults Fixed/None/END | none |
| ELITEA-1359 | Router mapping kept after collapse/expand | values kept | WORKS | SAME | LLM_1/LLM_2 kept | none |
| ELITEA-1360 | Run chip In progress + Stop while paused | In progress + Stop | TMS OUTDATED: dev shows 'Pipeline paused' bar + 'Run N details' chip, no Stop button | DIFFERS | NG: bar yes, no 'Run N details' chip, no Stop | #3544 → follow-up #3894 (open) |
| ELITEA-1361 | Flow and YAML views stay in sync | YAML edit shows in Flow | WORKS | SAME | 'Please verify' appears in Flow on both | none |
| ELITEA-1362 | Tooltip text on HITL panel info icons | tooltips with real text | WORKS | DIFFERS | Dev 9 info icons with tooltips, NG 3 (was 1 on 12-10); tooltips have real text | none (minor, partly improved) |
| ELITEA-1363 | Swarm + HITL: all routes | 3 buttons, each route works | WORKS | DIFFERS | Dev: pause + 3 buttons through Swarm agent, Approve branch runs. NG: turn refused with generic text before any pause (Message ID shown, no reason) · #2020 check 12-18 (work/rerun-1217/2020-check.md): NG refuses any agent turn with an application tool (pipeline/agent) attached; plain agent and pipeline alone work; Swarm switch 'Not available on this worker'; not #4028 | #2020 STILL REPRODUCES (closed) → bugs/reopen-candidates.md |
| ELITEA-1364 | Swarm + HITL: sequential HITL nodes | both pauses approved | PARTLY RUN: Swarm agent + single-HITL pipeline: pause and 3 buttons work. Two-HITL pipeline through a Swarm agent not run on dev (J6 table 1364 records a second pause on dev 12-18) | DIFFERS | NG refused before the first pause: "This agent turn requires the current execution path." + Message ID, no reason named · #2020 check 12-18 (work/rerun-1217/2020-check.md): NG refuses any agent turn with an application tool (pipeline/agent) attached; plain agent and pipeline alone work; Swarm switch 'Not available on this worker'; not #4028 | #2020 STILL REPRODUCES (closed) → bugs/reopen-candidates.md |
| ELITEA-1365 | Swarm chat shows Approve/Reject | buttons, Reject completes | WORKS | DIFFERS | same refusal · #2020 check 12-18 (work/rerun-1217/2020-check.md): NG refuses any agent turn with an application tool (pipeline/agent) attached; plain agent and pipeline alone work; Swarm switch 'Not available on this worker'; not #4028 | #2020 STILL REPRODUCES (closed) → bugs/reopen-candidates.md |
| ELITEA-1366 | Swarm + HITL across LLM models | same behaviour per model | PARTLY RUN: Haiku 5.5 and Sonnet 5.5 on the agent work; the pipeline's own nodes stayed on Haiku (its model is set in the pipeline version, not in the test panel); GPT variants not run | DIFFERS | Dev 12-18 MANUAL ([rr-j4-1366-sonnet-paused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j4-1366-sonnet-paused.png), rr-j4-1366-sonnet-approved.png): agent on Sonnet 5.5 pauses, shows Approve/Edit/Reject, Approve runs the Approved branch (marker QA5-12091951-APPROVE). NG: refusal comes before any pause (seen with GPT-5.6-Terra, ctrl-j4-swarm-1.png); no pause, so the model cannot be compared. Not retried on a second NG model · #2020 check 12-18 (work/rerun-1217/2020-check.md): NG refuses any agent turn with an application tool (pipeline/agent) attached; plain agent and pipeline alone work; Swarm switch 'Not available on this worker'; not #4028 | #2020 STILL REPRODUCES (closed) → bugs/reopen-candidates.md |
| ELITEA-1367 | Swarm agent: Approve resumes | pause, Approve completes | WORKS | DIFFERS | same refusal · #2020 check 12-18 (work/rerun-1217/2020-check.md): NG refuses any agent turn with an application tool (pipeline/agent) attached; plain agent and pipeline alone work; Swarm switch 'Not available on this worker'; not #4028 | #2020 STILL REPRODUCES (closed) → bugs/reopen-candidates.md |
| ELITEA-2014 | HITL configuration and router mapping persist | all fields restored after save+reload | WORKS | DIFFERS | Routes and edit state key persist on both. NG leaves Save and Discard enabled after saving, dev disables them (ctrl-j4-editor step 5, run 12180107, tagged D6) | #3790 STILL REPRODUCES (closed) → bugs/reopen-candidates.md |

#### J4 — Extra features in NG and notes (not defects)
- Add Node menu also offers Aggregate, Map, Parallel and SplitOut (old app: Agent, MCP, Code, Printer, Decision, Router, Human-in-the-loop, State modifier, LLM, Toolkit).
- A paused HITL run survives a browser refresh and Approve still resumes it (old app: the test panel is empty after refresh).
- A "Goal / Done when" strip sits above the HITL card in the chat.
- The HITL node panel has one info (i) tooltip in NG and nine on dev (Trigger, Input, User message, Type, Approve, Edit, Edit state key, Reject). Minor, not filed.
- Swarm Mode + HITL (TMS 1363-1367) cannot be checked on NG: the Swarm agent chat fails with the open issue #2020.
