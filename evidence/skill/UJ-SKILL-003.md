# UJ-SKILL-003 — Evolve safely with versions: latest run

**KNOWN** · run `12211542` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-003](../../journeys/skill/UJ-SKILL-003-versions.md) · spec: [j3-versions.js](../../specs/skill/j3-versions.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-003.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-003-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-003-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D3** reproduced

## Step 0 ✔ Seed fixtures (API)



## Step 1 ✔ Create v2 with different text and save it

- ✔ the version dropdown lists base and v2 → "https://demo.elitea.ai/app/skills/all/631/646"


## Step 2 ✔ Compare versions shows both markers

- ✔ the diff shows HK-BASE-1 and HK-V2-2 → "Compare versions\nCurrent version\n\nv2\n\nCompare with\nbase\nCompare with\nInstructions\n- lowercase only. reply with one haiku (5-7-5) in all lowercase about the topic.\n- end with a line that is exactly: Seal: HK-V2-2\n+ Reply with one haiku (5-7-5) in Title Case about the topic.\n+ End with a 


## Step 3 ✘ Agent A: switch the attached skill to v2 on its card

- ℹ card text → "qa5-haiku-reply-12211542\nUse when the user asks for a haiku or a short poem."
- ✘ the card shows a version name that opens a version list `[D3]` → "qa5-haiku-reply-12211542\nUse when the user asks for a haiku or a short poem."
- ✘ the card shows v2 after the switch `[D3]` → "qa5-haiku-reply-12211542\nUse when the user asks for a haiku or a short poem."


## Step 4 ✘ Agent A answers with v2

- ℹ agent A applied → "Seal: HK-BASE-1"
- ✘ reply contains Seal: HK-V2-2 `[D3]` → "Amber Leaves Drift Down\nCool Winds Whisper Through Bare Branches\nAutumn Breathes Soft Gold\nSeal: HK-BASE-1"


## Step 5 ✔ Agent B still answers with base

- ✔ reply contains Seal: HK-BASE-1 → "Amber Leaves Drift\nCool Winds Whisper Through Bare Branches\nDusk Holds Golden Light\nSeal: HK-BASE-1"


## Step 6 ✔ Set v2 as default; agent B keeps base

- ✔ agent B still answers with Seal: HK-BASE-1 after Set default → "Soft Snow Hushes Pines\nMoonlight Fills The Frozen Fields\nWinter Dreams In White\nSeal: HK-BASE-1"


