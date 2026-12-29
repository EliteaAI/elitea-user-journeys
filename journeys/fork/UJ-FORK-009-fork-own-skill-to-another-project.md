---
id: "UJ-FORK-009"
title: "Fork my own skill (a non-base version) into another project: the copy keeps text, tags, licence, extra frontmatter and icon, and says where it came from"
priority: "1"
area: "fork"
feature: "forking"
round_journey: "J9"
spec: "specs/fork/journeys/UJ-FORK-009-fork-own-skill-to-another-project.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2602, 2603, 4918, 4924"
written: "2026-12-28 maryna-apanasik"
report: "reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-009.md"
---

# UJ-FORK-009 — Fork my own skill (a non-base version) into another project: the copy keeps text, tags, licence, extra frontmatter and icon, and says where it came from

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Take a skill of mine that has two versions, fork its **v2** into another project, and find there one independent copy that holds v2's text, tags, licence and extra frontmatter key, the icon, and a link back to the original; fork the same skill twice and get two independent copies; export a published skill from Discover and add it to an agent from Discover |
| Old app path | Skills → open my skill → VERSION dropdown **v2** → ⋮ → **Fork** → "Fork parameters" (PROJECT, MAIN ENTITY) → **Fork** → "Fork Complete" → **Got it** (opens the copy in the target project). Copy: Information → "Forked from". Discover → card → ⋮ → **Export**; **Add to Agent** |
| Old TMS / auto cases | ELITEA-2602, 2603, 4918, 4924 |
| NG app equivalent | **None for the fork itself.** A skill has no Fork item (editor toolbar: Discard, Save, Publish, Export, Delete; list row menu: Try it, Use in a chat, Export, Delete) and no project picker. The closest path is Publish → Marketplace listing → **Add to an agent**, which makes the copy in the same project (`attachPublicSkill`, `features/skills/api/skillPublishApi.ts`) |
| Spec | [`UJ-FORK-009-fork-own-skill-to-another-project.js`](../../specs/fork/journeys/UJ-FORK-009-fork-own-skill-to-another-project.js) · `RUN_PID=<your project> ./run.sh UJ-FORK-009` from `specs/fork/` |
| Evidence (latest run) | [UJ-FORK-009 evidence](../../evidence/fork/UJ-FORK-009.md) |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/fork.md) |

**Needs.** A project where you may create, publish and unpublish skills and create agents, and the permission to fork. **The new app cannot fork a skill into another project, so no second project is needed to run the spec**; on dev the target was the team project "Bugs & Features". This journey does not repeat UJ-FORK-006 (a Catalog skill, its files and run setting, the agent answer) or UJ-SKILL-005 / UJ-SKILL-010 (which leave Fork out); permissions of a Viewer are UJ-FORK-003. Fixtures: skill `qa5-fk9-<run>` (licence MIT, compatibility, custom key `fk9-extra`, tags qa5 / fk9-a / fk9-b, an icon; v2 with the seal `FORK9-V2-<run>`, licence Apache-2.0 and the extra tag fk9-v2), agents `QA5-Fork9-A-<run>` and `-B-<run>`. Seals `FORK9-BASE-<run>`, `FORK9-V2-<run>`, `FORK9-EDIT-<run>`.

## Steps

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-28, run 12281049) | New app — expected (observable in UI) |
|---|---|---|---|
| 0 | Seed two agents (API); import the skill ZIP; pick an icon; create version v2 with its own seal, licence and tag | Skill from an imported SKILL.md: licence MIT, `compatibility`, custom key under `metadata`, tags qa5 / fk9-lic; there is **no licence field** in the dev UI (it lives in the SKILL.md header). v2 added with its own tags and licence. The **icon belongs to the version** and is set from the avatar on the default version; on v2 the avatar did not open the picker | the source v2 shows its text, licence Apache-2.0, the tag fk9-v2, and the skill has an icon |
| 1 | Open the menu of the source v2 | Skill page: VERSION dropdown **v2** → ⋮ → menu **VERSION**: Set as a default · Export · Share · Compare versions · **Fork** · Publish · Delete; **SKILL**: Share · Pin to top · Run History · Delete skill | a **Fork** item is there (editor toolbar or list row menu) **(D1: absent)** |
| 2 | Fork it: project picker, Fork, Fork Complete, Got it | "Fork parameters": PROJECT "Select project" (**Fork** disabled until chosen), the list holds only **Bugs & Features** (the current project, Private, is left out); MAIN ENTITY: name, "Type: skill", **Show details** with the description and the **v2** instructions. **Fork** → "Fork Complete: FORKED: 1 Skills: qa5-fk9-lic-…" → **Got it** opens the copy and the project switches to the target | a Fork dialog with the same parts **(D1)** |
| 3 | Closest NG path: publish v2 to the Marketplace | not walked on dev (publish fails there on `user_token`, see UJ-FORK-006) | the version dropdown lists the published version |
| 4 | Add to an agent from the listing | dev **Add to Agent** (Discover preview): dialog "Add a skill to your agent(s)" with an **Agents** list, buttons **Add & Test** and **Add**; the agent then carries the skill and **no new copy** was made (the project's existing copy was attached) | the agent shows the skill, and it is a copy, not the original |
| 5 | Open the copy | Copy (id 220 in the target): one version **base**, text of **v2**, tags of v2 (qa5, fk9-v2), `frontmatter` of v2 (licence Apache-2.0, `fk9-extra` v2 value, compatibility), **no icon** (v2 has none). A fork of the **base** version (second fork): icon, tags and licence MIT kept, text of base | one version **base**, v2 text, tags qa5 and fk9-v2, licence Apache-2.0, the extra key, the icon, editable |
| 6 | Lineage | copy page → **Information** → **Forked from:** `<original name>` (link "Go to original skill", opens the original in its project); the Skills list card shows a **fork mark**; API meta `parent_entity_id`, `parent_project_id`, `parent_version_id` (= the forked version), `parent_author_id` | "Forked from <name>" with a link, and a fork mark on the card **(D2: neither)** |
| 7 | The same skill twice | Fork of v2, then of the base version, into the same project: **two skills with the same name** (ids 220, 221), each marked forked, no name clash message; editing one copy leaves the other and the source unchanged. **Add to Agent** from Discover to a second agent reuses the copy the project already has | a second Add to another agent attaches the same copy: the project holds the original and one copy |
| 8 | Export from the published listing | Discover → card → ⋮ → **Export / Fork / Share / Run History**; **Export** downloads `code-reviewer.v10.md` (a skill with no files is one SKILL.md with a metadata header: name, description, tags, version) | the listing offers **Export** **(D3: absent)** |
| 9 | Edit the copy; the original stays | copy edited by the seal `FORK9-EDIT-…`; the other copy, the source v2 and the base are unchanged | the copy shows the edit after a reload; the original v2 keeps `FORK9-V2-…` |
| 10 | Clean up | deleted by id (see the report) | unpublish, delete agents, copy, original |

Old-app screens (round folder `old/`, not published): `j9-1-fork-dialog`, `j9-2-fork-projects`, `j9-3-fork-complete`, `j9-4-copy-opened`, `j9-6-second-fork-dialog`, `j9-8-second-copy-opened`, `j9-9-copy-information`, `j9-10-forked-from-click`, `j9-11-bf-list-forks`, `j9-13-discover-preview`, `j9-15-add-to-agent`.

Not walked: **fork failures** (target without the model, a partial result 207): the QA account has no project that lacks the model, and a partial result cannot be provoked from the UI. Docs vs observed: the old docs (`asp/forking.mdx`) describe forking agents, pipelines and toolkits only; a skill's Fork item is in the VERSION menu, not in a row menu. TMS ELITEA-2602 step 16 ("same custom icon") holds only for a version that has the icon: the icon is stored with the version, and v2 had none, so its fork has none.

#### TMS cases checked (dev = source of truth; NG run 12281656)
Cases in plan: 4 · Run: 5 · Same: 2 · Differs: 3 · Blocked: 0 · Not run: 10

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2602 | Fork Skill End-to-End, steps 1-2: create the skill with all fields and save | Skill created with all fields and saved | PARTLY RUN: skill made by importing a SKILL.md (dev UI has no licence field); saved | SAME | none (seed passed, UJ-FORK-009-0.png) | none |
| ELITEA-2602 | Fork Skill End-to-End, steps 3-5: open the menu, Fork is present, click it | Menu opens; Fork visible and clickable; Fork dialog opens | WORKS | DIFFERS | no Fork item in the editor toolbar, the ⋮ menu or the card actions (spec step 1, UJ-FORK-009-1.png, UJ-FORK-009-1-editor-menu.png, UJ-FORK-009-1-card.png); dev has it in the VERSION menu | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2602 | Fork Skill End-to-End, steps 6-11: Main entity card, project dropdown without the current project, pick target, Fork | Card shows name and details; dropdown lists other projects only; fork completes with a success message | WORKS | DIFFERS | dialog not reachable, no project picker for a skill (spec step 2, UJ-FORK-009-2.png) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2602 | Fork Skill End-to-End, steps 12-16: find the copy, name, text, tags, licence, run settings, icon | Copy matches the original, tags kept, licence kept, same icon | TMS OUTDATED: copy keeps text, tags, licence and extra frontmatter; the icon is kept only if the forked version has it (stored with the version) | NOT RUN: no copy can be made (D1), steps 3-9 of the run not run | none | none |
| ELITEA-2602 | Fork Skill End-to-End, step 17: lineage metadata | parent_entity_id, parent_project_id, parent_version_id shown | WORKS | NOT RUN: no copy can be made (D1); code read: no "Forked from" link or fork mark for skills (D2) | code read only, not a run result | not filed (D2) |
| ELITEA-2602 | Fork Skill End-to-End, steps 18-20: edit the copy, the original stays unchanged | Edit saved; original instructions unchanged | WORKS | NOT RUN: no copy can be made (D1), edit step not run | none | none |
| ELITEA-2603 | Fork Non-Base Skill Version, steps 1-5: create skill, save, add version v2-enhanced, select it | Skill with base and v2 versions, v2 selected | WORKS | SAME | none (seed made v2 with its own text, licence and tag, UJ-FORK-009-0.png) | none |
| ELITEA-2603 | Fork Non-Base Skill Version, steps 6-9: Fork modal shows v2 details, pick target, fork | Modal shows v2 text and tags; fork completes | WORKS | DIFFERS | no Fork item and no project picker for a skill (spec steps 1-2, UJ-FORK-009-1.png, UJ-FORK-009-2.png) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2603 | Fork Non-Base Skill Version, steps 10-15: open the copy, version named base, v2 text, v2 tags and licence, no base content | Copy has version base, v2 instructions, tags v2-tag and enhanced, licence and run settings kept | WORKS | NOT RUN: no copy can be made (D1), steps 3-9 of the run not run | none | none |
| ELITEA-4918 | Save As Version, publish, fork, add from Discover, step 1: Save As Version v2 | Version v2 opens with Files - 2 | NOT RUN: not walked in this journey (files are covered by UJ-FORK-006) | NOT RUN: dev not run | none | none |
| ELITEA-4918 | Save As Version, publish, fork, add from Discover, step 2: publish v2 | The skill is published | NOT RUN: publish fails on dev (user_token), as in UJ-FORK-006 | NOT RUN: dev not run (on NG the Publish button stayed disabled with every field filled, cause not isolated, UJ-FORK-009-3-error.png) | none | none |
| ELITEA-4918 | Save As Version, publish, fork, add from Discover, step 3: Export from Discover | The ZIP contains all the files | PARTLY RUN: Export from the Discover preview downloads a .md for a skill without files; the ZIP with files was not walked | NOT RUN: blocked, retry cap reached; code read: the NG listing has no Export (D3) | code read only, not a run result | not filed (D3) |
| ELITEA-4918 | Save As Version, publish, fork, add from Discover, step 4: Fork from the Discover preview into Project B | Fork Complete lists the skill; the fork opens with Files - 2 | PARTLY RUN: Fork item is in the Discover preview menu; the fork was walked from the skill's VERSION menu, files not walked | NOT RUN: blocked, retry cap reached | none | none |
| ELITEA-4918 | Save As Version, publish, fork, add from Discover, step 5: Add to Agent from Discover | The skill attached to the agent has all the files | PARTLY RUN: Add to Agent attaches the project's existing copy; file counts not checked | NOT RUN: blocked, retry cap reached | none | none |
| ELITEA-4924 | Agent with a file skill exports as .agent.zip and imports into another project, steps 1-5: export, import, open skill, test agent | ZIP downloads, import lists agent and skill, skill shows Files - 2, agent answers with the expected text | NOT RUN: not walked in this journey (agent export and import belong to UJ-AGENT-006) | NOT RUN: dev not run | none | none |

#### Extra features in NG and notes (not defects)
- NG has a **License / Compatibility / Allowed tools / Argument hint** form in the skill settings; dev shows no licence field (it is a SKILL.md header key).
- NG listing: "Try it", "Use in a chat", "Add to a conversation" (forks first), **Version** picker; dev's Discover preview has Run and Add to Agent.
