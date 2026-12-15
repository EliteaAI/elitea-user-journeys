# UJ-SKILL-003 — Evolve safely with versions: latest run

**KNOWN** · run `12011155` · published 2026-12-01 11:16 UTC · aliaksandr-valadzko · round · demo.elitea.ai 15 · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-003](../../journeys/skill/UJ-SKILL-003-versions.md) · spec: [j3-versions.js](../../specs/skill/j3-versions.js) · report: [2026-12-01-aliaksandr-valadzko.md](../../reports/skill/2026-12-01-aliaksandr-valadzko.md) · [history](../../history/skill/UJ-SKILL-003.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-003-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D3** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-SKILL-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-0.png)

## Step 1 ✔ Create v2 with different text and save it

- ✔ the version dropdown lists base and v2 → "https://demo.elitea.ai/app/skills/all/20/26"

![UJ-SKILL-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-1.png)
![UJ-SKILL-003-1-dropdown.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-1-dropdown.png)

## Step 2 ✔ Compare versions shows both markers

- ✔ the diff shows HK-BASE-1 and HK-V2-2 → "Compare versions\nCurrent version\n\nv2\n\nCompare with\nbase\nCompare with\nInstructions\n- lowercase only. reply with one haiku (5-7-5) in all lowercase about the topic.\n- end with a line that is exactly: Seal: HK-V2-2\n+ Reply with one haiku (5-7-5) in Title Case about the topic.\n+ End with a 

![UJ-SKILL-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-2.png)

## Step 3 ✘ Agent A: switch the attached skill to v2 on its card

- ℹ card text → "qa5-haiku-reply-12011155\nUse when the user asks for a haiku or a short poem."
- ✘ the card shows a version name that opens a version list `[D3]` → "qa5-haiku-reply-12011155\nUse when the user asks for a haiku or a short poem."
- ✘ the card shows v2 after the switch `[D3]` → "qa5-haiku-reply-12011155\nUse when the user asks for a haiku or a short poem."

![UJ-SKILL-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-3.png)
![UJ-SKILL-003-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-3-card.png)

## Step 4 ✘ Agent A answers with v2

- ℹ agent A applied → "Seal: HK-BASE-1"
- ✘ reply contains Seal: HK-V2-2 `[D3]` → "Amber Leaves Drift\nCool Breezes Sweep The Hills\nAutumn Hushes Gold  \n\nSeal: HK-BASE-1"

![UJ-SKILL-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-4.png)
![UJ-SKILL-003-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-4-reply.png)

## Step 5 ✔ Agent B still answers with base

- ✔ reply contains Seal: HK-BASE-1 → "Amber Leaves Drift\nCool Winds Sweep Quiet Fields\nAutumn Hums Soft Gold\nSeal: HK-BASE-1"

![UJ-SKILL-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-5.png)
![UJ-SKILL-003-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-5-reply.png)

## Step 6 ✔ Set v2 as default; agent B keeps base

- ✔ agent B still answers with Seal: HK-BASE-1 after Set default → "Winter Moonlight Glows\nPines Hold Their Breath In Snow\nDawn Stirs Frozen Streams\nSeal: HK-BASE-1"

![UJ-SKILL-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-6.png)
![UJ-SKILL-003-6-default.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-6-default.png)
![UJ-SKILL-003-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-6-reply.png)

