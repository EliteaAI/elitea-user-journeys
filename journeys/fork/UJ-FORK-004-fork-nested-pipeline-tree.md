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

**Needs two projects the QA account can write to.** The spec stops at step 3 ("BLOCKED") when the Fork dialog offers no project besides "Select project"; name the target with `RUN_VARS="TARGET:'<project name>'"`. The tree is `main (pipeline, v2) → agent a1`, `main → nested pipeline p2 (v2) → agent a2`; every entity has `base` and `v2` with different markers (`…-MAINBASE` / `…-MAINV2`, `…-A1BASE` / `…-A1V2`, …), only v2 is linked and forked.

## Steps

| # | Step | Old app (dev, walked 2026-12-28) | NG expected |
|---|---|---|---|
| 0 | Seed the tree over the API (4 entities, base + v2 each, v2 linked) | done (API) | same |
| 1 | Open `main` on v2 and run it from Test Pipeline / Chat | reply `Ref: QA5-<run>-MAINV2`; the run shows 3 tool calls: a1, p2, p2 ▸ a2 | same marker, no base marker |
| 2 | ⋮ → Fork: "Fork parameters" | PROJECT picker ("Select project"), MAIN ENTITY (name, Type: pipeline), **NESTED ENTITIES** (a1 agent, p2 pipeline, a2 agent), Show details, credentials warning; Fork disabled until a project is chosen; only "Bugs & Features" is offered | same dialog; Fork disabled |
| 3 | Pick the target → Fork | "Fork Complete": FORKED: 2 Pipelines (main, p2), 2 Agents (a1, a2); Got it | success view or notice naming 2 pipelines and 2 agents |
| 4 | The target holds the copies | main, p2, a1, a2 each once (same names, new ids, all `is_forked`, source project recorded) | same |
| 5 | The fork is one version, linked to the target copies | the fork opens on `base` (the single forked version); its Tools list shows a1 and p2 (each on `base` = the forked v2 content) | links point to target copies, no link to the source |
| 6 | Run the fork in the target | same reply `…-MAINV2`, same three tool calls | same |
| 7 | Edit the source (printer marker → `…-MAINV2-EDITED`), run both | source prints `…-MAINV2-EDITED`; fork still prints `…-MAINV2` | same |
| 8 | Card list "Forked from" | pipeline cards of main and p2 in the target show "Forked from - Original pipeline" | indicator on the fork |
| 9 | Clean up | forks and sources deleted over the API | same |

#### TMS cases checked (dev = source of truth; NG run 12280950)
Cases in plan: 5 · Run on dev: 5 (parts) · Run on NG: 0 of the fork/run steps (BLOCKED), dialog parts only · Same: 0 · Differs: 2 (dialog) · Blocked: 8 rows

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0677 | Fork a pipeline: "Fork Complete"; the fork carries "Forked from"; only the version active at fork time is present | Fork wizard "Fork parameters", "Fork Complete", "Forked from" on card and table, link opens the source, one version | WORKS (card view): dialog and "Fork Complete" as described; fork has one version (`base` holding v2); card shows "Forked from - Original pipeline". Table view and the link click were not walked | BLOCKED (no second project for the account; steps 3-5) | dialog already differs: no nested entities section (D1) | D1 not filed |
| ELITEA-0671 | Forked pipeline runs, same output; a later source edit does not reach the fork | run source, fork, run fork, same output; edit source, fork unchanged | WORKS: source `…-MAINV2`, fork `…-MAINV2`; after the source edit the source prints `…-MAINV2-EDITED`, the fork still `…-MAINV2` (a printer marker was edited, not a state variable default) | BLOCKED (usage budget of the QA project used up: even a one-node pipeline answers "The usage budget for this work is used up"; agent nodes answer "This agent turn requires the current execution path."; control ctrl-fk4-run) | not judged | — |
| ELITEA-5012 | Fork payload carries the nested pipeline tree linked correctly (API) | 2 pipelines + agents in the payload, links by import_uuid | UI proxy: dialog lists a1, p2, a2 as nested entities; "Fork Complete" counts 2 Pipelines, 2 Agents; the fork's tools are a1, p2 | BLOCKED; dialog shows NO nested section (D1); code read: `forkEntityWithNested` forks sub-agents one by one and links them (depth ≤ 3) | NG does not show what will be forked | D1 not filed |
| ELITEA-5013 | Fork keeps every field and the selected version of each sub-entity (API) | v2 content in the fork, no `-BASE` marker | UI proxy: fork's reply has the v2 marker, the base marker never appears; fork has only `base` (= v2 content); sub-entity tools show `base` too. Field-by-field comparison (step limit, tags, internal tools) is NOT covered | BLOCKED | not judged | — |
| ELITEA-0670 (pipeline part) | "Forked from" in card and table view | link visible and correct in card and table | card view: "Forked from - Original pipeline" on the fork of main and of p2; table view and link target not walked | BLOCKED | not judged | — |

#### Extra features in NG and notes (not defects)
- NG forks sub-agents client-side: each nested agent is created and linked one by one (`lifecycleApi.ts forkEntityWithNested`); a failure of one nested agent gives status 207 and a report line while the parent stays.
- NG dialog shows the open version's Editor notes read-only (dev shows them in the card details).
- NG docs say the fork and original "aren't linked afterward"; the fork still records its origin ("Forked from").

#### Defects (unfiled, drafts in the report)
- **D1** (Medium, parity) the Fork dialog lists only the main entity: no "Nested entities" section, so a user does not see which agents and pipelines will be copied. Reproduced run 12280950 step 2.
- **D2** (Low) Fork is enabled before a project is chosen (dev: disabled). Reproduced run 12280950 step 2.
