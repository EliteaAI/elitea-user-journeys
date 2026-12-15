# UJ-SKILL-002 — Reuse across agents, single source of truth: latest run

**Corresponds to Old app** · run `12151123` · published 2026-12-15 11:27 UTC · factory · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-002](../../journeys/skill/UJ-SKILL-002-reuse-agents.md) · spec: [j2-reuse-agents.js](../../specs/skill/j2-reuse-agents.js) · report: [2026-12-15-1127-factory-rerun.md](../../reports/skill/2026-12-15-1127-factory-rerun.md) · [history](../../history/skill/UJ-SKILL-002.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-002-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed fixtures (API)


![UJ-SKILL-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-0.png)

## Step 1 ✔ Agent A: attach both skills

- ℹ project switched in storage → {"from": null, "to": "44"}
- ✔ both cards show on agent A → "2/50 skills added."
- ✔ counter reads 2/50 skills added → "2/50 skills added."

![UJ-SKILL-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-1.png)

## Step 2 ✔ Agent B: attach both skills

- ✔ counter reads 2/50 on agent B → "2/50 skills added."

![UJ-SKILL-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-2.png)

## Step 3 ✔ Agent B uses the haiku skill on its own

- ✔ reply contains Seal: HK-BASE-1 → "Amber Leaves Drift Down\nCool Winds Brush The Quiet Fields\nAutumn Hums Softly  \n\nSeal: HK-BASE-1"

![UJ-SKILL-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-3.png)
![UJ-SKILL-002-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-3-reply.png)

## Step 4 ✔ Agent A: ~ picks the release-notes skill explicitly

- ✔ the ~ picker lists both attached skills → "qa5-release-notes-12151123 / qa5-haiku-reply-12151123"
- ✔ reply contains this run's marker REL-…1 → "What changed\nFixed an issue that could cause login requests to time out.\nAdded dark mode support.\n\nRef: REL-121511231"

![UJ-SKILL-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-4.png)
![UJ-SKILL-002-4-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-4-picker.png)
![UJ-SKILL-002-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-4-reply.png)

## Step 5 ✔ Edit the skill once (marker → REL-…2) and Save

- ✔ reopened skill shows the edited marker → " changed\", then 2-3 bullets.\nEnd with a line that is exactly: Ref: REL-121511232"

![UJ-SKILL-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-5.png)

## Step 6 ✔ Agent B picks up the edit without any change to the agent

- ✔ reply contains the edited marker REL-…2 → "What changed\nFixed an issue that could cause login requests to time out.\nAdded dark mode for a more comfortable low-light experience.\n\nRef: REL-121511232"

![UJ-SKILL-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-6.png)
![UJ-SKILL-002-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-6-reply.png)

