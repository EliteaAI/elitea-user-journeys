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
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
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
Cases in plan: 15 · Run: 15 · Same: 6 · Differs: 2 · Blocked: 6 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1331 | No f-string dropdown on `{` in State Modifier and Router fields | WORKS | SAME | Router condition and State Modifier Jinja Template: `{`, `{{ project_id }}` typed literally, no dropdown, on both (evidence/j6-dev-1331-router.png, j6-ng-1331-router.png, j6-ng-1331-sm2.png) | none |
| ELITEA-1352 | HITL node menu: Make entrypoint, Delete | TMS OUTDATED: no right-click menu; panel buttons Entrypoint, Duplicate node, Delete node work | DIFFERS | Entrypoint and Duplicate work like dev. Delete of an added HITL node: confirm, then the node stays and a red banner says "nodes[1].transition has no YAML form" (3 of 3, also on a UI-built pipeline). Dev removes it (evidence/j6-ng-1352-add-del.png, j6-dev-1352-add-del.png) | [#3788](https://github.com/elitea-ng/elitea-platform/issues/3788) |
| ELITEA-1354 | HITL YAML reflects all configured fields | TMS OUTDATED: dev YAML has `input: [question]`, `user_message: {type: fstring, value: 'Review: {question}'}`, routes, `edit_state_key: hitl_edit` | SAME | NG YAML has the same blocks (evidence/j6-dev-1354-yaml.png, j6-ng-1354-yaml.png) | none |
| ELITEA-1356 | HITL as entry point: run starts at HITL | WORKS | SAME | Entrypoint badge on HITL, run pauses at once, Approve runs node_a on both (evidence/j6-dev-1356-end.png, j6-ng-1356-hitl-end.png). Dev node_a then fails on empty input (my fixture has no chat_history): not a product finding | none |
| ELITEA-1361 | Flow view and YAML view stay in sync | WORKS | SAME | YAML edit to Fixed `Please verify` shows in the Flow panel on both (evidence/j6-dev-1361-flow.png, j6-ng-1361-flow.png) | none |
| ELITEA-2014 | HITL configuration and router mapping | WORKS | DIFFERS | Values persist after Save and reload on both. NG moves the Input field into a collapsed ADVANCED section at the panel bottom and shows one info icon where dev shows nine (evidence/j6-dev-hitl-panel.png, j6-ng-panel-advanced-open.png) | difference noted, not a bug (QA) |
| ELITEA-1344 | Input field clears when type changes from F-String | TMS OUTDATED: type selector belongs to USER MESSAGE; F-String to Fixed keeps the text, to Variable clears it and shows a Value picker | SAME | NG behaves the same on F-String to Fixed (keeps) and to Variable (clears) (evidence/j6-dev-1344-fixed.png, j6-ng-1344-fixed.png) | none |
| ELITEA-1345 | Variable type shows a state-variable dropdown | TMS OUTDATED: Variable on USER MESSAGE shows a Value picker; options list not opened on dev | PARTLY RUN: Variable shows the Value picker; options list not opened | Picker appears on both after the switch; the option list was not read on either (evidence/j6-dev-1345-variable.png, j6-ng-1345-variable.png) | none |
| ELITEA-1359 | Router mapping collapse/expand keeps values | TMS OUTDATED: dev has no collapsible ROUTER MAPPING group; the three route fields persist after Save and reopen | SAME | Route values persist after save and reload on both. NG adds a collapsible ROUTER MAPPING group; values return after expand (extra, see notes.md) (evidence/j6-ng-1359.png) | none |
| ELITEA-1363 | Swarm + HITL: Approve / Reject / Edit routes | PARTLY RUN: pause, three buttons, Approve and Reject accepted; Swarm agent printed only a transfer confirmation, Edit not run | KNOWN BLOCKER #2020 | NG chat: "This agent turn requires the current execution path." before any pause (evidence/j6-ng-1363-swarm-sent.png, j6-dev-1363-paused.png) | [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (open) |
| ELITEA-1364 | Swarm + HITL: two sequential HITL nodes | PARTLY RUN: first pause with Approve/Reject, run reached DONE after two Approve clicks; the second pause was not captured on its own | KNOWN BLOCKER #2020 | Same NG message, no pause (evidence/j6-ng-1364-swarm-two-1.png, j6-dev-1364-end.png) | [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (open) |
| ELITEA-1365 | Swarm + HITL in Chat: Approve/Reject buttons | PARTLY RUN: Chat-page `#` picker attaches the agent (chip shown); the pipeline was not called (agent used a builder lookup tool), so no HITL pause on the Chat page. Pause and buttons seen in the agent's own test chat | KNOWN BLOCKER #2020 | Picker works on NG too (agent attached). Send gives "This agent turn requires the current execution path." before any pause (evidence/j6-ng-1365-run.png, j6-dev-1365-end.png) | [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (open) |
| ELITEA-1366 | Swarm + HITL across LLM models | PARTLY RUN: Claude Haiku 5.5 only; GPT and Sonnet variants not run | KNOWN BLOCKER #2020 | Blocked before the pause on NG (evidence/j6-ng-1363-swarm-sent.png) | [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (open) |
| ELITEA-1367 | Swarm + HITL on the Agents page | WORKS | KNOWN BLOCKER #2020 | NG message "This agent turn requires the current execution path." (evidence/j6-ng-1367-swarm-1.png, j6-dev-1363-approve.png) | [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (open) |
| ELITEA-2443 | Subgraph state sharing, common variables | WORKS | KNOWN BLOCKER #2020 | Dev: child `state_2` 1 to 11 seen by parent; timeline Init, one child entry, Show. NG: same blocker message, no run (evidence/j6-dev-2443-rundetails.png, j6-ng-2443-end.png) | [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (open) |
| (no ID) | Router: no route matches | WORKS | SAME | Both go to the default node `General` (evidence/j6-dev-2440-nomatch.png, j6-ng-2440-nomatch.png). Dev General node then fails on empty content (my fixture lacks chat_history) | none |
| (no ID) | Router: route to END | WORKS | DIFFERS | Dev shows a reply bubble with the text `END`; NG shows "Pipeline completed." (evidence/j6-dev-2441-toend.png, j6-ng-2441-toend.png) | difference noted, not a bug (QA) |
| (no ID) | Decision: no fitting step | WORKS | SAME | Both reach the default node `General` (evidence/j6-dev-2442-decnofit.png, j6-ng-2442-decnofit.png) | none |

#### J6 — Bugs and existing issues
- Re-run 12-18: [#3788](https://github.com/elitea-ng/elitea-platform/issues/3788) FIXED (D2 not reproduced). [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (closed 12-17 as fixed) STILL REPRODUCES: generic refusal, no reason named (`bugs/reopen-candidates.md`). D3 = minor difference, not a bug (QA).
- Full 7-column table: `work/J6/table.md`.

#### J6 — Extra features in NG and notes (not defects)
- ROUTER MAPPING is a collapsible group in NG; dev lists the three route fields directly.
- NG shows a "Goal / Done when" strip over the HITL card.
- HITL panel: Input field sits in a collapsed ADVANCED section at the bottom (dev: top of the panel) and has 1 info icon (dev: 9)
- Router route to END: dev prints a bubble "END"; NG prints "Pipeline completed." and no bubble

#### J6 fixtures
toolkit pipeline as a tool of a Swarm agent (no external account). Dev 375: pipelines 101-108, 120(two), 121; agents 109, 120, 122. NG 20: pipelines 146-153, 162/163 (UI-built, 162 is a double-save duplicate), 171; agents 154, 167. Re-run 12-18 NG: `QA5-J6-*-12181020` (hitl 913, notentry 914, nomatch, toend, decnofit, child, parent, two, swarm, swarm2) in a private project; dev reused 101-122.
