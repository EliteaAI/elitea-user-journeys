---
id: "UJ-FORK-007"
title: "Fork safeguards: cancel leaves nothing, forking the same agent again gives another copy, a 50-skill agent forks at the skill limit"
priority: "2"
area: "fork"
feature: "forking"
round_journey: "J7"
spec: "specs/fork/journeys/UJ-FORK-007-fork-safeguards.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0669, ELITEA-4309, ELITEA-4315, ELITEA-4141"
written: "2026-12-28 maryna-apanasik"
---

# UJ-FORK-007 — Fork safeguards: cancel leaves nothing, forking the same agent again gives another copy, a 50-skill agent forks at the skill limit

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Spec | [`UJ-FORK-007-fork-safeguards.js`](../../specs/fork/journeys/UJ-FORK-007-fork-safeguards.js) · `RUN_PID=<project> RUN_VARS="TARGET:'<second project name>'" ./run.sh UJ-FORK-007` from `specs/fork/` (without TARGET: same-project behaviour) |
| Evidence (latest run) | [UJ-FORK-007 evidence](../../evidence/fork/UJ-FORK-007.md): verdict, a result per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/fork/UJ-FORK-007.md) |

Goal: *"I open Fork on my own agent and change my mind: Cancel or X must leave nothing behind. I fork the same agent
again and again: every fork is its own copy, with no refusal. I fork an agent that already holds the maximum number of
skills: the dialog tells me the count and the copy keeps every skill."*
Old TMS: ELITEA-0669 (cancel leaves no partial entity), ELITEA-4309 (same agent forked repeatedly into one project),
ELITEA-4315 (rapid forks), ELITEA-4141 (agent with 50 skills, limit 10; [#7233](https://github.com/EliteaAI/elitea_issues/issues/7233) (closed)).
Old UI path: agent → ⋮ → Fork → "Fork parameters" (PROJECT, MAIN ENTITY, Skills) → Cancel / X / Fork → "Fork Complete" → Got it.
New app entry: editor ⋮ → Fork (`agent-lifecycle/ui/ForkEntityDialog.tsx`, `EntityLifecycleControls.tsx`). Parity manifest:
`API-002 forkAgent`, `PERM-029`, `ACT-042`, `ACT-044` are **todo**.

Docs disagree. Old docs (`asp/forking.mdx`) say both "You can fork the same Catalog agent into the same target project
more than once" and "Some items have already existed: ELITEA prevents duplicate forks of the same entity to the same
project", and "forking to the same project is not supported". **Observed on dev:** a second fork of the same agent is
accepted and makes a second copy with the same name and a new id; the source project is not offered as a target.

| Step | Action (UI) | Old app (observed 2026-12-28, private project → "Bugs & Features") | New app — expected (in UI) |
|---|---|---|---|
| 0 | Seed over API: agent `qa5-fk007-<run>` (`Ref: FK007-<run>`); agent `qa5-fk007-full-<run>` with 50 attached skills | an agent in the private project; for the 50-skill case the J16 agent `qa5-j16-…-full` (`50/50 skills added.`) was reused read-only | fixtures exist, counter `50/50` |
| 1 | Open ⋮ → Fork; read the dialog; Cancel | dialog **Fork parameters**: PROJECT (placeholder **Select project**, only **Bugs & Features** offered, the source project is not), MAIN ENTITY with name and `Type: agent`, **Show details**, credentials warning, **Cancel** / **Fork**. Cancel closes it; the user stays on the agent; the target has no copy (`old/fk007-1-dialog.png`, `old/fk007-1-selected.png`, `old/fk007-1-cancelled.png`) | the same dialog; PROJECT shows a name or a prompt, not a blank field; Cancel closes it; one agent with the name in the list |
| 2 | Open Fork, choose the project, close with X | dialog closes, nothing created in the target (`old/fk007-2-closed-x.png`) | the same |
| 3 | Fork into the project | **Fork Complete** dialog: `FORKED: 1 Agents: <name>`; **Got it** opens the copy in the target project (`old/fk007-3-fork1.png`, `old/fk007-3-fork1-landing.png`); the copy's version meta carries `parent_entity_id` / `parent_project_id` | a confirmation naming the agent; the list shows two agents with the name; the copy is marked "Forked from" |
| 4 | Fork the same agent again | no warning, no refusal: **Fork Complete** again; the target now holds two copies with the same name and different ids (`old/fk007-4-refork-result.png`) | a third agent with the name, no "already exists" message, copies differ |
| 5 | Fork the agent that has 50 skills (the limit) | the dialog has a **Skills** section: `50 of 50 skills selected (the target project allows at most 50 per agent)`, one ticked card per skill (`old/fk007-5-skills-dialog.png`); Fork Complete lists `1 agents` and `50 skills`; the copy has all 50 (`old/fk007-5-skills-result.png`) | the dialog states the count and the limit; the copy shows `50/50 skills added.` |
| 6 | Fork when the target limit is lower than the skill count | **NOT RUN**: needs an admin to lower `max_skills_per_agent` (the env limit is 50, TMS 4141 assumes 10); a QA must not change shared admin settings | not run |

Docs vs observed: the env limit is **50 skills per agent**, not 10 (4141) or 5 (EliteaSkills); the dialog shows a count
line instead of "40 warnings"; the generic toast of [#7233](https://github.com/EliteaAI/elitea_issues/issues/7233) (closed) is not what the dialog shows when the count is within the limit.

## New app

Latest run `12292053` (2026-12-29, cross-project: source project `<RUN_PID>` to a second project picked by name in the Fork dialog): **KNOWN**, D1, D2 and D3 reproduce ([#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open), [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open), [#4954](https://github.com/elitea-ng/elitea-platform/issues/4954) (open)), every other check passes: Cancel and X leave nothing in the target (API), the copy lands in the target (the source keeps one agent) and is marked "Forked from", a second fork gives a second copy, the 50-skill copy shows 50/50. Observation: the fork creates NEW skill records for the copy (50 in the source, 50 more in the target). Report: [2026-12-29](../../reports/fork/2026-12-29-maryna-apanasik-UJ-FORK-007.md).

First run `12281049` (2026-12-28, same-project only: the account then saw no second project): **KNOWN**, same defects.

| Step | New app (observed) |
|---|---|
| 1 | (2026-12-28, same project) Dialog: **Fork parameters**, MAIN ENTITY with name and `Type: agent`, **Cancel**, **Fork**. Cancel closes it, the user stays on the agent, one agent with the name in the list. **D1:** the PROJECT field is blank (a zero-width space) and its list has no options, because the current project is preselected but is not in the option list (the source project is filtered out, [#954](https://github.com/elitea-ng/elitea-platform/issues/954) (closed)); dev shows the placeholder **Select project** |
| 2 | X closes the dialog, nothing is created |
| 3 | Fork creates a second agent with the same name, marked "Forked from". **D2:** there is no **Fork Complete** dialog and no jump to the copy, only a one-line notice "A copy was created in the chosen project." and the user stays on the source |
| 4 | A second fork gives a third agent, no refusal, no "already exists" message; the copies have different ids and keep the instructions marker |
| 5 | The 50-skill agent forks and the copy shows `50/50 skills added.`. The fork also made its own 50 skills (the same names) in the target, as dev does. **D3:** the dialog has no Skills section and no "50 of 50 skills selected (the target project allows at most 50 per agent)" line |
| 6 | NOT RUN, as on dev (needs an admin to lower the limit) |

Root causes (code read, elitea-platform 948ad1b8c): D1 `ForkEntityDialog.tsx:58` seeds the select with `defaultProjectId` = the source project, which `useForkTargetProjects.ts` has filtered out of the options. D2 `EntityLifecycleControls.tsx` closes the dialog and shows a notice on success, with no result view and no navigation. D3 `ForkEntityDialog.tsx` renders the main entity and editor notes only. The cross-project case was run on 2026-12-29 (run `12292053`): with a second project in the list the PROJECT field is still blank until a project is picked (D1); picking the target by name works.

#### TMS cases checked (dev = source of truth; NG run 12292053, cross-project)

Cases in plan: 4 · Run: 8 · Same: 2 · Differs: 4 · Blocked: 0 · Not run: 2

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0669 | Fork wizard cancel: steps 1-2 open the wizard, select a target project | Wizard opens; target project selected | WORKS | DIFFERS | PROJECT field is blank until a project is picked, also with a second project in the list (options: "Select project" and the target); dev shows the placeholder "Select project" (cross-project run 12292053 step 1; same-project run 12281049 step 1) | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| ELITEA-0669 | Fork wizard cancel: steps 3-6 Cancel or X, target list, source agent | Wizard closes; agents list opens; agent absent in target; source agent accessible | WORKS | SAME | none: Cancel and X leave nothing in the target project (checked over the API) and the user stays on the source agent (run 12292053 steps 1-2) | none |
| ELITEA-4309 | Fork the same agent again: steps 1-4 open Catalog, select the published agent, Fork, choose project | Catalog loads; agent details; Fork dialog; target project shown | PARTLY RUN: own agent forked from the editor menu, not from the Catalog | DIFFERS | Same path as dev (own agent, editor menu); PROJECT field blank, see ELITEA-0669 steps 1-2 (spec step 3) | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| ELITEA-4309 | Fork the same agent again: steps 5-7 confirm third and fourth fork, wait | HTTP 200 (not 400); third and fourth fork created | PARTLY RUN: a second fork of the same agent accepted, no refusal; third and fourth fork not walked | DIFFERS | Second fork also accepted, third agent with the name, no "already exists" message; but no Fork Complete dialog and no jump to the copy, only a one-line notice "A copy was created in the chosen project." (spec steps 3-4) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-4309 | Fork the same agent again: steps 8-11 target list, all copies, unique ids, independent editing | All forks listed; each has a distinct id; each editable on its own | PARTLY RUN: copies listed with different ids; independent editing not walked | PARTLY RUN: the target holds two copies with different ids (run 12292053 step 4), the second copy opens as its own agent; editing each one not walked | none | none |
| ELITEA-4315 | Rapid forks: steps 1-10 three forks before the previous completes, HTTP codes, count, ids, database check | No HTTP 500 or timeout; all forks created with unique ids; no orphaned records | NOT RUN: forks are one click each, only sequential forks were run | NOT RUN: not run on dev | none | none |
| ELITEA-4141 | 50-skill agent fork: step 1 set max_skills_per_agent to 10 | Limit is 10 | TMS OUTDATED: env limit is 50 per agent; lowering it needs an admin | NOT RUN: blocked, admin needed to lower the limit | none | none |
| ELITEA-4141 | 50-skill agent fork: steps 2-5 open the agent, Fork, review warnings, complete | Fork completes; 40 warnings about dropped skills | TMS OUTDATED: the Fork dialog has a Skills section "50 of 50 skills selected (the target project allows at most 50 per agent)" and per-skill ticks; Fork Complete lists 1 agent and 50 skills; no warnings | DIFFERS | The 50-skill agent forks, but the dialog has no Skills section and no count line (spec step 5) | [#4954](https://github.com/elitea-ng/elitea-platform/issues/4954) (open) |
| ELITEA-4141 | 50-skill agent fork: steps 6-7 open the copy, count skills | Exactly 10 skills; counter 10/10 | TMS OUTDATED: the copy has all 50, counter 50/50 | SAME | none: the copy in the target shows 50/50 skills added (run 12292053 step 5) | none |
| ELITEA-4141 | 50-skill agent fork: steps 8-10 which skills kept, warnings or notifications, compare with first 10 | First 10 kept; 40 warnings; match the source's first 10; original unchanged | TMS OUTDATED: all 50 kept, the dialog gives a count line instead of 40 warnings | PARTLY RUN: all 50 kept, as dev; dropped-skill warnings and the original's skill list not walked | none | none |

#### Extra features in NG and notes (not defects)

- On both apps a second fork of the same agent is accepted and makes another copy with the same name and a new id; the old docs that say duplicate forks are prevented do not match what the app does.
- The environment limit is 50 skills per agent, not the 10 the old test case assumes; the dialog on dev shows a count line instead of "40 warnings".
- On NG the fork of the 50-skill agent also creates its own 50 skills in the target project, the same as dev.
