---
id: "UJ-PIPELINE-010"
title: "Move a pipeline between projects: export, import, fork"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J10"
spec: "specs/pipeline/journeys/UJ-PIPELINE-010-export-import-fork.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0835, 0861, 2012, 2050, 2051, 0842"
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
---

# UJ-PIPELINE-010 — Move a pipeline between projects: export, import, fork

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Move a pipeline between projects: export, import, fork |
| Old app path | Export, Import, Fork |
| Old TMS / auto cases | ELITEA-0835, 0861, 2012, 2050, 2051, 0842 |
| NG app equivalent | Export, Import (side panel), Fork |
| Spec | [`UJ-PIPELINE-010-export-import-fork.js`](../../specs/pipeline/journeys/UJ-PIPELINE-010-export-import-fork.js) · `./run.sh UJ-PIPELINE-010` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-010 evidence](../../evidence/pipeline/UJ-PIPELINE-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J10 — TMS cases checked (dev = source of truth)
Cases in plan: 6 · Run: 6 · Same: 0 · Differs: 6 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2050 | Pipeline: Export | TMS OUTDATED: downloads `qa5-j10-multi.pipeline.md` (YAML front matter with name, nodes, state, pipeline_settings) | DIFFERS | NG downloads the same kind of file with name, nodes, state, but no `pipeline_settings` (edges, node positions); also none after a node drag and Save. Extra keys `schema`, `memory`, `reasoning_effort` (dropped by QA, user-call 17) | [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787); export header difference dropped by QA (user-call 17) |
| ELITEA-0861 | Pipeline Export and Import (multi-node, 5 nodes, 6 edges) | TMS OUTDATED: file is `.pipeline.md`; import copy has 5 nodes, 6 edges, identical positions | DIFFERS | NG import keeps 5 nodes and 6 edges (topology intact), but the file has no edge or layout block; Import button sits in the side panel (noted, user-call 15), dialog differs (noted, user-call 16) | [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787), difference noted, not a bug (QA) (user-call 15) |
| ELITEA-2012 | Pipeline Import via file (export, delete original, import, run) | TMS OUTDATED: file is `.pipeline.md`, Import is Add > Import from file. Copy id 144 vs original 141, fields and 2 starters kept, run answers `Ref: QA5-J10-RT` | DIFFERS | Same result (new id 197 vs 191, starters kept, run answers `Ref: QA5-J10-RT`). Differences only in the UI: Import in the side panel, import dialog with counts and Done step | difference noted, not a bug (QA) (user-call 15, 16) |
| ELITEA-0835 | After import, pipeline_settings from the file are applied (no overlapping nodes) | TMS OUTDATED: import stays on the Pipelines list, then the copy opens with the same positions as the original, 0 overlaps | DIFFERS | NG dialog says "Not imported (this file cannot carry them): QA5-J10-multi: pipeline_settings" for the dev file; layout is rebuilt by NG (0 overlaps, same relative positions as the original) | [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787) |
| ELITEA-0842 | Import does not duplicate nested entities (pipeline with 2 versions, 2 agent nodes) | TMS OUTDATED: export holds only the opened version (base) as a ZIP with the pipeline and both agents; every import creates new copies of both agents (apps 112 > 115 > 118); delete of the copy keeps the agents; copy runs and answers `Ref: QA5-J10-AGENT` | DIFFERS | NG exports the pipeline as a single `.md` with no nested agents; import dialog says "Not imported (this file cannot carry them): QA5-J10-nested: QA5-J10-subagent (nested agent)"; the copy has no agents attached and its chat answers "Request refused: The execution input is invalid." | [#3464](https://github.com/elitea-ng/elitea-platform/issues/3464) (closed) |
| ELITEA-2051 | Pipeline: Fork | TMS OUTDATED: forked `QA5-J10-multi` into Project backup test (QA, allowed by the QA); dialog 'Fork parameters' with project picker, details and diagram; 'Fork Complete: 1 Pipelines' dialog; copy id 43 (original 135) with 5 nodes, 6 edges, 'Forked from:' in the editor and a fork icon on the card (not the words 'Forked from') | DIFFERS | NG fork into QA TEAM works the same (copy id 64, original 185, 5 nodes, 6 edges, card badge 'Forked from', notice 'A copy was created in the chosen project.'). Differences: thinner dialog (no details or diagram), no 'Fork Complete' step (see #3787, user-call 18) | [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787) (user-call 18) |

#### J10 — Bugs and existing issues
- Filed from this journey: [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787).
- Closed issues still reproduced on 2026-12-14: [#3464](https://github.com/elitea-ng/elitea-platform/issues/3464).

#### J10 — Extra features in NG and notes (not defects)
- Import on a team of agents/pipelines in one dialog with counts (Agents, Toolkits, Skills), "Before you import" list of things the file cannot carry.
- Export file carries `schema: elitea.agent/v1`, `reasoning_effort`, `memory`.
- Pipeline Import button sits in the right side panel (`pipelines-import-button`); dev has Add > "Import from file". NG hides the side panel until its toggle is clicked (user-call 15)
- NG import dialog has no project picker or pipeline diagram, counts a pipeline under "Agents 1", and ends on a "Done" step. Dev shows PROJECT, MAIN ENTITY, PIPELINE DIAGRAM and closes (user-call 16)
- After import, dev stays on the Pipelines list and shows no toast; NG shows "Imported: <name>" and a Done button, also stays on the list (user-call 19)

#### J10 fixtures
dev: QA5-J10-subagent 133, subagent2 134, multi 135 (+import copy 140), nested 136 (+copies 145; subagent 146, 149; subagent2 147, 150), rt 144 (import of the deleted original 141). NG: subagent 183, subagent2 184, multi 185 (+196, 201), nested 189 (+198), rt 197 (original 191 deleted in the UI), toolkit/agent tools 55-57.
