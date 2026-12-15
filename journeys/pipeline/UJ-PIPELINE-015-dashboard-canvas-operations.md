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
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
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

Note on the recorded run: the spec run stops at step 6 (ELITEA-2057) because of spec problems: the three-dot menu is clicked by screen position and does not open in step 5, an arrange check is 1 px too strict, and a toast covers Hide minimap. Steps 0-4 ran and match the table; steps 5-13 are covered by the table only. The product result for every case is the TMS table below, which is unchanged.

#### J15 — TMS cases checked (dev = source of truth)
Cases in plan: 14 · Run: 14 · Same: 3 · Differs: 10 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2023 | Dashboard Search | TMS OUTDATED: placeholder "Search pipelines", filters on Enter or suggestion pick | DIFFERS | NG filters while typing, no dropdown, empty state "Nothing found" | Minor difference, not raised as a bug |
| ELITEA-2024 | View toggle | WORKS | DIFFERS | table columns Status / Folder instead of Actions | Minor difference, not raised as a bug |
| ELITEA-2025 | Pin to Top | WORKS | DIFFERS | pinned card stays in place, also after reload | [#3793](https://github.com/elitea-ng/elitea-platform/issues/3793) |
| ELITEA-2013 | Tags add and filter | WORKS | SAME | none | none |
| ELITEA-0855 | Dashboard view and search | WORKS | DIFFERS | controls in a right panel, live search | Minor difference, not raised as a bug |
| ELITEA-2049 | Three-dot menu actions | TMS OUTDATED: no Copy link, Share copies the link; menu has Set as default, Evaluate, Pin to top, Run History | DIFFERS | NG menu has 5 items (Share version link, Fork, Share agent link, Export, Delete); no Pin, Evaluate, Run History, Set as default | [#3789](https://github.com/elitea-ng/elitea-platform/issues/3789); [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) |
| ELITEA-2018 | Canvas delete node | WORKS | DIFFERS | works the same, dialog wording differs | Minor difference, not raised as a bug |
| ELITEA-2060 | Node deletion via panel footer | WORKS | DIFFERS | works the same, dialog wording differs | Minor difference, not raised as a bug |
| ELITEA-4719 | Duplicate node end-to-end | WORKS | PARTLY RUN: steps 1-7 compared; step 8 run refused INVALID_INPUT on my fixtures, cause not isolated | no "duplicated as" toast; TOOLS shows no "Used by"; Discard leaves the editor; node ids with underscore | [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790); [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784); [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) (closed) |
| ELITEA-2061 | Node auto-increment naming | TMS OUTDATED: "LLM 1", "LLM 2", "Code 1" per type | DIFFERS | NG names LLM_2, Code_2 (underscore, counter continues) | [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) (closed) |
| ELITEA-2057 | Canvas control panel | WORKS | SAME | none | none |
| ELITEA-2030 | Add node menu | TMS OUTDATED: 10 types, no Custom | DIFFERS | NG has 14 types (extra Aggregate, Map, Parallel, SplitOut) | Minor difference, not raised as a bug |
| ELITEA-2031 | Edge creation | TMS OUTDATED: no transition field; drag handle to handle | SAME | none | none |
| ELITEA-2032 | Edge deletion | TMS OUTDATED: select edge, Delete, confirm; falls back to END after reload | DIFFERS | NG dialog names the edge (dev blank) | Minor difference, not raised as a bug |

#### J15 — Bugs and existing issues
- Filed from this journey: [#3793](https://github.com/elitea-ng/elitea-platform/issues/3793), [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790), [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784), [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780).
- Closed issues still reproduced on 2026-12-14: [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541).

#### J15 — Extra features in NG and notes (not defects)
- node types Aggregate, Map, Parallel, SplitOut (14 vs 10); dashboard status chip, Pinned folder row, Folder column, table checkboxes; live search with an empty-state Create button.

#### J15 — Minor differences from dev (not raised as bugs)
1. Minor difference 1: Dashboard controls: v1 has the search box, view toggle, filter funnel and sort in the top bar; NG has them in a right-hand panel; cards also get drag handle, folder icon and a status chip
2. Minor difference 2: Search: dev filters on Enter or on picking a suggestion and shows a suggestion dropdown; NG filters while typing, no dropdown, and the empty state says "Nothing found. Create yours now!" with a Create button
3. Minor difference 3: Table view columns: dev Name & Description / Authors / Created / Actions; NG Name & Description / Status / Authors / Created / Folder with checkboxes

#### J15 fixtures
dev and NG: QA5-J15-tag1/tag2/canvas/edge/pin (one set per app). MCP toolkit used on both: QA5-J7-hf-mcp (public Hugging Face MCP, no account), attached under Tools of canvas pipelines (dev 172, NG 221). Fixtures were seeded through the API (work/J15/seed.py); tags, pin, node and edge edits, delete and duplicate were done in the UI.
