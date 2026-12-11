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
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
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

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a Router pipeline and a Decision pipeline over the API | same over the old API, both pipelines exist | both fixtures exist | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-0.png) |
| 1 | Open the Router pipeline | Flow shows the Router node joined to Refund and General | canvas shows the Route node (Router) joined to Refund and General, plus End | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-1.png) |
| 2 | Chat: "I want a refund for my order" | Refund node runs, reply `Ref: QA5-OLD-REFUND` ([j3-old-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j3-old-2.png)) | reply carries `Ref: QA5-<RUN>-REFUND` only | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-2.png), `j3-2-reply.png` |
| 3 | Chat: "What are your opening hours?" | General (default route) runs, reply `…-GENERAL` ([j3-old-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j3-old-3.png)) | reply carries `…-GENERAL` only (default route) | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-3.png), `j3-3-reply.png` |
| 4 | Open the Decision pipeline | Flow shows Pick (Decision) joined to Billing and Support | canvas shows Pick (Decision) joined to Billing and Support, plus End | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-4.png) |
| 5 | Chat: "I was charged twice on my invoice this month" | Pick then Billing, reply `…-BILLING`; Run details lists both nodes ([j3-old-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j3-old-5.png)) | reply carries `…-BILLING` only | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-5.png), `j3-5-reply.png` |
| 6 | Chat: "How do I reset my password?" | Pick then Support, reply `…-SUPPORT` ([j3-old-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j3-old-6.png)) | reply carries `…-SUPPORT` only | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-6.png), `j3-6-reply.png` |

#### J3 — TMS cases checked (dev = source of truth)
9 cases run in this round: 7 same, 2 differ, 0 blocked by an existing issue.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2033 | Router node configuration | WORKS | DIFFERS | Same fields and values. Dev shows full node cards; NG hides the card text at the default zoom. New node is `Router_1` (dev `Router 1`) | none (see notes) |
| ELITEA-2034 | Decision node configuration | WORKS | DIFFERS | NG panel has no Default output field (dev has one). NG calls "Decision criteria" "Description". Both handles are on the card | [#3540](https://github.com/elitea-ng/elitea-platform/issues/3540) |
| ELITEA-2016 | Decision routes to the right branch | WORKS | SAME | Billing text goes to Billing, other text to Support, on both | none |
| (no ID) | Router routes to the right branch ("refund" / default) | WORKS | SAME | Only the right marker in the reply | none |
| ELITEA-2030 | Add Node menu: list, add LLM, Escape closes | WORKS | SAME | Menu opens, Escape adds no node, LLM is added and its panel opens on both. NG lists 13 types, dev 9; the case lists 11 incl. Custom, neither has Custom. LLM panel layout differs | none (see notes) |
| ELITEA-2031 | Edge creation between nodes | WORKS | SAME | Dragging from a node's Output to General's Input draws an edge on both. Transition field and save/reload not checked | none |
| ELITEA-2032 | Edge deletion | WORKS | SAME | Click edge, Delete key, confirm: edge removed on both. Dev dialog text has an empty node name; NG text is "delete the selected edge". Save/reload not checked | none |
| ELITEA-1331 | `{` in Router condition shows no dropdown | WORKS | SAME | Router condition: `{` typed literally, no dropdown, on both. State Modifier steps 1-2 not run | none |
| (no ID) | Router: edit condition and save | WORKS | SAME | New condition saved; NG shows it again after re-selecting the node; dev API holds the new condition | none |

#### J3 — Extra features in NG and notes (not defects)
- Add Node menu also offers Aggregate, Map, Parallel and SplitOut (dev has 9 types, NG 13).
- The NG LLM node panel puts Toolkits, System, Task and Chat history in the Basic part and adds Interrupt before / after in Advanced.
- Deleting an edge asks "Are you sure to delete the selected edge?" in NG. Dev asks "delete the  node?" with an empty name.
- Cosmetic: new node ids are `Router_1` / `LLM_1` in NG, `Router 1` / `LLM 1` in dev.
- Router, Decision and LLM node cards show only name and type when the Flow opens at the default zoom in NG; dev shows the condition, route count and prompt text on the card. The text appears after zooming in. Design difference, not filed.
- Delete-edge dialog text differs (dev shows an empty node name, NG says "delete the selected edge"). Cosmetic.
