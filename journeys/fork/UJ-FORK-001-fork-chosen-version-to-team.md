---
id: "UJ-FORK-001"
title: "Copy my agent's chosen version into a team project and keep working on it there"
priority: "1"
area: "fork"
feature: "fork"
round_journey: "J1"
spec: "specs/fork/journeys/UJ-FORK-001-fork-chosen-version-to-team.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0676, 0678, 0672, 0668, 0670, 1893, 3760, 3762, 4312"
written: "2026-12-28 maryna-apanasik"
report: "reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-001.md"
---

# UJ-FORK-001 — Copy my agent's chosen version into a team project and keep working on it there

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Copy my agent's chosen version into a team project and keep working on it there — I open a non-latest version of my own agent, fork it into a second project, land on the copy, which has exactly that one version with its configuration, find "Forked from" on the list and rename the copy without touching the original |
| Old app path | agent → version selector → ⋮ → **Fork** → "Fork parameters" → project → **Fork** → "Fork Complete" → **Got it** |
| Old TMS / auto cases | ELITEA-0676, 0678, 0672, 0668, 0670, 1893, 3760, 3762, 4312 |
| NG app equivalent | agent editor → ⋮ → `agent-fork-menuitem` → `fork-entity-dialog`; list `entity-card-forked-from` / `entity-row-forked-from` |
| Spec | [`UJ-FORK-001-fork-chosen-version-to-team.js`](../../specs/fork/journeys/UJ-FORK-001-fork-chosen-version-to-team.js) · `./run.sh UJ-FORK-001` from `specs/fork/` |
| Evidence (latest run) | [UJ-FORK-001 evidence](../../evidence/fork/UJ-FORK-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/fork.md) |

Goal: *"I pick version v2 of my agent, copy just that version into the team project, and carry on editing the copy there; the original stays as it was."*

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-fork-<run>` with versions base (`Ref: FORK-V1`), v2 (`Ref: FORK-V2`, welcome `FORK-WELCOME`, starter "Who are you?", Editor notes `FORK-NOTE`), v3 (latest, `Ref: FORK-V3`) | agent 15 in project <old PID> with versions 16 / 17 / 18; v3 listed first, base marked "Default version" (`old/j1-1.yml`) | the agent exists and opens on v2 | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-0.png) |
| 1 | Open the agent, switch the version selector to **v2** (not the latest) | selector shows `v2`; instructions show `Ref: FORK-V2` ([j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-2.png)) | the open version is v2 (route carries the v2 id), instructions show the v2 marker | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-1.png) |
| 2 | ⋮ → **Fork** | "Fork parameters": **Project:** select showing "Select project" with **no project preselected**, **Main entity** = agent name + "Type: agent" + **Show details** (Description, Instructions, Welcome message, Chat starters, **Editor Notes** as plain text, Step Limit 25), **Fork** button **disabled**; the source project "Private" is **not in the list** — only "Bugs & Features" ([j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-4.png), [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-5.png), [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-6.png)) | same title; Editor notes of v2 shown read-only (no input); Fork disabled until a project is picked; source project not offered | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-2.png) |
| 3 | Pick the target project → **Fork** | Fork enabled after the pick; "**Fork Complete**" — "Forked: …", "1 agents: qa5-fork-…", **Got it** button ([j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-6.png), [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-7.png)) | success shown (a "Fork Complete" view with **Got it**) | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-3.png) |
| 4 | **Got it** | lands on the fork in the target project (`/app/agents/all/<fork id>…`, project selector switched to "Bugs & Features"); exactly one version, named `base` (id 1940); name, instructions (`Ref: FORK-V2`), welcome (`FORK-WELCOME`), starters, step limit, model and **Editor notes** all equal v2's; fork meta holds `parent_project_id` = the source project, `parent_entity_id` 15, `parent_version_id` 17 ([j1-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-8.png)) | the browser is on the fork; one version; configuration of v2 preserved incl. Editor notes; fork marked as forked | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-4.png) |
| 5 | Target project → Agents, card view, then table view: "Forked from" | both views show a fork-branch icon next to the agent whose tooltip reads "Forked from - <source agent name>"; it is **not clickable** (`aria-disabled`, no `href`; `IconLinkWithToolTip` is rendered `disabled` in the card and in the name cell); TMS 0670 / 0678 expect a working link ⚠ ([j1-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-9.png), [j1-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-10.png), [j1-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-11.png), [j1-11h.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-11h.png)) | a "Forked from" indicator in card and in table view | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-5.png) |
| 6 | Open the fork, rename it, **Save**; reopen the source | the fork is saved as `…-renamed`; the source (<old PID>/15) keeps its own name ([j1-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j1-13.png)) | fork renamed, source unchanged | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-6.png) |
| 7 | Clean up (API) | fork 1147 and source 15 deleted | fixtures deleted | [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-7.png) |

Step numbers are stable: the spec's `step(n, …)` blocks use the same numbers and titles. A step changes in both places at once.

Docs vs observed:
- Old docs (`asp/forking.mdx`) and TMS 0678: "Forked from" link "is visible in both Card View and Table View … click navigates to the original". Old app: an icon with a tooltip that names the source, not clickable in either view (code: `IconLinkWithToolTip` is passed `disabled` in `EntityCard.jsx` and `DataTableNameCell.jsx`). The observed behaviour is the expectation here (indicator present in both views).
- Old docs say a non-latest version "may cause validation errors"; none seen when forking v2 of 3.
- TMS 0678 step 6 "Version 2 only": the old app keeps the content of v2 but names the single version `base`.
- TMS 3760 / 3762 (Editor notes in the dialog; carried to the fork): confirmed. Notes are plain read-only text in the dialog and equal in the fork.

Control run for J1: fork the same version into the other project **without** the Got it step: if the copy is right but the landing differs, the defect is in the post-fork navigation. Without a second project: `controls/ctrl-fork-same-project.js` forks into the (invisibly preselected) source project.
