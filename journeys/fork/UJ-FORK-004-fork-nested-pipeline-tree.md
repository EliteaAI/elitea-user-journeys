---
id: "UJ-FORK-004"
title: "Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source"
priority: "1"
area: "fork"
feature: "forking"
round_journey: "J4"
spec: "specs/fork/journeys/UJ-FORK-004-fork-nested-pipeline-tree.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0677, 0671, 5012, 5013, 0670"
written: "2026-12-28 maryna-apanasik"
report: "reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-004.md"
---

# UJ-FORK-004 — Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Take a pipeline that calls a sub-agent and a nested pipeline (which calls its own agent) from one project to another in one action, get the whole tree linked to the new copies, each sub-entity on the version that was selected, run it there with the same output as in the source, and edit the source afterwards without the fork changing |
| Old app path | Pipelines → open a pipeline → pick version v2 → ⋮ → Fork → "Fork parameters" (project, main entity, nested entities) → Fork → "Fork Complete" → Got it |
| Old TMS / auto cases | ELITEA-0677, 0671, 5012, 5013, 0670 (pipeline part) |
| NG app equivalent | Pipelines → open → version selector → ⋮ → Fork (`ForkEntityDialog`: project + main entity + editor notes; nested agents are forked by `forkEntityWithNested`) |
| Spec | [`UJ-FORK-004-fork-nested-pipeline-tree.js`](../../specs/fork/journeys/UJ-FORK-004-fork-nested-pipeline-tree.js) · `RUN_PID=<source project> ./run.sh UJ-FORK-004` from `specs/fork/` |
| Evidence (latest run) | [UJ-FORK-004 evidence](../../evidence/fork/UJ-FORK-004.md) |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/fork.md) |

**Needs two projects the QA account can write to.** RUN_PID is the source project; the target is picked by NAME in the Fork dialog: `RUN_VARS="TARGET:'<project name>'"` (steps 3-7 are BLOCKED when the dialog offers no project). Running a pipeline needs usage budget in the project: when the reply is "The usage budget for this work is used up" or "This agent turn requires the current execution path." the run parts of steps 1, 6, 7 are logged NOT RUN (not failed); the fork itself is judged over the API (copies, links, one version each, stored content). The tree is `main (pipeline, v2) → agent a1`, `main → nested pipeline p2 (v2) → agent a2`; every entity has `base` and `v2` with different markers (`…-MAINBASE` / `…-MAINV2`, `…-A1BASE` / `…-A1V2`, …), only v2 is linked and forked.

## Steps

| # | Step | Old app (dev, walked 2026-12-28) | NG expected |
|---|---|---|---|
| 0 | Seed the tree over the API (4 entities, base + v2 each, v2 linked) | done (API) | same |
| 1 | Open `main` on v2 and run it from Test Pipeline / Chat | reply `Ref: `…-MAINV2`; the run shows 3 tool calls: a1, p2, p2 ▸ a2 | same marker, no base marker |
| 2 | ⋮ → Fork: "Fork parameters" | PROJECT picker ("Select project"), MAIN ENTITY (name, Type: pipeline), **NESTED ENTITIES** (a1 agent, p2 pipeline, a2 agent), Show details, credentials warning; Fork disabled until a project is chosen; only "Bugs & Features" is offered | same dialog; Fork disabled |
| 3 | Pick the target → Fork | "Fork Complete": FORKED: 2 Pipelines (main, p2), 2 Agents (a1, a2); Got it | success view or notice naming 2 pipelines and 2 agents |
| 4 | The target holds the copies | main, p2, a1, a2 each once (same names, new ids, all `is_forked`, source project recorded) | same |
| 5 | The fork is one version, linked to the target copies | the fork opens on `base` (the single forked version); its Tools list shows a1 and p2 (each on `base` = the forked v2 content) | links point to target copies, no link to the source |
| 6 | Run the fork in the target | same reply `…-MAINV2`, same three tool calls | same |
| 7 | Edit the source (printer marker → `…-MAINV2-EDITED`), run both | source prints `…-MAINV2-EDITED`; fork still prints `…-MAINV2` | same |
| 8 | Card list "Forked from" | pipeline cards of main and p2 in the target show "Forked from - Original pipeline" | indicator on the fork |
| 9 | Clean up | forks and sources deleted over the API | same |

#### NG result (run 12292152, source project -> a second writable project, 2026-12-29)
Steps 0, 4, 5, 6, 8 pass; step 1 and the run parts of step 7 are NOT RUN in the source project (reply "This agent turn requires the current execution path."; the same tree forked into the target project runs and prints `…-MAINV2`, so this is not shown to be a fork defect); steps 2 and 3 reproduce the known defects: D1 [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (no Nested entities section), D2 [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (Fork enabled and PROJECT blank before a project is picked), D3 [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (no "Fork Complete", the page stays on the source).

#### TMS cases checked (dev = source of truth; NG run 12292152)
Cases in plan: 5 · Run: 4 (partly) · Not run: see the cells (run 12292152)

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0670 | "Forked from" in card and table view: steps 1-6, agents (card and table, link click) | Agent cards and table rows show "Forked from"; the link opens the correct source agent | NOT RUN: not walked in this journey (agents; the journey forks a pipeline) | NOT RUN: not walked in this journey | none | none |
| ELITEA-0670 | "Forked from" in card and table view: steps 7-8, pipeline card view | Pipeline cards displayed; "Forked from" link visible on the forked pipeline | WORKS | SAME (run 12292152 step 8: the target pipelines list shows 2 "Forked from" marks, card or table view) | none | none |
| ELITEA-0670 | "Forked from" in card and table view: steps 9-10, link click and table view of pipelines | Link navigates to the source pipeline; table view shows a correct link | NOT RUN: not walked in this journey (link click and table view) | NOT RUN: not walked in this journey | none | none |
| ELITEA-0671 | Forked pipeline runs and is independent: step 1, run the source | Source runs with a test input, output recorded | WORKS | NOT RUN: the source run in the source project answers "This agent turn requires the current execution path." (not isolated; the same tree forked into the target project runs) | none (environment, not called a defect) | none |
| ELITEA-0671 | Forked pipeline runs and is independent: steps 2-5, fork, run the fork, compare output | Fork completes; fork runs without errors; output matches the source | WORKS | PARTLY RUN: fork completes (success notice), the forked tree runs in the target project and prints `…-MAINV2` with the nested agent and nested pipeline in "Worked for" (run 12292152 steps 3, 6); not compared with a source run (source run NOT RUN) | Dev shows "Fork Complete"; NG shows the notice "A copy was created in the chosen project." and stays on the source ([#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open)) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-0671 | Forked pipeline runs and is independent: steps 6-8, edit the source, fork unchanged | Source updated; the fork's state variable stays as set at fork time | PARTLY RUN: independence shown with an edit of a printer marker (source prints `...-MAINV2-EDITED`, fork still `...-MAINV2`); a state variable default was not edited | PARTLY RUN: independence shown over the stored content: after the source edit (`…-MAINV2-EDITED`) the source version stores it and the fork version still stores `…-MAINV2` (run 12292152 step 7); the source and fork runs after the edit NOT RUN (source run cannot answer) | none | none |
| ELITEA-0677 | Fork sets "Forked from": steps 1-2, open a non-latest version, open the Fork dialog | Detail shows the selected version; wizard opens with title "Fork parameters" | WORKS | DIFFERS | Title and main entity are the same. (1) NG dialog has no "Nested entities" section, so the user does not see which agents and pipelines will be copied (run 12280950 step 2, UJ-FORK-004-2.png). (2) Fork button is enabled before a project is chosen and the click does nothing (step 2, UJ-FORK-004-2-options.png). The project picker lists only "Select project" | (1) [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open); (2) [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| ELITEA-0677 | Fork sets "Forked from": step 3, pick the target and fork | Wizard completes, "Fork Complete" shown | WORKS | DIFFERS | No "Fork Complete" dialog (2 Pipelines, 2 Agents) and no Got it; a one-line notice, the page stays on the source (run 12292152 step 3) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-0677 | Fork sets "Forked from": steps 4-5, forked pipeline present, card view indicator | Forked pipeline present; "Forked from" link visible on the card | WORKS | SAME | Copies of main, p2, a1, a2 exist once each in the target with new ids; pipeline list marks 2 "Forked from" (run 12292152 steps 4, 5) | none |
| ELITEA-0677 | Fork sets "Forked from": steps 6-7, table view indicator, click the link | "Forked from" visible in the table row; link opens the original pipeline | NOT RUN: not walked in this journey (table view and link click) | NOT RUN: not walked in this journey | none | none |
| ELITEA-0677 | Fork sets "Forked from": step 8, inspect versions of the fork | Only the version active at fork time is present | WORKS | SAME | The fork of main has exactly one version (named `v2`, the forked one; dev names it `base`), holding the v2 content; same for p2, a1, a2 (run 12292152 step 5) | none |
| ELITEA-5012 | Fork payload carries the nested tree: steps 1-2, publish, fork export lists A, P1, A1, P2 | Export returns all four entities | PARTLY RUN: not called over the API; UI proxy only (the Fork dialog lists a1, p2, a2 as nested entities) | DIFFERS | NG Fork dialog shows no nested entities section (run 12280950 step 2, UJ-FORK-004-2.png); code read: nested agents are forked and linked one by one in the client | [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open) |
| ELITEA-5012 | Fork payload carries the nested tree: steps 3-9, agent types, links, toolkits, import_uuid, second export | Types, links, toolkit counts and import_uuid values as listed in the case | NOT RUN: not walked in this journey (API checks of the export payload) | NOT RUN: not walked in this journey | none | none |
| ELITEA-5012 | Fork payload carries the nested tree: step 10, import into the target, GET the four entities | All four exist in the target; links point to target entities | PARTLY RUN: UI proxy only ("Fork Complete" counts 2 Pipelines, 2 Agents; the fork's tools are a1 and p2 on `base`) | PARTLY RUN: all four copies exist in the target and the links point to the target copies (main → a1, p2; p2 → a2), each link on the copy's own version (run 12292152 steps 4, 5); the case's API export not called | none | none |
| ELITEA-5012 | Fork payload carries the nested tree: step 11, clean up | Forked and source entities deleted, A unpublished | PARTLY RUN: 8 seeded entities deleted over the API; the case's publish was not done | PARTLY RUN: forks and sources deleted by exact run name, nothing remains (run 12292152 step 8); the case's publish not done | none | none |
| ELITEA-5013 | Fork keeps every field and version: steps 1-3, publish A, Catalog versions, fork export | Catalog versions and fork export carry the v2 content, no `-BASE` marker | NOT RUN: not walked in this journey (publish and export over the API) | NOT RUN: not walked in this journey | none | none |
| ELITEA-5013 | Fork keeps every field and version: step 4, fork into the target, GET A, B, P1, A1 | Each has the v2 content | PARTLY RUN: UI proxy only (the fork's reply has the v2 marker, the base marker never appears; sub-entity tools show `base` = v2 content) | PARTLY RUN: each copy has the v2 content and one version (main, p2, a1, a2); the base marker is not stored; the fork run in the target prints the v2 marker (run 12292152 steps 5, 6) | none | none |
| ELITEA-5013 | Fork keeps every field and version: step 5, compare every field | All fields match, including step limit 17, tags, internal tools | NOT RUN: not walked in this journey (field-by-field comparison not covered) | NOT RUN: not walked in this journey | none | none |
| ELITEA-5013 | Fork keeps every field and version: steps 6-7, update base versions and fork again, clean up | The new fork still has the v2 content; cleanup done | NOT RUN: not walked in this journey | NOT RUN: not walked in this journey | none | none |

#### Extra features in NG and notes (not defects)
- NG forks sub-agents client-side: each nested agent is created and linked one by one (`lifecycleApi.ts forkEntityWithNested`); a failure of one nested agent gives status 207 and a report line while the parent stays.
- NG dialog shows the open version's Editor notes read-only (dev shows them in the card details).
- NG docs say the fork and original "aren't linked afterward"; the fork still records its origin ("Forked from").

#### Defects
- **D1** (Medium, parity) the Fork dialog lists only the main entity: no "Nested entities" section, so a user does not see which agents and pipelines will be copied. Reproduced runs 12280950 and 12292152 step 2 (with a real target in the list). [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open).
- **D2** (Low) Fork is enabled and the PROJECT field is blank before a project is chosen (dev: Fork disabled). Reproduced run 12292152 step 2. [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open).
- **D3** (Medium, parity) no "Fork Complete" view (2 Pipelines, 2 Agents) and no Got it / navigation: a one-line notice, the page stays on the source. Reproduced run 12292152 step 3. [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open).
