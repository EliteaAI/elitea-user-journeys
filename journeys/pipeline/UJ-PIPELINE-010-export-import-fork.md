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
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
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

#### J10 — TMS cases checked (dev = source of truth, re-run 2026-12-18)
Cases in plan: 6 · Run: 6 · Same: 1 · Differs: 5 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2050 | Pipeline: Export | JSON file downloads with name, nodes, state | WORKS | DIFFERS | Dev 2026-12-18: downloads `qa5-j10-multi.pipeline.md` (name, nodes, state, `pipeline_settings` with positions); TMS says JSON = OUTDATED. NG downloads the same kind of file with name, nodes, state but, for a pipeline not saved in the editor, no `pipeline_settings` (run 12181049 step 1, D1). After a drag + Save in the editor it is there (step 4 passes) | [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787) STILL REPRODUCES (closed, partly: layout present only after a UI save) |
| ELITEA-0861 | Pipeline Export and Import (multi-node, 5 nodes, 6 edges) | YAML with nodes and edges; imported pipeline has the same topology | WORKS | DIFFERS | Dev: file is `.pipeline.md`; copy 215 has the same 5 nodes, 6 edges, identical positions. NG: copy has 5 nodes, 6 edges, same ids, topology intact. Differences: exported file has no `pipeline_settings` block (see 2050); Import sits in the side panel and the dialog shows counts + Done | [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787) STILL REPRODUCES (closed); UI redesign noted, not a bug |
| ELITEA-2012 | Pipeline Import via file (export, delete original, import, run) | new unique ID; name, description, chat starters, nodes kept; runs | WORKS | DIFFERS | Dev: copy 216 (original 144 deleted), fields and 2 starters kept, run answers `Ref: QA5-J10-RT`. NG: same result (7 of 7 checks pass: new id, name, description, 2 starters, runs). Only UI differs: Import in the side panel, import dialog with counts and a Done step | difference noted, not a bug |
| ELITEA-0835 | After import, pipeline_settings from the file are applied (no overlapping nodes) | nodes at configured sizes and positions | WORKS | DIFFERS | Dev: import of its own file stays on the list; copy 215 has the same positions, 0 overlaps. NG: dev's file now imports with no "Not imported ... pipeline_settings" warning (was the 12-15 symptom: FIXED), 5 nodes, 6 edges, 0 overlaps. New: the file NG exports after a UI save has `max_tokens: -1` and its own import is refused ("llm_settings.max_tokens: must be a non-negative number"); dev exports `max_tokens: 4096` and imports it | [BUG-rr10-1](../../bugs/BUG-rr10-1-import-refuses-file-exported-after-ui-save-max-tokens.md); #3787 warning on dev's file FIXED |
| ELITEA-0842 | Import does not duplicate nested entities (pipeline with 2 versions, 2 agent nodes) | all versions exported; nested agents kept once; delete keeps shared agents; YAML equal | WORKS | SAME | Dev: export is a ZIP (pipeline + 2 agent files), import dialog "Import Complete: 1 Pipelines, 2 Agents", copy 217 has both agents attached and answers `Ref: QA5-J10-AGENT`; every import creates new agent copies (TMS step 9 "no duplicates" = OUTDATED). NG: ZIP with pipeline + 2 agent files, dialog lists them (no "Not imported"), copy has both agents under Tools and answers with the marker, each import adds its own 2 agent copies (6 in total after 2 imports, same as dev), deleting a copy keeps the original agents. Versions: both envs export only the opened version | [#3464](https://github.com/elitea-ng/elitea-platform/issues/3464) FIXED (D2 not reproduced) |
| ELITEA-2051 | Pipeline: Fork | fork dialog with project choice; copy appears in the chosen project; card shows attribution; new ID | WORKS | DIFFERS | Dev: forked into Project backup test: dialog "Fork parameters" with project picker, description, diagram, Show details; "Fork Complete" dialog. NG: fork into QA TEAM works (6 of 6: notice, card in QA TEAM, "Forked from" badge, new id, 5 nodes, 6 edges). Dialog is still thinner: project + name + type only, no description or diagram, no Fork Complete step | [#3787](https://github.com/elitea-ng/elitea-platform/issues/3787) STILL REPRODUCES (closed, dialog part) |

#### J10 — Bugs and existing issues
- #3787 (closed): STILL REPRODUCES (export without `pipeline_settings` unless saved in the editor; thin fork dialog), in `bugs/reopen-candidates.md`. dev's file imports without the warning: FIXED.
- #3464 (closed): FIXED (ZIP with nested agents, copy runs).
- New draft: `bugs/BUG-rr10-1-import-refuses-file-exported-after-ui-save-max-tokens.md` (D3).

#### J10 — Extra features in NG and notes (not defects)
- Import on a team of agents/pipelines in one dialog with counts (Agents, Toolkits, Skills), "Before you import" list of things the file cannot carry.
- Export file carries `schema: elitea.agent/v1`, `reasoning_effort`, `memory`.
- Pipeline Import button sits in the right side panel (`pipelines-import-button`); dev has Add > "Import from file". NG hides the side panel until its toggle is clicked
- NG import dialog has no project picker or pipeline diagram, counts a pipeline under "Agents 1", and ends on a "Done" step. Dev shows PROJECT, MAIN ENTITY, PIPELINE DIAGRAM and closes
- After import, dev stays on the Pipelines list and shows no toast; NG shows "Imported: <name>" and a Done button, also stays on the list

#### J10 fixtures
dev 375 (re-run): multi 135 + import copy 215, rt 144 deleted + copy 216, nested 136 + copy 217 + agents 218, 219; fork copy in Project backup test. NG 20 (run 12181049): QA5-J10-multi-12181049 970, QA5-J10-rt-12181049 971, QA5-J10-sub-12181049 972, QA5-J10-sub2-12181049 973, QA5-J10-nested-12181049 974, QA5-J10-multi-12181049#import 975, QA5-J10-rt-12181049#import 976, QA5-J10-multi-12181049#import2 982, QA5-J10-nested-12181049#import 989; fork copy in QA TEAM. Earlier ones as in the 12-15 round.
