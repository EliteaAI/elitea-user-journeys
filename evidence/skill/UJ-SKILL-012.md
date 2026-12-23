# UJ-SKILL-012 — Decide who may invoke a skill: latest run

**KNOWN** · run `12211613` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 2

Journey: [UJ-SKILL-012](../../journeys/skill/UJ-SKILL-012-invocation-keys.md) · spec: [UJ-SKILL-012-invocation-keys.js](../../specs/skill/journeys/UJ-SKILL-012-invocation-keys.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-012.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-012-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed the 3 skills and an agent (API), attach the skills in the UI

- ✔ the agent shows the 3 skills attached → "3/50 skills added."


## Step 1 ✔ Open the deploy skill and look at its invocation keys

- ✔ the accordion "Agent Skills spec & run settings" is on the skill page `[D1]` → "present"
- ✔ "Disable model auto-invocation" is on and "User invocable" is on `[D1]` → "disable=true user=true"


## Step 2 ✘ Try to store an invalid value

- ✘ the import is refused with an error naming disable-model-invocation `[D1]` → "error naming the key: false; imported skill listed: false"


## Step 3 ✔ In the agent chat type ~

- ℹ ~ list → "qa5-deploy-12211613: shown · qa5-style-12211613: not shown · qa5-greet-12211613: shown"
- ✔ the ~ list offers the deploy and greet skills → "{\"qa5-deploy-12211613\":1,\"qa5-style-12211613\":0,\"qa5-greet-12211613\":1}"
- ✔ the model-only style skill is not offered `[D1]` → "qa5-style-12211613 shown=false"
- ✔ the greet skill shows its hint [name] `[D1]` → "[name] shown=true"


## Step 4 ✔ Ask for the deploy skill without ~

- ✔ the reply has no DEPLOY-1012 (the agent may not start a manual-only skill) `[D1]` → "STYLE-1012 I can’t find a qa5-deploy-12211613 skill in the available skills, so I can’t load or use it."


## Step 5 ✔ Start it with ~

- ✔ the reply contains DEPLOY-1012 → "STYLE-1012 DEPLOY-1012 Which environment should I deploy to?"


## Step 6 ✔ Ask in the house style (no ~)

- ℹ position of the marker → "0"
- ✔ the reply starts with STYLE-1012 (the agent applies the model-only skill on its own) → "STYLE-1012 2 + 2 = 4."


## Step 7 ✘ New chat, pick the greet skill

- ✘ the composer shows the hint [name] for the greet skill `[D1]` → "placeholder=\"\""


