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

**Needs.** A project where you may create, publish and unpublish skills, create agents, fork, and chat with a model. The model budget of the project must not be used up (step 8). **Fork into another project is not part of this journey on NG**: the new app offers no way to choose a target project for a skill, and the QA account has one project on demo. On dev the target was the team project "Bugs & Features" (fork copies, agent and chat deleted afterwards). Fixtures: skill `qa5-fk6-<run>` (SKILL.md, `references/rules.md` with `-- FORK6-RULE --`, `scripts/calc.py`; seals `FORK6-BASE-<run>`, `FORK6-V2-<run>`, `FORK6-EDIT-<run>`), agent `QA5-Fork-Agent-<run>`. The script is shipped but never run (no code sandbox on demo, #3881).

## Steps

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-28) | New app — expected (observable in UI) |
|---|---|---|---|
| 0 | Seed an agent over the API; import the skill ZIP `qa5-fk6-<run>.zip` | **Add → Import from file** → "Import parameters": PROJECT (Private), MAIN ENTITY `qa5-fk6-…`, "Type: Skill \| Version: base" → Import opens the skill: tab **Files – 2**, RUN SETTINGS accordion (collapsed) | the skill is imported and listed; agent exists |
| 1 | Turn **Ignore project context** on (dev: untick **Include project context**), add the tag `qa5`, Save | Save → "Skill saved"; API `run_settings`: `ignore_project_context: true`, model "gpt-6-luna" (project default) | after a reload the base version reads **Files (2)** and the switch is on |
| 2 | Create version `v2`, change the seal `FORK6-BASE-…` to `FORK6-V2-…`, Save | **Save As Version** → "Create version" `v2` → v2 opens with **Files – 2**, run setting kept; seal edited in the `</>` editor | v2 keeps **Files (2)** and the switch **(D1: Files (0), #4389)** |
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

#### TMS cases checked (dev = source of truth; NG run 12281010, 2026-12-28)
Cases in plan: 4 · Run on dev: 4 (Catalog and own-skill parts) · Run on NG: 4 (copy side) · Same: 0 · Differs: 3 · Not judged: 1

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-4196 | A Catalog user cannot edit a published skill's run settings and forks it first (steps 1–12) | WORKS in part: the Catalog preview is text only (no Run settings, no Save); ⋮ → Fork gives an editable copy in your project, tags kept. Not observed: the read-only accordion, an error text, run settings of the Catalog skill (it has none), changing the model in the copy | DIFFERS | Listing is read-only (same), copy is editable (same). The copy does not keep **Ignore project context** (D2); the model/reasoning/max tokens control does not exist on NG by design | none filed (D2 draft in the report) |
| ELITEA-2602 | Skill fork end to end (steps 3–19) | WORKS in part: Fork dialog with MAIN ENTITY and Show details, project list without the current project, "Fork Complete", copy with the same text, tags and run setting, lineage `parent_*` in the API, independent after an edit (the original is unchanged). Not run: icon, licence, multiple tags, the lineage in the UI, the original edited after the fork | DIFFERS | No Fork item and no project choice on NG; the copy is made in the agent's project; the copy keeps text and one version `base`; it does not keep files or the run setting (D2, D3) | none filed |
| ELITEA-4918 | Save as version, publish, fork and Add from Discover keep all skill files | WORKS in part: v2 and the fork keep **Files – 2** and open `rules.md`. Not walked on dev: publish, export from Discover, Add to Agent from Discover | DIFFERS | v2 starts with Files (0) (D1, #4389, closed but reproduced); the published snapshot and its copy have Files (0) (D3). Export from Discover not run | [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (closed, reproduced) |
| ELITEA-2603 | Fork a non-base version: the copy is named `base`, has the v2 text and tags | WORKS: dialog shows the v2 text, the copy has one version `base` with the v2 text, run setting kept. Not run: tags of v2, base text absent in the copy | SAME (text, name) | The copy opens as `base` with the v2 text and not the base text. Tags, licence and extra frontmatter of v2 are not compared | none |

#### Extra features in NG and notes (not defects)
- NG listing has a **Version** picker and a **Versions** list with Deprecate / Yank; "Try it" and "Use in a chat" run the listing untrusted; "Add to a conversation" forks the version first.
- Dev's Import dialog has a PROJECT picker; NG's has none.
- The agent step of the dev walk was done in the target project over the API (attach), the agent card was not walked (that is UJ-SKILL-002).

#### Defects (unfiled; drafts in the report)
- **D1** (known, [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) closed) a new skill version opens with **Files (0)**. Reproduced run 12281010 step 2.
- **D2** (Medium, new) the published snapshot and the copy lose **Ignore project context** (switch off), although the source had it on. Reproduced run 12281010 step 6 and control run 12281002.
- **D3** (High, new) the published snapshot and the copy lose the package files (**Files (0)**), so the copy's agent cannot follow the reference file. Reproduced run 12281010 step 6 and control run 12281002.
- **D4** (environment) the project's model usage budget is used up ("The usage budget for this work is used up"), so step 8 produced no answer (same on UJ-FORK-004's run).
