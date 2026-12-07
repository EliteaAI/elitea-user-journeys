# UJ-SKILL-001 — Author & prove a skill: latest run

**KNOWN** · run `12011145` · published 2026-12-01 11:16 UTC · aliaksandr-valadzko · round · demo.elitea.ai 15 · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-001](../../journeys/skill/UJ-SKILL-001-author-prove.md) · spec: [j1-author-prove.js](../../specs/skill/j1-author-prove.js) · report: [2026-12-01-aliaksandr-valadzko.md](../../reports/skill/2026-12-01-aliaksandr-valadzko.md) · [history](../../history/skill/UJ-SKILL-001.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-001-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed fixtures (none: the skill is authored in the UI)


![UJ-SKILL-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-0.png)

## Step 1 ✘ Invalid name is rejected on the create form

- ✘ a name-rule error is shown under Name `[D1]` → "error texts found: 0"
- ✘ Save stays disabled for an invalid name `[D1]` → "Save disabled=false"

![UJ-SKILL-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-1.png)

## Step 2 ✔ Fix the name, fill the form and Save

- ✔ the saved skill page opens with its name → "https://demo.elitea.ai/app/skills/all/17 name=qa5-release-notes-12011145"

![UJ-SKILL-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-2.png)

## Step 3 ✔ Instructions preview renders Markdown

- ✔ the Markdown heading is rendered → "headings: 1"

![UJ-SKILL-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-3.png)

## Step 4 ✘ Test skill opens a Try chat that answers with the skill

- ✔ a "Try: <name>" chat opens → "https://demo.elitea.ai/app/chat/75"
- ℹ chat → {"id": "75", "url": "https://demo.elitea.ai/app/chat/75"}
- ✘ Try reply ends with this run's marker `[D2]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n2 minutes ago"

![UJ-SKILL-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-4.png)
![UJ-SKILL-001-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-4-reply.png)

## Step 5 ✔ The skill is found by name in the Skills list

- ✔ search returns the new skill → "qa5-release-notes-12011145"

![UJ-SKILL-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-5.png)

