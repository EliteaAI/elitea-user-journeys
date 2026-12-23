# UJ-SKILL-010 — Give a skill supporting files and a script: latest run

**FAIL** · run `12221621` · published 2026-12-23 07:05 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-010](../../journeys/skill/UJ-SKILL-010-skill-files.md) · spec: [UJ-SKILL-010-skill-files.js](../../specs/skill/journeys/UJ-SKILL-010-skill-files.js) · report: [2026-12-23-0705-maryna-apanasik-rerun.md](../../reports/skill/2026-12-23-0705-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-010.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-010-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced

## Step 0 ✔ Seed the agent (API) and build the skill ZIP

- ℹ skill ZIP → "qa5-files-12221621.zip · 1179 bytes · qa5-files-12221621/SKILL.md, qa5-files-12221621/references/rules.md, qa5-files-12221621/scripts/calc.py"


## Step 1 ✔ Skills → Import → choose the ZIP

- ✔ the Import skill dialog opens for the ZIP `[D1]` → "Import skill\nqa5-files-12221621\n\nUse when the user asks to add two numbers with the QA5 calculator.\n\nFile: qa5-files-12221621.zip\nIncluded package files: 2\nCancel\nImport"
- ✔ the dialog names the skill and counts 2 package files → "Import skill\nqa5-files-12221621\n\nUse when the user asks to add two numbers with the QA5 calculator.\n\nFile: qa5-files-12221621.zip\nIncluded package files: 2\nCancel\nImport"


## Step 2 ✔ Import; open the skill: Files (2)

- ✔ the imported skill appears in the Skills list → "qa5-files-12221621"
- ✔ the tab reads Files (2) → "Files (2)"
- ✔ the Files tab lists references/rules.md and scripts/calc.py → "references/rules.md\n74 B · text/markdown | scripts/calc.py\n315 B · text/x-python"


## Step 3 ✔ Open references/rules.md

- ✔ the file shows the rule line → "# Answer rules\n\n- End every answer with the line `-- FILES-RULE-1010 --`.\n"


## Step 4 ✔ Attach the skill to the agent (agent editor → Skills)

- ✔ the agent shows the skill on its Skills card → "qa5-files-12221621\nUse when the user asks to add two numbers with the QA5 calculator."


## Step 5 ✘ Chat with the agent: add 2 and 3 with the script

- ✘ the reply has the script output → "Unable to run the calculator script because its sandbox is unavailable.\n-- FILES-RULE-1010 --"
- ✔ the reply follows rules.md → "Unable to run the calculator script because its sandbox is unavailable.\n-- FILES-RULE-1010 --"


## Step 6 ✘ Look under the answer: result.txt

- ✘ the reply shows result.txt → "Elitea\nGoal: Use the qa5-files-12221621 skill and its calculator script to add 2 and 3. · Done when: 2 checks\nWorked for 10s\n\nUnable to run the calculator script because its sandbox is unavailable.\n-- FILES-RULE-1010 --\n\nless than a minute ago"


## Step 7 ✔ Export the skill

- ℹ exported file → "evidence/UJ-SKILL-010-qa5-files-12221621.zip"
- ✔ the export is a .zip → "qa5-files-12221621.zip"
- ✔ the ZIP holds SKILL.md and both files → "evidence/UJ-SKILL-010-qa5-files-12221621.zip"


## Step 8 ✘ Create version v2: Files (2)

- ✘ v2 shows the tab Files (2) → "Files (0)"
- ✘ v2 lists both files → ""


