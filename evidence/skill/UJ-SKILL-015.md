# UJ-SKILL-015 — Ship an agent together with its skills: latest run

**Corresponds to Old app** · run `12211621` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL (D1)** · old app **WORKS** · priority 2

Journey: [UJ-SKILL-015](../../journeys/skill/UJ-SKILL-015-ship-agent-skills.md) · spec: [UJ-SKILL-015-ship-agent-skills.js](../../specs/skill/journeys/UJ-SKILL-015-ship-agent-skills.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-015.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-015-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced

## Step 0 ✔ Seed fixtures (API)

- ✔ the agent page lists both skills → "2/50 skills added."


## Step 1 ✔ Save As Version v2

- ✔ v2 is the open version → "v2 – 21.12.2026"
- ✔ v2 lists both skills → "2/50 skills added. [656,657]"


## Step 2 ✔ v2 chat: ask for a status

- ✔ the reply ends with a seal of a v2 skill (marker -1) → "\"Status is not available from the provided project information.\\nSeal: SHIP-A-12211621-1\""


## Step 3 ✔ Remove skill B from v2

- ℹ confirm dialog before removal → "none (old app asks \"Remove skill?\")"
- ✔ after reload v2 lists only skill A → "1/50 skills added. [656]"
- ✔ skill B still exists in the Skills list → "qa5-ship-b-12211621"


## Step 4 ✔ v2 chat: type ~

- ✔ `~` offers skill A → "A shown: 2"
- ℹ `~` lists skill B (removed from v2) → "yes, under \"Project skills\" — NG lists every project skill by design (#1364/#3642); old app lists only the agent's skills"


## Step 5 ✔ Export version base

- ℹ exported file → "evidence/j15-qa5-ship-12211621.agent.md"
- ✔ the file names both skills → "evidence/j15-qa5-ship-12211621.agent.md"
- ✔ the file holds the skills' instruction text (not only ids) → "seal lines in file"


## Step 6 ✔ Import the file (agent renamed -imp)

- ✔ the import dialog shows the agent → "\"Import\\nQ\\nAGENTS TO IMPORT\\nQA5-ship-12211621-imp\\nQA5 agent shipped with its skills\\nModel: this project's default\\nAgents\\n1\\nToolkits\\n0\\nSkills\\n2\\nBefore you import\\nQA5-ship-12211621-imp: the file names no \""
- ✔ the import dialog shows two skills → "\"Import Q AGENTS TO IMPORT QA5-ship-12211621-imp QA5 agent shipped with its skills Model: this project's default Agents 1 Toolkits 0 Skills 2 Before you import QA5-ship-12211621-imp: the file names no model, so the import gives them this pro\""


## Step 7 ✔ Import → open the copy

- ✔ the copy lists two skills → "2/50 skills added. [658,659]"
- ✔ the copy's skills are new (ids differ from the originals) → "[658,659] vs [656,657]"
- ✔ the Skills list now has the name of skill A twice (original + imported) → "rows named qa5-ship-a-12211621: 2"


## Step 8 ✔ Publish base as 1.0.0

- ℹ Publishing Terms mention embedded skills → "no (old app: \"attached Skills and sub-agents are not stripped — their instructions are embedded\")"
- ✔ validation passes → "\"Publish version Preparation Validation Publishing PASSValidation PASS for version 71Validation found nothing to report. Cancel Publish\""
- ✔ the published version 1.0.0 lists both skills → "2/50 skills added. [656,657]"


## Step 9 ✔ Edit skill A, then ask the published version

- ℹ skill B edited over the API (fixture) → "HTTP 200"
- ℹ open version → "1.0.0 – 21.12.2026"
- ✔ the published version answers with the skill text from publish time (marker -1) `[D1]` → "\"No project or build details were provided, so status is unavailable.\\nSeal: SHIP-A-12211621-1\""
- ✔ the later skill edit (marker -2) does not reach the published version `[D1]` → "\"No project or build details were provided, so status is unavailable.\\nSeal: SHIP-A-12211621-1\""


