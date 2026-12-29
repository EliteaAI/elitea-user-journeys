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

Extra check run for J1: fork the same version into the other project **without** the Got it step: if the copy is right but the landing differs, the defect is in the post-fork navigation. Without a second project: `controls/ctrl-fork-same-project.js` forks into the (invisibly preselected) source project.

#### TMS cases checked (dev = source of truth; NG run 12281705)

Cases in plan: 9 · Run: 33 · Same: 20 · Differs: 12 · Blocked: 0 · Not run: 12

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0668 | Fork complete link: steps 1-3 fork, title, "Got it" shown | Fork completes; title "Fork Complete"; "Got it" shown and active | WORKS | DIFFERS | No "Fork Complete" view and no "Got it": the dialog closes with the notice "A copy was created in the chosen project." (spec step 3, j1-3.png) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-0668 | Fork complete link: step 4 click "Got it" | Browser opens the forked agent in the target project | WORKS | DIFFERS | The browser stays on the source agent; the copy has to be found in the target project (spec step 4, j1-4.png) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-0668 | Fork complete link: step 5 go back | Browser returns to the source agent | NOT RUN: not walked in this journey | NOT RUN: not walked in this journey | none | none |
| ELITEA-0670 | "Forked from" in card and table: steps 1-3 agent card view, click link | Link on the card; click opens the source agent | TMS OUTDATED: fork-branch icon with a tooltip naming the source, not clickable | DIFFERS | Card shows the text "Forked from" with a hint to use the table; not a link (spec step 5, j1-5.png, ctrl-ng-list-card.png). NG is closer to the TMS than dev | none (info: NG closer to the TMS) |
| ELITEA-0670 | "Forked from" in card and table: steps 4-6 agent table view, click link | Link in the row; click opens the source agent | TMS OUTDATED: tooltip icon, not clickable | DIFFERS | Table row has a "Forked from" link that opens the source agent (spec step 5, ctrl-ng-list-table.png). Dev has no clickable link | none (info: NG closer to the TMS) |
| ELITEA-0670 | "Forked from" in card and table: steps 7-10 pipelines, card and table | Same link on forked pipelines, working | NOT RUN: not walked in this journey (pipeline fork left out of this journey) | NOT RUN: not walked in this journey | none | none |
| ELITEA-0672 | Fork keeps configuration: steps 1-3 record source, fork, open the copy | Values recorded; fork completes; copy version opens | WORKS | SAME | NG opens the copy by its id because there is no "Got it" landing (see ELITEA-0668) | none |
| ELITEA-0672 | Fork keeps configuration: steps 4-5 name and system prompt | Name and prompt match the source exactly | WORKS | SAME | none | none |
| ELITEA-0672 | Fork keeps configuration: step 6 LLM model | Same model selected | WORKS | NOT RUN: the model was not compared separately on NG | none (report I1 says the config is identical) | none |
| ELITEA-0672 | Fork keeps configuration: step 7 tools list | Same tools listed, credentials blank | NOT RUN: not walked in this journey | NOT RUN: not walked in this journey | none | none |
| ELITEA-0672 | Fork keeps configuration: step 8 description | Description matches the source | NOT RUN: not walked in this journey | NOT RUN: not walked in this journey | none | none |
| ELITEA-0676 | Fork wizard in fork mode: steps 1-2 open Fork, check title | Wizard opens; title "Fork parameters" | WORKS | SAME | none | none |
| ELITEA-0676 | Fork wizard in fork mode: steps 3-4 project list, source excluded | List filled; source project not in it | WORKS | SAME | Source project is not offered (spec step 2, j1-2-options.png) | none |
| ELITEA-0676 | Fork wizard in fork mode: step 5 pick a target, Fork becomes active | Fork button becomes active after the pick | WORKS | DIFFERS | Fork is already enabled before any project is picked; the source project is preselected invisibly (spec step 2, j1-2.png, ctrl-fork-no-project.png) | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| ELITEA-0676 | Fork wizard in fork mode: step 6 button label | Button reads "Fork" | WORKS | SAME | none | none |
| ELITEA-0678 | Single version forked: step 1 open agent, switch to v2 | Version 2 is active | WORKS | SAME | none | none |
| ELITEA-0678 | Single version forked: step 2 Fork from the menu | Wizard opens titled "Fork parameters" | WORKS | SAME | none | none |
| ELITEA-0678 | Single version forked: step 3 pick target, Fork active | Target selected; Fork becomes active | WORKS | DIFFERS | Fork is enabled with nothing picked (spec step 2, j1-2.png) | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| ELITEA-0678 | Single version forked: step 4 fork, progress, "Fork Complete" | Progress, then "Fork Complete" | WORKS | DIFFERS | Dialog closes with a notice, no "Fork Complete" (spec step 3, j1-3.png) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-0678 | Single version forked: step 5 copy in the target list | Agent is in the target list | WORKS | SAME | none | none |
| ELITEA-0678 | Single version forked: step 6 versions of the copy | Exactly one version (Version 2 only) | WORKS | DIFFERS | Dev names the single version "base"; NG keeps the source version name "v2" (spec step 4, j1.json info row) | none (info I1: NG keeps the name, closer to the TMS) |
| ELITEA-0678 | Single version forked: steps 7-8 "Forked from" in card and table, click | Link in both views; click opens the source | TMS OUTDATED: tooltip icon, not clickable in either view | DIFFERS | Card shows text "Forked from"; table row has a link that opens the source (spec step 5, j1-5.png) | none (info: NG closer to the TMS) |
| ELITEA-1893 | Fork a version to another project: step 1 select the version | Chosen version is active | WORKS | SAME | none | none |
| ELITEA-1893 | Fork a version to another project: steps 2-4 menu, wizard, pick a different project | Wizard opens; target selected | WORKS | SAME | none | none |
| ELITEA-1893 | Fork a version to another project: step 5 entity cards | Main agent (and dependencies) shown | WORKS | SAME | Main entity shown with "Type: agent"; no nested dependencies in this journey | none |
| ELITEA-1893 | Fork a version to another project: step 6 click Fork | Fork starts | WORKS | SAME | none | none |
| ELITEA-1893 | Fork a version to another project: step 7 "Got it", open the copy | User lands on the copy in the target project | WORKS | DIFFERS | No "Got it"; the browser stays on the source agent (spec steps 3-4, j1-3.png, j1-4.png) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-1893 | Fork a version to another project: step 8 copy matches the source | Instructions and configuration match | WORKS | SAME | Instructions, welcome message and Editor notes of v2 are in the copy (spec step 4, j1-4.png) | none |
| ELITEA-1893 | Fork a version to another project: step 9 delete the copy | Copy deleted | NOT RUN: cleaned up over the API only, not checked in the UI | NOT RUN: cleaned up over the API only, not checked in the UI | none | none |
| ELITEA-3760 | Editor notes in the fork dialog: steps 1-4 open agent, Editor notes section | Notes section visible with the value | NOT RUN: notes were checked in the fork dialog, not on the agent page | NOT RUN: notes were checked in the fork dialog, not on the agent page | none | none |
| ELITEA-3760 | Editor notes in the fork dialog: steps 5-7 menu, Fork, header | Dialog titled "Fork parameters" | WORKS | SAME | none | none |
| ELITEA-3760 | Editor notes in the fork dialog: steps 8-11 Show details, sections present | Details expand; standard sections listed | WORKS | NOT RUN: the details link and the section list were not recorded on NG | none | none |
| ELITEA-3760 | Editor notes in the fork dialog: steps 12-14 EDITOR NOTES section and content | Section and its text shown | WORKS | SAME | Notes are plain read-only text in both apps (spec step 2, j1-2.png) | none |
| ELITEA-3760 | Editor notes in the fork dialog: steps 15-20 styling, expand icon, compare with other sections | Same visual pattern as other sections | NOT RUN: not walked in this journey | NOT RUN: not walked in this journey | none | none |
| ELITEA-3762 | Editor notes carried to the copy: steps 1-2 open the source agent | Agent page opens | WORKS | SAME | none | none |
| ELITEA-3762 | Editor notes carried to the copy: steps 3-4 notes section and value on the agent page | Notes shown on the agent page | NOT RUN: notes were checked in the fork dialog, not on the agent page | NOT RUN: notes were checked in the fork dialog, not on the agent page | none | none |
| ELITEA-3762 | Editor notes carried to the copy: step 5 note the agent id | Id recorded | WORKS | SAME | none | none |
| ELITEA-3762 | Editor notes carried to the copy: step 6 menu, Fork | Dialog opens | WORKS | SAME | none | none |
| ELITEA-3762 | Editor notes carried to the copy: steps 7-8 project select shows and takes the source project | Source project shown and selectable | TMS OUTDATED: nothing is preselected and the source project is not in the list | DIFFERS | Source project is not in the list but is preselected invisibly; Fork is enabled without a pick (spec step 2, j1-2.png) | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| ELITEA-3762 | Editor notes carried to the copy: step 9 other parameters shown | Description, instructions and other sections visible | WORKS | NOT RUN: the sections were not recorded on NG | none | none |
| ELITEA-3762 | Editor notes carried to the copy: steps 10-12 Fork, wait, open the new agent | Progress, then navigation to the new agent | WORKS | DIFFERS | Dialog closes with a notice; no navigation to the copy (spec step 3-4, j1-3.png, j1-4.png) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-3762 | Editor notes carried to the copy: steps 13-14 copy page loads, name | Name shows as a fork (TMS: "(forked)" suffix) | TMS OUTDATED: the copy keeps the source name, no suffix | SAME | none | none |
| ELITEA-3762 | Editor notes carried to the copy: steps 15-18 notes in the copy match the source | Notes present and identical | WORKS | SAME | Editor notes of v2 are in the copy (spec step 4, j1-4.png) | none |
| ELITEA-3762 | Editor notes carried to the copy: steps 19-20 source still unchanged | Source page loads; notes unchanged | PARTLY RUN: source reopened and name unchanged; notes not rechecked | PARTLY RUN: source reopened and name unchanged; notes not rechecked | none | none |
| ELITEA-4312 | Fork keeps all data of a published agent: steps 1-11 | Catalog agent forked; all data identical | NOT RUN: not walked in this journey (forking a published Catalog agent is covered by UJ-AGENT-006) | NOT RUN: not walked in this journey | none | none |

#### Extra features in NG and notes (not defects)

- The copy's single version keeps the source version's name (v2); the old app renames it "base". The configuration is the same.
- "Forked from": the old app shows a fork-branch icon with a tooltip that names the source, and it is not clickable in card or table view. NG shows the text "Forked from" in the card (with a hint to use the table) and a clickable link in the table that opens the source. NG is closer to the TMS cases than the old app.
- After Fork, NG shows the notice "A copy was created in the chosen project." (the missing "Fork Complete" view is tracked in [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951), open; Fork enabled with no project picked is tracked in [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950), open).
- Source-project exclusion works: with two projects the list holds only the other project.
- Editor notes are shown read-only in the dialog and travel with the copy, as in the old app.
- Forking a pipeline, a toolkit or a published Catalog agent, and the permission to fork, are not covered by this journey.
