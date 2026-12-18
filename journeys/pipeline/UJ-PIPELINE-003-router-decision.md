---
id: "UJ-PIPELINE-003"
title: "Branch the flow with Router and Decision nodes"
priority: "1"
area: "pipeline"
feature: "pipelines"
round_journey: "J3"
spec: "specs/pipeline/journeys/UJ-PIPELINE-003-router-decision.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1331, 2016, 2030-2034"
written: "2026-12-18 bhargavipatel22"
report: "reports/pipeline/2026-12-18-bhargavipatel22.md"
---

# UJ-PIPELINE-003 — Branch the flow with Router and Decision nodes

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Branch the flow with Router and Decision nodes |
| Old app path | Router / Decision nodes, Test Pipeline |
| Old TMS / auto cases | ELITEA-1331, 2016, 2030-2034 |
| NG app equivalent | same nodes in the NG editor |
| Spec | [`UJ-PIPELINE-003-router-decision.js`](../../specs/pipeline/journeys/UJ-PIPELINE-003-router-decision.js) · `./run.sh UJ-PIPELINE-003` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-003 evidence](../../evidence/pipeline/UJ-PIPELINE-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

Env note: run in the QA user's **Private project (id 20)** on demo.elitea.ai, because the account gets 403 on a private project. Model: Claude Haiku 5.5 (published in the shared project).

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a Router pipeline and a Decision pipeline over the API | not observed | both fixtures exist | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-0.png) |
| 1 | Open the Router pipeline | not observed | canvas shows the Route node (Router) joined to Refund and General, plus End | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-1.png) |
| 2 | Chat: "I want a refund for my order" | not observed | reply carries `Ref: QA5-<RUN>-REFUND` only | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-2.png), `j3-2-reply.png` |
| 3 | Chat: "What are your opening hours?" | not observed | reply carries `…-GENERAL` only (default route) | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-3.png), `j3-3-reply.png` |
| 4 | Open the Decision pipeline | not observed | canvas shows Pick (Decision) joined to Billing and Support, plus End | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-4.png) |
| 5 | Chat: "I was charged twice on my invoice this month" | not observed | reply carries `…-BILLING` only | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-5.png), `j3-5-reply.png` |
| 6 | Chat: "How do I reset my password?" | not observed | reply carries `…-SUPPORT` only | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-6.png), `j3-6-reply.png` |

Second pass 2026-12-10 (cases 2030-2032, 1331, edit and save, no-match, route to END, Decision with no fit): see `work/J3-table.md`. Dev chat runs for the last three did not start.

**Re-run 2026-12-18** (spec run `12180108`, verdict KNOWN, [j3-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-KNOWN.webm), run 9 of the journey, cap raised by QA): steps 7-12 added.

| Step | Action (UI) | Old app — observed | New app — expected | New evidence file |
|---|---|---|---|---|
| 7 | Open Route: Router panel; reload | Condition, Routes, Input, Default output ([j3-rr-dev-router-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-router-panel.png)) | all four fields, values restored after reload (TMS 2033) | [j3-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-7.png) |
| 8 | Open Pick: Decision panel | Decision criteria, Decision outputs, Default output ([j3-rr-dev-decision-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-decision-panel.png)) | same fields (TMS 2034); check tagged D2 (#3540) | [j3-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-8.png) |
| 9 | + Node menu, Escape, add LLM | 9 types incl. Code ([j3-rr-dev-addmenu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-addmenu.png)) | list incl. Code, Escape closes, LLM added (TMS 2030); Code check tagged D3 | [j3-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-9.png) |
| 10 | Draw Refund to General, save, reload | edge persists (6 edges) | edge `xy-edge__Refund---General` persists (TMS 2031) | [j3-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-10.png) |
| 11 | Select that edge, Delete, confirm, save, reload | edge gone after reload (5) | edge gone after reload (TMS 2032) | [j3-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-11.png) |
| 12 | Type `{` in the Router condition | no dropdown ([j3-rr-dev-1331-router-brace.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-1331-router-brace.png)) | no dropdown (TMS 1331) | [j3-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-12.png) |

Result: steps 0-8 and 10-12 PASS. D2 (#3540 Decision no Default output): not reproduced = FIXED. D3 (Add node menu has no Code): reproduces, draft `bugs/BUG-rr3-1-add-node-menu-has-no-code-entry.md`. Table: `work/J3/table.md`.

Control run for J3: not needed, since there was no failure to explain. A first run (try 1) FAILed on a wrong spec expectation (3 nodes, but the canvas also draws an End node).

#### J3 — TMS cases checked (dev = source of truth)
Re-run 2026-12-17/18 (counts and rows from this re-run, see reports/pipeline/2026-12-18-bhargavipatel22.md).
Cases in plan: 7 · Run: 7 · Same: 6 · Differs: 1 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2033 | Router node configuration | panel has Condition, Routes, Input, Default output; values restored after reload; edges to targets · dev: Condition, Routes, Input and Default output present ([j3-rr-dev-router-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-router-panel.png)) | WORKS | SAME | none: Condition, Routes chips, Default output restored after reload, edges to both routes (j3-7.png). Dev shows full node cards, NG shows name and type at default zoom (cosmetic, unchanged) | none |
| ELITEA-2034 | Decision node configuration | Input, description, decision outputs, both output handles · dev: Decision criteria, Decision outputs, Default output ([j3-rr-dev-decision-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-decision-panel.png)) | WORKS | SAME | none: Decision criteria, Decision outputs and Default output are all present now (j3-8.png) | [#3540](https://github.com/elitea-ng/elitea-platform/issues/3540) FIXED |
| ELITEA-2016 | Decision routes to the right branch | billing text goes to Billing, other text to Support · dev: invoice text gives Ref: QA5-OLD-BILLING ([j3-rr-dev-2016-billing.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-2016-billing.png)); Support route seen on dev 12-10 | WORKS | SAME | none: Billing marker for the invoice text, Support marker for the password text, no other marker (j3-5.png, j3-6.png) | none |
| ELITEA-2030 | Add node menu: list, Escape closes, LLM adds a node | menu lists Agent, Code, Custom, Decision, HITL, LLM, MCP, Printer, Router, State modifier, Toolkit; Escape closes; LLM node added with its panel open · dev: 9 types incl. Code, no Custom ([j3-rr-dev-addmenu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-addmenu.png)); TMS OUTDATED on Custom | WORKS | DIFFERS | NG menu has no Code (15 entries: no Code, plus extras Aggregate, DB, HTTP Request, Map, Parallel, SplitOut). Escape closes it and LLM is added with its panel (j3-9.png) | BUG-rr3-1-add-node-menu-has-no-code-entry.md |
| ELITEA-2031 | Edge creation between nodes | drag from a node's output to another node; edge persists after save and reload · dev: edge added, persists after Save and reload (6 edges) | WORKS | SAME | none: Refund to General drawn, saved, still there after reload (j3-10.png). Checked on an existing node pair: a node added in the same session landed on empty canvas in 2 of 4 runs (spec note, not a product verdict) | none |
| ELITEA-2032 | Edge deletion | select edge, delete, confirm; gone after save and reload · dev: delete asks "delete the  node?", edge gone after Save and reload (5 edges); dev Save stays disabled after deleting an original edge | WORKS | SAME | none: edge removed, dialog "delete the selected edge", gone after save and reload (j3-11.png). Dialog text differs (dev shows an empty node name): cosmetic | none |
| ELITEA-1331 | `{` in the Router condition shows no dropdown | no variable dropdown, brace typed literally · dev: brace typed literally, no dropdown ([j3-rr-dev-1331-router-brace.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-rr-dev-1331-router-brace.png)) | WORKS | SAME | none (j3-12.png). State Modifier steps 1-2 of the case are covered by J2 | none |

#### J3 — Extra features in NG and notes (not defects)
- Add Node menu also offers Aggregate, Map, Parallel and SplitOut (dev has 9 types, NG 13).
- The NG LLM node panel puts Toolkits, System, Task and Chat history in the Basic part and adds Interrupt before / after in Advanced.
- Deleting an edge asks "Are you sure to delete the selected edge?" in NG. Dev asks "delete the  node?" with an empty name.
- Cosmetic: new node ids are `Router_1` / `LLM_1` in NG, `Router 1` / `LLM 1` in dev.
- Router, Decision and LLM node cards show only name and type when the Flow opens at the default zoom in NG; dev shows the condition, route count and prompt text on the card. The text appears after zooming in. Design difference, not filed.
- Delete-edge dialog text differs (dev shows an empty node name, NG says "delete the selected edge"). Cosmetic.
