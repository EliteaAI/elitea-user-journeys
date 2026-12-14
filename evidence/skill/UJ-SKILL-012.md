# UJ-SKILL-012 — Decide who may invoke a skill: latest run

**KNOWN** · run `12141127` · published 2026-12-14 07:30 UTC · maryna-apanasik · round · demo.elitea.ai 33 · journey verdict **FAIL** · old app **WORKS** · priority 2

Journey: [UJ-SKILL-012](../../journeys/skill/UJ-SKILL-012-invocation-keys.md) · spec: [UJ-SKILL-012-invocation-keys.js](../../specs/skill/journeys/UJ-SKILL-012-invocation-keys.js) · report: [2026-12-14-maryna-apanasik.md](../../reports/skill/2026-12-14-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-012.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed the 3 skills and an agent (API), attach the skills in the UI

- ✔ the agent shows the 3 skills attached → "3/50 skills added."

![UJ-SKILL-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-0.png)
![UJ-SKILL-012-0-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-0-attached.png)

## Step 1 ✘ Open the deploy skill and look at its invocation keys

- ✘ the accordion "Agent Skills spec & run settings" is on the skill page `[D1]` → "no skill-settings-section on the skill page"
- ✘ "Disable model auto-invocation" is on and "User invocable" is on `[D1]` → "disable=false user=false"

![UJ-SKILL-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-1.png)
![UJ-SKILL-012-1-keys.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-1-keys.png)

## Step 2 ✘ Try to store an invalid value

- ✘ the import is refused with an error naming disable-model-invocation `[D1]` → "error naming the key: false; imported skill listed: true"

![UJ-SKILL-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-2.png)
![UJ-SKILL-012-2-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-2-invalid.png)

## Step 3 ✘ In the agent chat type ~

- ℹ ~ list → "qa5-deploy-12141127: shown · qa5-style-12141127: shown · qa5-greet-12141127: shown"
- ✔ the ~ list offers the deploy and greet skills → "{\"qa5-deploy-12141127\":1,\"qa5-style-12141127\":1,\"qa5-greet-12141127\":1}"
- ✘ the model-only style skill is not offered `[D1]` → "qa5-style-12141127 shown=true"
- ✘ the greet skill shows its hint [name] `[D1]` → "[name] shown=false"

![UJ-SKILL-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-3.png)
![UJ-SKILL-012-3-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-3-tilde.png)

## Step 4 ✘ Ask for the deploy skill without ~

- ✘ the reply has no DEPLOY-1012 (the agent may not start a manual-only skill) `[D1]` → "STYLE-1012 DEPLOY-1012 Which environment should I deploy to?"

![UJ-SKILL-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-4.png)
![UJ-SKILL-012-4-no-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-4-no-tilde.png)

## Step 5 ✔ Start it with ~

- ✔ the reply contains DEPLOY-1012 → "STYLE-1012 DEPLOY-1012 Which environment should I deploy to?"

![UJ-SKILL-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-5.png)
![UJ-SKILL-012-5-tilde-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-5-tilde-run.png)

## Step 6 ✔ Ask in the house style (no ~)

- ℹ position of the marker → "0"
- ✔ the reply starts with STYLE-1012 (the agent applies the model-only skill on its own) → "STYLE-1012 2 + 2 = 4."

![UJ-SKILL-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-6.png)
![UJ-SKILL-012-6-style.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-6-style.png)

## Step 7 ✘ New chat, pick the greet skill

- ✘ the composer shows the hint [name] for the greet skill `[D1]` → "placeholder=\"\""

![UJ-SKILL-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-7.png)
![UJ-SKILL-012-7-placeholder.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-7-placeholder.png)

