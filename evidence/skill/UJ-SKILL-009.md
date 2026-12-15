# UJ-SKILL-009 — Find and organize a growing skill library: latest run

**KNOWN** · run `12041235` · published 2026-12-04 08:56 UTC · maryna-apanasik · round · demo.elitea.ai <RUN_PID> · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-SKILL-009](../../journeys/skill/UJ-SKILL-009-organize-library.md) · spec: [UJ-SKILL-009-organize-library.js](../../specs/skill/journeys/UJ-SKILL-009-organize-library.js) · report: [2026-12-04-maryna-apanasik.md](../../reports/skill/2026-12-04-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-009.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-009-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D6** reproduced

## Step 0 ✔ Seed 4 tagged skills (API)

- ✔ all 4 run skills are listed → "qa5-lib-1-12041235, qa5-lib-2-12041235, qa5-lib-3-12041235, qa5-lib-4-12041235"

![UJ-SKILL-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-0.png)

## Step 1 ✔ Search by name narrows the list

- ℹ search applies → "as you type"
- ✔ only the searched skill is shown → "qa5-lib-2-12041235"
- ✔ clearing the search lists all 4 again → "qa5-lib-1-12041235, qa5-lib-2-12041235, qa5-lib-3-12041235, qa5-lib-4-12041235"

![UJ-SKILL-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-1.png)

## Step 2 ✔ Tag filter: one tag, then two tags (AND)

- ✔ tag qa5red-12041235 shows skills 1 and 3 → "qa5-lib-1-12041235, qa5-lib-3-12041235"
- ✔ red + blue shows only skill 3 (tags combine with AND) → "qa5-lib-3-12041235"
- ✔ clearing the tags lists all 4 again → "qa5-lib-1-12041235, qa5-lib-2-12041235, qa5-lib-3-12041235, qa5-lib-4-12041235"

![UJ-SKILL-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-2.png)
![UJ-SKILL-009-2-red.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-2-red.png)

## Step 3 ✔ Create a folder, move skill 1 into it, open the folder

- ✔ the new folder is listed in Folders → "qa5-folder-12041235"
- ✔ the folder shows only skill 1 → "qa5-lib-1-12041235"
- ✔ the open folder is kept in the page address → "/app/skills/all?view=cards&entity_folder=%224%22"

![UJ-SKILL-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-3.png)

## Step 4 ✔ Remove skill 1 from the folder

- ✔ the folder no longer shows skill 1 → "cards in folder: 0"
- ℹ empty folder view → "\"No skills yet\""
- ✔ All lists the 4 skills again → "qa5-lib-1-12041235, qa5-lib-2-12041235, qa5-lib-3-12041235, qa5-lib-4-12041235"
- ✔ the emptied folder stays in Folders → "qa5-folder-12041235"

![UJ-SKILL-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-4.png)

## Step 5 ✔ Pin the oldest skill (1)

- ✔ the card shows it as pinned (Unpin) → "Unpin qa5-lib-1-12041235"
- ℹ position of skill 1 in All after pinning → "4 of 4"
- ✔ the Pinned group lists skill 1 (and no other run skill) → "qa5-lib-1-12041235"

![UJ-SKILL-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-5.png)

## Step 6 ✔ Switch to the table view

- ℹ table columns → " | Name & Description | Authors | Created | Folder | Actions"
- ✔ the table has Name & Description, Authors and Created → "Name & Description | Authors | Created | Folder | Actions"
- ✔ the table has a row for each of the 4 run skills → "rows: 4"

![UJ-SKILL-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-6.png)

## Step 7 ✘ Share a skill: copy its link from the skill page

- ✘ the skill page has a Share / Copy link action `[D6]` → "header buttons: New version, Discard, Save, Test skill, Publish, Export, Delete, Edit with AI, Icon, qa5red-12041235, Preview"
- ℹ cleanup folder → "qa5-folder-12041235"

![UJ-SKILL-009-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-009-7.png)

