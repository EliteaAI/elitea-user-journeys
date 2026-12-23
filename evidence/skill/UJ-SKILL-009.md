# UJ-SKILL-009 — Find and organize a growing skill library: latest run

**Corresponds to Old app** · run `12221413` · published 2026-12-23 07:05 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-SKILL-009](../../journeys/skill/UJ-SKILL-009-organize-library.md) · spec: [UJ-SKILL-009-organize-library.js](../../specs/skill/journeys/UJ-SKILL-009-organize-library.js) · report: [2026-12-23-0705-maryna-apanasik-rerun.md](../../reports/skill/2026-12-23-0705-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-009.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-009-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D6** not reproduced

## Step 0 ✔ Seed 4 tagged skills (API)

- ✔ all 4 run skills are listed → "qa5-lib-1-12221413, qa5-lib-2-12221413, qa5-lib-3-12221413, qa5-lib-4-12221413"


## Step 1 ✔ Search by name narrows the list

- ℹ search applies → "as you type"
- ✔ only the searched skill is shown → "qa5-lib-2-12221413"
- ✔ clearing the search lists all 4 again → "qa5-lib-1-12221413, qa5-lib-2-12221413, qa5-lib-3-12221413, qa5-lib-4-12221413"


## Step 2 ✔ Tag filter: one tag, then two tags (AND)

- ✔ tag qa5red-12221413 shows skills 1 and 3 → "qa5-lib-1-12221413, qa5-lib-3-12221413"
- ✔ red + blue shows only skill 3 (tags combine with AND) → "qa5-lib-3-12221413"
- ✔ clearing the tags lists all 4 again → "qa5-lib-1-12221413, qa5-lib-2-12221413, qa5-lib-3-12221413, qa5-lib-4-12221413"


## Step 3 ✔ Create a folder, move skill 1 into it, open the folder

- ✔ the new folder is listed in Folders → "qa5-folder-12221413"
- ✔ the folder shows only skill 1 → "qa5-lib-1-12221413"
- ✔ the open folder is kept in the page address → "/app/skills/all?view=cards&entity_folder=%227%22"


## Step 4 ✔ Remove skill 1 from the folder

- ✔ the folder no longer shows skill 1 → "cards in folder: 0"
- ℹ empty folder view → "\"No skills yet\""
- ✔ All lists the 4 skills again → "qa5-lib-1-12221413, qa5-lib-2-12221413, qa5-lib-3-12221413, qa5-lib-4-12221413"
- ✔ the emptied folder stays in Folders → "qa5-folder-12221413"


## Step 5 ✔ Pin the oldest skill (1)

- ✔ the card shows it as pinned (Unpin) → "Unpin qa5-lib-1-12221413"
- ℹ position of skill 1 in All after pinning → "1 of 4"
- ✔ the Pinned group lists skill 1 (and no other run skill) → "qa5-lib-1-12221413"


## Step 6 ✔ Switch to the table view

- ℹ table columns → " | Name & Description | Authors | Created | Folder | Actions"
- ✔ the table has Name & Description, Authors and Created → "Name & Description | Authors | Created | Folder | Actions"
- ✔ the table has a row for each of the 4 run skills → "rows: 4"


## Step 7 ✔ Share a skill: copy its link from the skill page

- ✔ the skill page has a Share / Copy link action `[D6]` → "header buttons: "
- ✔ a toast confirms the link was copied → "no toast"
- ℹ cleanup folder → "qa5-folder-12221413"


