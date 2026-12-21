# UJ-SKILL-002 — Reuse across agents, single source of truth: latest run

**Corresponds to Old app** · run `12211540` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-002](../../journeys/skill/UJ-SKILL-002-reuse-agents.md) · spec: [j2-reuse-agents.js](../../specs/skill/j2-reuse-agents.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-002.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-002-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-002-1.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed fixtures (API)



## Step 1 ✔ Agent A: attach both skills

- ✔ both cards show on agent A → "2/50 skills added."
- ✔ counter reads 2/50 skills added → "2/50 skills added."


## Step 2 ✔ Agent B: attach both skills

- ✔ counter reads 2/50 on agent B → "2/50 skills added."


## Step 3 ✔ Agent B uses the haiku skill on its own

- ✔ reply contains Seal: HK-BASE-1 → "Amber Leaves Drift\nCool Breezes Comb The Fields\nDusk Holds Golden Light\nSeal: HK-BASE-1"


## Step 4 ✔ Agent A: ~ picks the release-notes skill explicitly

- ✔ the ~ picker lists both attached skills → "qa5-release-notes-12211540 / qa5-haiku-reply-12211540"
- ✔ reply contains this run's marker REL-…1 → "What changed\nFixed a login timeout issue to improve sign-in reliability.\nAdded dark mode for a more comfortable low-light experience.\n\nRef: REL-122115401"


## Step 5 ✔ Edit the skill once (marker → REL-…2) and Save

- ✔ reopened skill shows the edited marker → " changed\", then 2-3 bullets.\nEnd with a line that is exactly: Ref: REL-122115402"


## Step 6 ✔ Agent B picks up the edit without any change to the agent

- ✔ reply contains the edited marker REL-…2 → "What changed\nFixed an issue that could cause login requests to time out.\nAdded dark mode for a more comfortable viewing experience in low-light environments.\n\nRef: REL-122115402"


