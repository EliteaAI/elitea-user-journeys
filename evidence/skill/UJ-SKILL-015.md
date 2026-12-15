# UJ-SKILL-015 — Ship an agent together with its skills: latest run

**KNOWN** · run `12141732` · published 2026-12-14 13:55 UTC · maryna-apanasik · round · demo.elitea.ai <RUN_PID> · journey verdict **PARTIAL (D1)** · old app **WORKS** · priority 2

Journey: [UJ-SKILL-015](../../journeys/skill/UJ-SKILL-015-ship-agent-skills.md) · spec: [UJ-SKILL-015-ship-agent-skills.js](../../specs/skill/journeys/UJ-SKILL-015-ship-agent-skills.js) · report: [2026-12-14-maryna-apanasik.md](../../reports/skill/2026-12-14-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-015.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-015-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed fixtures (API)

- ✔ the agent page lists both skills → "2/50 skills added."

![UJ-SKILL-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-0.png)

## Step 1 ✔ Save As Version v2

- ✔ v2 is the open version → "v2 – 14.12.2026"
- ✔ v2 lists both skills → "2/50 skills added. [226,227]"

![UJ-SKILL-015-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-1.png)

## Step 2 ✔ v2 chat: ask for a status

- ✔ the reply ends with a seal of a v2 skill (marker -1) → "\"Status is not available in the provided context.\\nSeal: SHIP-A-12141732-1\""

![UJ-SKILL-015-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-2.png)

## Step 3 ✔ Remove skill B from v2

- ℹ confirm dialog before removal → "none (old app asks \"Remove skill?\")"
- ✔ after reload v2 lists only skill A → "1/50 skills added. [226]"
- ✔ skill B still exists in the Skills list → "qa5-ship-b-12141732"

![UJ-SKILL-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-3.png)

## Step 4 ✔ v2 chat: type ~

- ✔ `~` offers skill A → "A shown: 2"
- ℹ `~` lists skill B (removed from v2) → "yes, under \"Project skills\" — NG lists every project skill by design (#1364/#3642); old app lists only the agent's skills"

![UJ-SKILL-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-4.png)

## Step 5 ✔ Export version base

- ℹ exported file → "evidence/j15-qa5-ship-12141732.agent.md"
- ✔ the file names both skills → "evidence/j15-qa5-ship-12141732.agent.md"
- ✔ the file holds the skills' instruction text (not only ids) → "seal lines in file"

![UJ-SKILL-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-5.png)

## Step 6 ✔ Import the file (agent renamed -imp)

- ✔ the import dialog shows the agent → "\"Import\\nQ\\nAGENTS TO IMPORT\\nQA5-ship-12141732-imp\\nQA5 agent shipped with its skills\\nModel: this project's default\\nAgents\\n1\\nToolkits\\n0\\nSkills\\n2\\nBefore you import\\nQA5-ship-12141732-imp: the file names no \""
- ✔ the import dialog shows two skills → "\"Import Q AGENTS TO IMPORT QA5-ship-12141732-imp QA5 agent shipped with its skills Model: this project's default Agents 1 Toolkits 0 Skills 2 Before you import QA5-ship-12141732-imp: the file names no model, so the import gives them this pro\""

![UJ-SKILL-015-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-6.png)

## Step 7 ✔ Import → open the copy

- ✔ the copy lists two skills → "2/50 skills added. [228,229]"
- ✔ the copy's skills are new (ids differ from the originals) → "[228,229] vs [226,227]"
- ✔ the Skills list now has the name of skill A twice (original + imported) → "rows named qa5-ship-a-12141732: 2"

![UJ-SKILL-015-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-7.png)
![UJ-SKILL-015-7-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-7-done.png)

## Step 8 ✔ Publish base as 1.0.0

- ℹ Publishing Terms mention embedded skills → "no (old app: \"attached Skills and sub-agents are not stripped — their instructions are embedded\")"
- ✔ validation passes → "\"Publish version Preparation Validation Publishing PASSValidation PASS for version 28Validation found nothing to report. Cancel Publish\""
- ✔ the published version 1.0.0 lists both skills → "2/50 skills added. [226,227]"

![UJ-SKILL-015-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-8.png)
![UJ-SKILL-015-8-validation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-8-validation.png)

## Step 9 ✘ Edit skill A, then ask the published version

- ℹ skill B edited over the API (fixture) → "HTTP 200"
- ℹ open version → "1.0.0 – 14.12.2026"
- ✘ the published version answers with the skill text from publish time (marker -1) `[D1]` → "\"No project or build details were provided to determine status.\\nSeal: SHIP-A-12141732-2\""
- ✘ the later skill edit (marker -2) does not reach the published version `[D1]` → "\"No project or build details were provided to determine status.\\nSeal: SHIP-A-12141732-2\""

![UJ-SKILL-015-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-9.png)
![UJ-SKILL-015-9-skill-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-9-skill-edited.png)

