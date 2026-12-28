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

#### TMS cases checked (dev = source of truth; NG not run, see the report)
Cases in plan: 4 · Run on dev: 4 (in part) · Run on NG: 1 (steps 0-2 ran; steps 3-9 not run, retry cap) · Same: 0 · Differs: 0 · Not judged: 4

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2602 | Skill fork end to end (steps 3–20) | WORKS: Fork item in the VERSION menu, "Fork parameters" without the current project, MAIN ENTITY with details, "Fork Complete" → "Got it" opens the copy, tags / licence / extra frontmatter kept, "Forked from" link and `parent_*` lineage, copies independent. Icon kept only if the forked version has it (the icon is stored with the version). Not run: the original edited after the fork | FAIL (steps 1-2) | no Fork item on a skill (D1, reproduced); no lineage in the UI (D2, code read) | not filed |
| ELITEA-2603 | Fork a non-base version: the copy is named base, has the v2 text and tags | WORKS: copy `base`, v2 text, v2 tags, v2 licence and custom key | NOT RUN | needs a run past the Publish step (NG path: Publish, Add to an agent) | not filed |
| ELITEA-4918 | Fork and Add from Discover keep files (steps 3–5) | WORKS in part: Export from the Discover preview downloads the skill (`.md` for a skill without files); Add to Agent attaches the project's copy. Files and publish not walked here (UJ-FORK-006) | NOT RUN | code read: the NG listing has no Export (D3) | not filed |
| ELITEA-4924 | Agent with a file skill exports as .agent.zip and imports into another project | not walked (agent export/import with another project; belongs to the agent journeys, UJ-AGENT-006) | NOT RUN | not judged | none |

#### Extra features in NG and notes (not defects)
- NG has a **License / Compatibility / Allowed tools / Argument hint** form in the skill settings; dev shows no licence field (it is a SKILL.md header key).
- NG listing: "Try it", "Use in a chat", "Add to a conversation" (forks first), **Version** picker; dev's Discover preview has Run and Add to Agent.
- The target-project fork failure cases (a project without the model; partial result 207) were not arranged: the QA account has one demo project and no project that lacks the model.
