---
id: "UJ-FORK-006"
title: "Fork a Catalog skill to edit it: read-only until forked, the fork keeps its files and works in an agent"
priority: "1"
area: "fork"
feature: "forking"
round_journey: "J6"
spec: "specs/fork/journeys/UJ-FORK-006-fork-catalog-skill.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4196, 2602, 4918, 2603"
written: "2026-12-28 maryna-apanasik"
report: "reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-006.md"
---

# UJ-FORK-006 — Fork a Catalog skill to edit it: read-only until forked, the fork keeps its files and works in an agent

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Take a skill from the Catalog: see that it cannot be edited there, make your own copy (of a non-base version), find the copy with its files, run setting and text, edit it, see that the original stays as it was, and have an agent answer with your edit and with the copied reference file |
| Old app path | Skills → **Discover** → open a skill → ⋮ → **Fork** → "Fork parameters" (PROJECT, MAIN ENTITY) → **Fork** → "Fork Complete" → **Got it** (opens the copy); for your own skill: ⋮ (VERSION menu) → **Fork** |
| Old TMS / auto cases | ELITEA-4196, 2602, 4918, 2603 |
| NG app equivalent | Marketplace → Kind **Skills** → listing (**Version** picker, instructions as text, **Add to an agent** / **Add to a conversation**). There is **no Fork item on a skill** and no project picker: the copy is made in the project of the agent (`attachPublicSkill`, `forkPublicSkill` in `features/skills/api/skillPublishApi.ts`) |
| Spec | [`UJ-FORK-006-fork-catalog-skill.js`](../../specs/fork/journeys/UJ-FORK-006-fork-catalog-skill.js) · `RUN_PID=<your project> ./run.sh UJ-FORK-006` from `specs/fork/` (harness of `specs/skill/`) |
| Control | [`ctrl-fork-base-files.js`](../../specs/fork/controls/ctrl-fork-base-files.js): publishes the BASE version (which has the files) and opens the copy |
| Evidence (latest run) | [UJ-FORK-006 evidence](../../evidence/fork/UJ-FORK-006.md) |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/fork.md) |

**Needs.** A project where you may create, publish and unpublish skills, create agents, fork, and chat with a model. The model budget of the project must not be used up (step 8). **Fork into another project is not part of this journey on NG**: the new app offers no way to choose a target project for a skill, and the QA account has one project on demo. On dev the target was the team project "Bugs & Features" (fork copies, agent and chat deleted afterwards). Fixtures: skill `qa5-fk6-<run>` (SKILL.md, `references/rules.md` with `-- FORK6-RULE --`, `scripts/calc.py`; seals `FORK6-BASE-<run>`, `FORK6-V2-<run>`, `FORK6-EDIT-<run>`), agent `QA5-Fork-Agent-<run>`. The script is shipped but never run (no code sandbox on demo, [#3881](https://github.com/elitea-ng/elitea-platform/issues/3881) (open)).

## Steps

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-28) | New app — expected (observable in UI) |
|---|---|---|---|
| 0 | Seed an agent over the API; import the skill ZIP `qa5-fk6-<run>.zip` | **Add → Import from file** → "Import parameters": PROJECT (Private), MAIN ENTITY `qa5-fk6-…`, "Type: Skill \| Version: base" → Import opens the skill: tab **Files – 2**, RUN SETTINGS accordion (collapsed) | the skill is imported and listed; agent exists |
| 1 | Turn **Ignore project context** on (dev: untick **Include project context**), add the tag `qa5`, Save | Save → "Skill saved"; API `run_settings`: `ignore_project_context: true`, model "gpt-6-luna" (project default) | after a reload the base version reads **Files (2)** and the switch is on |
| 2 | Create version `v2`, change the seal `FORK6-BASE-…` to `FORK6-V2-…`, Save | **Save As Version** → "Create version" `v2` → v2 opens with **Files – 2**, run setting kept; seal edited in the `</>` editor | v2 keeps **Files (2)** and the switch **(D1: Files (0), [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (closed, still reproduces))** |
| 3 | Publish v2 (version name `qa5-fk6-pub-<run>`, category) | not walked on dev: the publish wizard fails on dev (`user_token`) and the Catalog is shared; an existing Catalog skill (`code-reviewer`, not mine) was forked instead | version dropdown lists the published version |
| 4 | Open the Catalog entry | Skills → **Discover** → card → preview: name, description, **INSTRUCTIONS** as text, buttons **Run** and **Add to Agent**, ⋮ menu **Export / Fork / Share / Run History**. No Run settings, no Save, no text box ([j6-catalog-preview-menu.png](#evidence)) | listing shows the v2 text, no text box, no Save, no run settings; the page says "add it to your project and trust the copy" |
| 5 | Fork it: dev ⋮ → **Fork**; NG **Add to an agent** (agent, agent version, **Attach**) | "Fork parameters": PROJECT "Select project" (**Fork** disabled until chosen), MAIN ENTITY name + "Type: skill", **Show details** (description, instructions). From the Catalog the list holds **Private** and **Bugs & Features**; from your own skill it holds only **Bugs & Features** (current project left out). "Fork Complete": "FORKED: 1 Skills: qa5-fk6-…" → **Got it** opens the copy in the target project | the agent's Skills card shows the skill; the project has one new skill, the copy |
| 6 | Open the copy | catalog copy: editable, name, description, tags (Development, review) kept, **Files – 0** (that skill has none). Copy of own **v2**: project switched to the target, one version **base** with the **v2 text**, **Files – 2** (`rules.md` opens: `-- FORK6-RULE --`), run setting kept, API meta `parent_entity_id`, `parent_project_id`, `parent_version_id` = the source v2 | the copy reads **Files (2)** with both rows, v2 text, switch on, instructions box editable, one version **base** |
| 7 | Edit the copy (seal → edit), Save; open the original v2 | copy saved with the edit; source v2 unchanged | copy shows the edit after a reload; the original v2 keeps `FORK6-V2-…` |
| 8 | Chat with the agent: "Run the QA5 fork check using the `<skill>` skill." | agent in the target project, copy attached via API: two step rows "Skill: qa5-fk6-…", reply "QA5 fork check complete. FORKEDIT-12280530 / -- FORK6-RULE --" | reply has the edit seal and `-- FORK6-RULE --`, not the v2 seal |
| 9 | Clean up | fixtures deleted (dev: see the report) | unpublish, delete agent, copy, original, chat |

<a id="evidence"></a>Old-app screens (round folder `old/`, not published): `j6-catalog-preview-menu`, `j6-catalog-fork-dialog`, `j6-catalog-fork-projects`, `j6-catalog-fork-details`, `j6-version-menu`, `j6-own-fork-projects`, `j6-fork-complete`, `j6-copy-opened-in-bf`, `j6-copy-files`, `j6-copy-edited`, `j6-agent-reply`, `j6-catalog-copy-opened`.

Docs vs observed: the old docs (`asp/forking.mdx`) and the NG docs (`how-tos/agents-pipelines/forking.mdx`) describe forking agents, pipelines and toolkits only; none of them says that a skill can be forked, or that a Catalog skill is read-only. ELITEA-4196 expects a "Run settings accordion, read-only" on the Catalog page and an error text "Published skills from catalog are read-only…": dev shows no accordion at all on the Catalog preview and no error text; the only guidance is the **Fork** menu item. ELITEA-2602 step 9 (current project not in the list) holds on dev for your own skill, not for a Catalog skill (the list there includes the current project, as you fork into your own project).

Control: if step 6 shows **Files (0)** or the switch off, run `./run.sh ctrl-fork-base-files`. It publishes the BASE version (which has the files). On 2026-12-28 the published snapshot itself already had Files (0) and the switch off, so the loss happens at **Publish**, not at the copy (D2, D3).

#### TMS cases checked (dev = source of truth; NG run 12281010)
Cases in plan: 4 · Run: 26 · Same: 8 · Differs: 17 · Blocked: 0 · Not run: 4

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2602 | Fork Skill End-to-End, steps 1–2: create a skill with all fields and save | Skill created with all fields populated and saved | PARTLY RUN: skill imported from a ZIP, tag and run setting set; icon, licence and several tags not set | PARTLY RUN: imported the same way, Files (2) and the switch on after reload (spec steps 0–1); icon, licence, several tags not set | none | none |
| ELITEA-2602 | Fork Skill End-to-End, steps 3–5: overflow menu, Fork present, click | Menu with actions, Fork visible and clickable, fork dialog opens | WORKS | DIFFERS | No Fork item on a skill; the copy is made with "Add to an agent" (spec step 5) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2602 | Fork Skill End-to-End, steps 6–8: Main entity card, expand, project dropdown | Card shows name, description, expands to full details; dropdown lists projects | WORKS | DIFFERS | No fork dialog, no Main entity card, no project dropdown (spec step 5) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2602 | Fork Skill End-to-End, step 9: current project not in the dropdown | Project A excluded from the options | WORKS | DIFFERS | No dropdown on NG. On dev it holds for your own skill; for a Catalog skill the list includes the current project | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2602 | Fork Skill End-to-End, steps 10–11: select the target project and fork | Project B selected; fork completes with a success message | WORKS | DIFFERS | No project choice; the copy is made in the agent's project. The QA account has one project on demo (spec step 5) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2602 | Fork Skill End-to-End, steps 12–13: open Project B's Skills and find the forked skill | Skills list loads; forked skill is listed | WORKS | DIFFERS | The copy is in the same project and shows on the agent's Skills card (spec step 5); no second project | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2602 | Fork Skill End-to-End, step 14: open the copy, fields match | Name, description, instructions match the original | WORKS | DIFFERS | Name, description and v2 text match; the copy has Files (0) and Ignore project context off (spec step 6) | [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open) · [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open) |
| ELITEA-2602 | Fork Skill End-to-End, steps 15–16: tags and custom icon preserved | Both tags, licence and run settings preserved; same icon | PARTLY RUN: tags kept on the Catalog copy (Development, review); icon not run | NOT RUN: tags and icon not compared on NG | none | none |
| ELITEA-2602 | Fork Skill End-to-End, step 17: lineage metadata | parent_entity_id, parent_project_id, parent_version_id shown | WORKS | NOT RUN: lineage on NG not checked | none (on dev the lineage was read from the API meta) | none |
| ELITEA-2602 | Fork Skill End-to-End, step 18: edit the copy and save | Changes saved | WORKS | SAME | none | none |
| ELITEA-2602 | Fork Skill End-to-End, steps 19–20: original unchanged | Original loads; its instructions unchanged | WORKS | SAME | none (spec step 7: the original v2 keeps its text) | none |
| ELITEA-2603 | Fork Non-Base Version, steps 1–2: create a skill with base instructions and save | Skill created with a base version and saved | WORKS | SAME | none (spec steps 0–1) | none |
| ELITEA-2603 | Fork Non-Base Version, steps 3–5: create v2-enhanced, two versions, select it | New version created; dropdown lists both; v2 selected | WORKS | DIFFERS | The new version opens with Files (0) instead of Files (2) (spec step 2) | [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (closed, still reproduces) |
| ELITEA-2603 | Fork Non-Base Version, steps 6–7: Fork and the dialog shows the v2 details | Fork dialog opens with the v2 instructions and tags | WORKS | DIFFERS | No Fork item; the Catalog listing shows the v2 text and "Add to an agent" is the only way (spec steps 4–5) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2603 | Fork Non-Base Version, steps 8–9: select Project B and complete | Project B selected; fork completes | WORKS | DIFFERS | No project choice; copy made in the agent's project (spec step 5) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2603 | Fork Non-Base Version, steps 10–11: open Project B's Skills and the forked skill | Skills list loads; forked skill opens | WORKS | DIFFERS | The copy is in the same project, opened from the agent's Skills card (spec steps 5–6) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-2603 | Fork Non-Base Version, step 12: version name is base | Version dropdown shows "base" | WORKS | SAME | none (spec step 6) | none |
| ELITEA-2603 | Fork Non-Base Version, step 13: instructions are the v2 text | Instructions contain the enhanced v2 content | WORKS | SAME | none (spec step 6) | none |
| ELITEA-2603 | Fork Non-Base Version, step 14: v2 tags, licence, extra keys, run settings preserved | Tags v2-tag and enhanced present; licence, extra keys and run settings kept | PARTLY RUN: run setting kept; tags, licence and extra keys of v2 not run | DIFFERS | The copy has Ignore project context off (spec step 6); tags, licence and extra keys not compared | [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open) |
| ELITEA-2603 | Fork Non-Base Version, step 15: the base content is absent | Content differs from the original base version | PARTLY RUN: the copy has one version with the v2 text; a separate check that the base text is absent was not run | SAME | none (spec step 6: v2 text, not the base text) | none |
| ELITEA-4196 | Catalog user must fork first, steps 1–3: find the published skill, open it, expand Run settings | Skill found; details shown; run settings displayed read-only | TMS OUTDATED: the Catalog preview shows name, description and instructions as text; there is no Run settings accordion | SAME | none (spec step 4: text only, no run settings) | none |
| ELITEA-4196 | Catalog user must fork first, steps 4–7: fields read-only, model not clickable, edit blocked, error text | Fields greyed out; model disabled; error "Published skills from catalog are read-only…" | TMS OUTDATED: no run settings fields and no error text; there is no text box and no Save to try | SAME | none (spec step 4: no text box, no Save, no run settings) | none |
| ELITEA-4196 | Catalog user must fork first, steps 8–9: click Fork and complete | Fork dialog opens; skill forked to User B's project | WORKS | DIFFERS | No Fork button; "Add to an agent" makes the copy (spec step 5) | [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| ELITEA-4196 | Catalog user must fork first, steps 10–11: open the copy's Run settings, all editable | Run settings shown and editable | PARTLY RUN: the copy is editable; the Catalog skill has no run settings to compare | DIFFERS | The copy is editable (same) but the run setting Ignore project context is lost (spec step 6) | [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open) |
| ELITEA-4196 | Catalog user must fork first, step 12: change model or settings and save | Changes saved | NOT RUN: changing the model in the copy was not run | NOT RUN: not run; the model control does not exist on NG | none | none |
| ELITEA-4918 | Version, publish, fork and Add from Discover keep files, step 1: Save As Version v2 | Version v2 opens with Files – 2 | WORKS | DIFFERS | v2 opens with Files (0) (spec step 2) | [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (closed, still reproduces) |
| ELITEA-4918 | Version, publish, fork and Add from Discover keep files, step 2: Publish wizard | The skill is published | NOT WORKING | DIFFERS | The publish wizard fails on dev with a `user_token` error; on NG publish works (spec step 3) but the published snapshot has Files (0) and the switch off | [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open) · [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open) |
| ELITEA-4918 | Version, publish, fork and Add from Discover keep files, step 3: Export from Discover | The ZIP contains all the files | NOT RUN: not walked on dev, export from Discover not run | NOT RUN: Export from Discover not walked on dev | none | none |
| ELITEA-4918 | Version, publish, fork and Add from Discover keep files, step 4: Fork in Discover, Fork Complete, copy opens with Files – 2 | Fork Complete lists the skill; the copy has Files – 2 | WORKS | DIFFERS | No Fork in the preview; the copy has Files (0) (spec step 6) | [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open) |
| ELITEA-4918 | Version, publish, fork and Add from Discover keep files, step 5: Add to Agent from Discover | The attached skill has all the files | PARTLY RUN: the copy attached to an agent by API was used and its reference file was followed; Add to Agent from Discover not walked | DIFFERS | "Add to an agent" makes a copy with Files (0) (spec steps 5–6); the agent reply was blocked by the usage budget (spec step 8) | [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open) |

#### Extra features in NG and notes (not defects)
- NG listing has a **Version** picker and a **Versions** list with Deprecate / Yank; "Try it" and "Use in a chat" run the listing untrusted; "Add to a conversation" forks the version first.
- Dev's Import dialog has a PROJECT picker; NG's has none.
- The agent step of the dev walk was done in the target project over the API (attach), the agent card was not walked (that is UJ-SKILL-002).

#### Defects
- **D1** (known, [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (closed, still reproduces)) a new skill version opens with **Files (0)**. Reproduced run 12281010 step 2.
- **D2** (Medium, new) the published snapshot and the copy lose **Ignore project context** (switch off), although the source had it on. Reproduced run 12281010 step 6 and an extra check run 12281002. Filed as [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open).
- **D3** (High, new) the published snapshot and the copy lose the package files (**Files (0)**), so the copy's agent cannot follow the reference file. Reproduced run 12281010 step 6 and an extra check run 12281002. Filed as [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open).
- **D4** (environment) the project's model usage budget is used up ("The usage budget for this work is used up"), so step 8 produced no answer (same on UJ-FORK-004's run).
