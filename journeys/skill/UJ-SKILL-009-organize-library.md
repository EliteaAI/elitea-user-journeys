---
id: "UJ-SKILL-009"
title: "Find and organize a growing skill library"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J4"
spec: "specs/skill/journeys/UJ-SKILL-009-organize-library.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3751, 3752, 2433, 2435, 2439, 4331; `test_skill_search.py`, `test_skill_tag_filter.py`, `test_skill_pin_unpin.py`, `test_skill_copy_link.py`"
written: "2026-12-04 maryna-apanasik"
report: "reports/skill/2026-12-04-maryna-apanasik.md"
---

# UJ-SKILL-009 — Find and organize a growing skill library

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Find and organize a growing skill library: find a skill by name and by tags, group skills into a folder and take one out, pin the one used most, scan all of them in a table, copy a skill's link for a colleague |
| Old app path | Skills list: search, filter tags, right panel **Folders** → **+ Create Folder**, card **Move to folder**, pin, card/table switch; skill ⋮ → **Share** |
| Old TMS / auto cases | ELITEA-3751, 3752, 2433, 2435, 2439, 4331; `test_skill_search.py`, `test_skill_tag_filter.py`, `test_skill_pin_unpin.py`, `test_skill_copy_link.py` |
| NG app equivalent | `/skills` side panel **List** tab: Search skills, Tags, Folders (New folder, All, Pinned), Table view / Card list view; card Pin / Move to folder |
| Spec | [`UJ-SKILL-009-organize-library.js`](../../specs/skill/journeys/UJ-SKILL-009-organize-library.js) · `./run.sh UJ-SKILL-009` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-009 evidence](../../evidence/skill/UJ-SKILL-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai, 2026-12-04) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed 4 tagged skills (API): 1 red, 2 blue, 3 red + blue, 4 none | seeded over the old API: `qa5-lib-1…4`, same tags; list newest first, skill 1 last ([old-UJ-SKILL-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-0.png)) | all 4 run skills are listed | [UJ-SKILL-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-0.png) |
| 1 | Search by name narrows the list | typing alone does nothing; **Enter** filters to `qa5-lib-2`; **Clear search** (✕) lists all 4 ([old-UJ-SKILL-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-1.png), [old-UJ-SKILL-009-1-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-1-cleared.png)) | only the searched skill is shown; clearing lists all 4 (records: as you type / after Enter) | [UJ-SKILL-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-1.png) |
| 2 | Tag filter: one tag, then two tags (AND) | filters panel (**Show filters**) → Tags: `qa5red` → skills 1, 3; + `qa5blue` → skill 3 (AND); deselecting both → 4 ([old-UJ-SKILL-009-2-red.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-2-red.png), [old-UJ-SKILL-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-2.png)) | red → skills 1, 3; red + blue → skill 3; cleared → 4 | [UJ-SKILL-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-2.png) |
| 3 | Create a folder, move skill 1 into it, open the folder | filters panel → Folders → **Create folder** → "Folder Name" → **Save**; card folder icon (**Move to folder**) → menu: Create Folder, folders; the folder count turns (1); clicking it shows only skill 1, address `?folder=<id>`, a **Close folder** button ([old-UJ-SKILL-009-3-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-3-menu.png), [old-UJ-SKILL-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-3.png)) | the folder is listed; it shows only skill 1; the address keeps the folder | [UJ-SKILL-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-3.png) |
| 4 | Remove skill 1 from the folder | the same folder-icon menu has **Remove from folder** (not the ⋮ menu the docs name); the folder view goes blank with no empty-state text; the folder stays as (0); **Close folder** → 4 ([old-UJ-SKILL-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-4.png)) | the folder shows no run skill; **All** lists 4; the empty folder stays | [UJ-SKILL-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-4.png) |
| 5 | Pin the oldest skill (1) | card **Pin to top** → the card moves from last to **first** and shows **Unpin from top**; no Pinned group ([old-UJ-SKILL-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-5.png)) | the card shows **Unpin**; the **Pinned** group lists skill 1 (records its place in All) | [UJ-SKILL-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-5.png) |
| 6 | Switch to the table view | columns Name & Description, Authors, Created, Actions (no Folder column); 4 rows ([old-UJ-SKILL-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-6.png)) | columns Name & Description, Authors, Created (records the rest); 4 run rows | [UJ-SKILL-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-6.png) |
| 7 | Share a skill: copy its link from the skill page | header ⋮ (`skill-controls-menu-button`) → sections VERSION (Set as a default, Export, Share, Fork, Publish, Delete) and SKILL (**Share**, Unpin from top, Run History); SKILL → Share → toast "The link has been copied to the clipboard." ([old-UJ-SKILL-009-7-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-7-menu.png), [old-UJ-SKILL-009-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-UJ-SKILL-009-7.png)) | a Share / Copy link action and a "copied" toast (D6 while absent) | [UJ-SKILL-009-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-7.png) |

Old app (walked 2026-12-04, build 2.0.8): search filters only after Enter; Remove from folder is in the card's
folder-icon menu, not ⋮ as the old docs say; pin moves the card to the top; the table has no Folder column; the skill ⋮
has Share at VERSION and at SKILL level, and SKILL → Share shows "The link has been copied to the clipboard."
New app (observed, run `12041235`, KNOWN): steps 0–6 work; search filters as you type; pin adds the skill to a
**Pinned** group and the card stays in place; the folder is kept as `?entity_folder=`; an emptied folder says "No skills
yet". D6: the skill page header has New version, Discard,
Save, Test skill, Publish, Export, Delete, Edit with AI and Icon, and no Share / Copy link, so step 7 is tagged D6. Toolkits
ship **Copy link** (`apps/elitea-web/src/pages/toolkits/lib/useToolkitHeaderActions.ts:80`). New docs make a skill pin
private and put it in a **Pinned** group (`how-tos/entity-management/organizing-entities.mdx`); the table view has a
**Folder** column.
Control run for J4: for step 7, open the skill by its page address (the link a user would share) and compare with the
toolkit page's **Copy link**, so a missing action is the skill editor, not the platform.

#### J9 — TMS cases checked (dev = source of truth)
4 cases run in this round (run `12221413`, 2026-12-22): 3 same, 1 differ, 0 blocked by an existing issue. Not run: ELITEA-2433 tagging flow (tags are seeded over the API). ELITEA-4331 (Share link in Run History) belongs to UJ-SKILL-007.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-3751 | Search skills by name (step 1) | WORKS | SAME | The list narrows to the searched skill and clearing the search lists all 4. NG filters as you type; dev filters after **Enter**. Not run: part of a name, a name with no match | none |
| ELITEA-3752 | Search skills by tag (step 2) | WORKS | SAME | One tag shows the skills with it; two tags show only the skills with both (AND); clearing lists all 4 | none |
| ELITEA-2435 | Skill pin and unpin (step 5) | WORKS | DIFFERS | NG shows **Unpin** on the card and lists the skill in a **Pinned** group; the card stays in its place. Dev moves the card to the top and has no Pinned group. Not run: pin from the skill page menu, unpin, the "no longer pinned" state | none: design change, the new docs describe the Pinned group |
| ELITEA-2439 | Copy link copies a valid URL to the skill and version (step 7) | WORKS | SAME | The skill page has a Share / Copy link action and a "copied" toast. Not run: the version in the link, opening the pasted link in a new tab | [#3399](https://github.com/elitea-ng/elitea-platform/issues/3399) (closed, fixed; no longer reproduces on 2026-12-22) |

#### J9 — Extra features in NG and notes (not defects)
- Folders: dev opens a folder from the filters panel (`?folder=<id>`) and shows a blank view when it is empty; NG keeps the folder in the address as `?entity_folder=` and says "No skills yet". The emptied folder stays in both. No TMS case covers folders.
- Remove from folder: dev has it in the card's folder-icon menu, not in the ⋮ menu as the old docs say.
- Table view: NG shows Name & Description, Authors, Created, Folder and Actions; dev has no Folder column. No TMS case covers the table.
- Dev has Share at two places of the skill ⋮ menu (VERSION and SKILL); NG has one action on the skill page.
- The 2026-12-21 run stopped at the tag filter because of a spec problem. The 2026-12-22 run passes all 18 checks.
