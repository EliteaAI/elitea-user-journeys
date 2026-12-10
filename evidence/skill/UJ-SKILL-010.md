# UJ-SKILL-010 — Give a skill supporting files and a script: latest run

**KNOWN** · run `12091737` · published 2026-12-10 11:01 UTC · maryna-apanasik · round · demo.elitea.ai 33 · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-010](../../journeys/skill/UJ-SKILL-010-skill-files.md) · spec: [UJ-SKILL-010-skill-files.js](../../specs/skill/journeys/UJ-SKILL-010-skill-files.js) · report: [2026-12-09-maryna-apanasik.md](../../reports/skill/2026-12-09-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-010.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed the agent (API) and build the skill ZIP

- ℹ skill ZIP → "qa5-files-12091737.zip · 1179 bytes · qa5-files-12091737/SKILL.md, qa5-files-12091737/references/rules.md, qa5-files-12091737/scripts/calc.py"

![UJ-SKILL-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-0.png)

## Step 1 ✘ Skills → Import → choose the ZIP

- ✘ the Import skill dialog opens for the ZIP `[D1]` → "no dialog; message: \"Only .md files can be imported.\""

![UJ-SKILL-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-1.png)
![UJ-SKILL-010-1-import.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-1-import.png)

## Step 2 ✘ Import; open the skill: Files (2)

- ✘ the skill page shows the tab Files (2) with both files `[D1]` → "not reachable: the ZIP import is refused (\"Only .md files can be imported.\")"

![UJ-SKILL-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-2.png)

## Step 3 ✘ Open references/rules.md

- ✘ references/rules.md shows -- FILES-RULE-1010 -- `[D1]` → "not reachable: the ZIP import is refused (\"Only .md files can be imported.\")"

![UJ-SKILL-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-3.png)

## Step 4 ✘ Attach the skill to the agent (agent editor → Skills)

- ✘ the agent shows the skill on its Skills card `[D1]` → "not reachable: the ZIP import is refused (\"Only .md files can be imported.\")"

![UJ-SKILL-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-4.png)

## Step 5 ✘ Chat with the agent: add 2 and 3 with the script

- ✘ the reply has CALC-1010 SUM=5 and -- FILES-RULE-1010 -- `[D1]` → "not reachable: the ZIP import is refused (\"Only .md files can be imported.\")"

![UJ-SKILL-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-5.png)

## Step 6 ✘ Look under the answer: result.txt

- ✘ the reply shows the output file result.txt `[D1]` → "not reachable: the ZIP import is refused (\"Only .md files can be imported.\")"

![UJ-SKILL-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-6.png)

## Step 7 ✘ Export the skill

- ✘ Export downloads a .zip with SKILL.md, references/rules.md, scripts/calc.py `[D1]` → "not reachable: the ZIP import is refused (\"Only .md files can be imported.\")"

![UJ-SKILL-010-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-7.png)

## Step 8 ✘ Create version v2: Files (2)

- ✘ version v2 opens with the tab Files (2) `[D1]` → "not reachable: the ZIP import is refused (\"Only .md files can be imported.\")"

![UJ-SKILL-010-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-8.png)

