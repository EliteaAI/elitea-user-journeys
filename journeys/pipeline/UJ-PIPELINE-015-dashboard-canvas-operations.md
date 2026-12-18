---
id: "UJ-PIPELINE-015"
title: "Find pipelines on the dashboard and edit nodes and edges on the canvas"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J15"
spec: "specs/pipeline/journeys/UJ-PIPELINE-015-dashboard-canvas-operations.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0855, 2013, 2018, 2023-2025, 2030-2032, 2049, 2057, 2060, 2061, 4719"
written: "2026-12-18 bhargavipatel22"
report: "reports/pipeline/2026-12-18-bhargavipatel22.md"
---

# UJ-PIPELINE-015 — Find pipelines on the dashboard and edit nodes and edges on the canvas

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Find pipelines on the dashboard and edit nodes and edges on the canvas |
| Old app path | Pipelines dashboard (cards, table, search, tags, pin), canvas node and edge edits |
| Old TMS / auto cases | ELITEA-0855, 2013, 2018, 2023-2025, 2030-2032, 2049, 2057, 2060, 2061, 4719 |
| NG app equivalent | Pipelines dashboard and canvas |
| Spec | [`UJ-PIPELINE-015-dashboard-canvas-operations.js`](../../specs/pipeline/journeys/UJ-PIPELINE-015-dashboard-canvas-operations.js) · `./run.sh UJ-PIPELINE-015` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-015 evidence](../../evidence/pipeline/UJ-PIPELINE-015.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J15 — TMS cases checked (dev = source of truth)
Re-run 2026-12-17/18 (counts and rows from this re-run, see reports/pipeline/2026-12-18-bhargavipatel22.md).
Cases in plan: 14 · Run: 14 · Same: 5 · Differs: 9 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2023 | Dashboard Search | typing filters the list; no match shows empty state | WORKS | DIFFERS | NG filters while typing, empty state "Nothing found"; search box in a right panel | none (minor difference, not a bug) |
| ELITEA-2024 | View toggle | toggle cards and table | WORKS | DIFFERS | table columns Status / Folder instead of Actions | none (minor difference, not a bug) |
| ELITEA-2025 | Pin to Top | pinned card moves to top | WORKS | SAME | none (dev walk 12-18: pinned card moves to top; NG run: D3 not reproduced) | [#3793](https://github.com/elitea-ng/elitea-platform/issues/3793) FIXED |
| ELITEA-2013 | Tags add and filter | filter by tag; clear restores | WORKS | SAME | none | none |
| ELITEA-0855 | Dashboard view and search | cards, table, search | WORKS | DIFFERS | controls in a right panel, live search | none (minor difference, not a bug) |
| ELITEA-2049 | Three-dot menu actions | menu items incl. Copy link | WORKS | DIFFERS | dev menu (12-18): Set as a default, Export, Share, Fork, Delete, Evaluate, Pin to top, Run History, Delete pipeline. NG: Share version link, Fork, Share pipeline link, Export, Delete. Share toast same on both. TMS lists Copy link (outdated) | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789) / [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) → follow-up [#3894](https://github.com/elitea-ng/elitea-platform/issues/3894) (open) |
| ELITEA-2018 | Canvas delete node | confirm, node and edges removed | WORKS | DIFFERS | works the same (middle node is a Printer on NG: no code sandbox, #3880); dialog wording differs | none (minor difference, not a bug) |
| ELITEA-2060 | Node deletion via panel footer | footer delete with confirm | WORKS | SAME | none (run: dialog names node, node removed, Save enabled) | none |
| ELITEA-4719 | Duplicate node end-to-end | copy named _copy, toast, one TOOLS entry used by both, run | WORKS | DIFFERS | MANUAL (spec failed 5x: picker/timeouts; evidence/j15-manual-4719-*.png). Steps 1-6 done: copy MCP_1_copy / _copy_2 created, no "duplicated as" toast (dev: "MCP 1 duplicated as MCP 1_copy_2"); Discard stayed in the editor. TOOLS/Used by and step 8 run NOT checked | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) STILL REPRODUCES (closed) |
| ELITEA-2061 | Node auto-increment naming | Code 2, Code 3 | WORKS | DIFFERS | NG names LLM_2, Printer_2 (underscore); dev "LLM 2" (space) | [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) STILL REPRODUCES (closed) |
| ELITEA-2057 | Canvas control panel | zoom, fit, lock, arrange, minimap | WORKS | SAME | none (dragged node restores within 3 px) | none |
| ELITEA-2030 | Add node menu | 11 types incl. Custom | WORKS | DIFFERS | NG has 15 types: no Code; extra Aggregate, DB, HTTP Request, Map, Parallel, SplitOut | BUG-rr3-1-add-node-menu-has-no-code-entry.md (existing draft) |
| ELITEA-2031 | Edge creation | set transition in panel | WORKS | SAME | none (NG allows one outgoing edge per node: drag from a node without one) | none |
| ELITEA-2032 | Edge deletion | transition cleared | WORKS | DIFFERS | NG confirmation dialog names the edge (dev blank) | none (minor difference, not a bug) |

#### J15 — Bugs and existing issues
- Filed from this journey: [#3793](https://github.com/elitea-ng/elitea-platform/issues/3793), [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790), [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784), [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780).
- Closed issues still reproduced on 2026-12-14: [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541).

#### J15 — Extra features in NG and notes (not defects)
- node types Aggregate, Map, Parallel, SplitOut (14 vs 10); dashboard status chip, Pinned folder row, Folder column, table checkboxes; live search with an empty-state Create button.
- Dashboard controls: v1 has the search box, view toggle, filter funnel and sort in the top bar; NG has them in a right-hand panel; cards also get drag handle, folder icon and a status chip
- Search: dev filters on Enter or on picking a suggestion and shows a suggestion dropdown; NG filters while typing, no dropdown, and the empty state says "Nothing found. Create yours now!" with a Create button
- Table view columns: dev Name & Description / Authors / Created / Actions; NG Name & Description / Status / Authors / Created / Folder with checkboxes
