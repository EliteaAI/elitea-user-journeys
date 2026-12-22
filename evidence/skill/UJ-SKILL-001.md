# UJ-SKILL-001 — Author & prove a skill: latest run

**KNOWN** · run `12211538` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-001](../../journeys/skill/UJ-SKILL-001-author-prove.md) · spec: [j1-author-prove.js](../../specs/skill/j1-author-prove.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-001.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-001-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** not reproduced

## Step 0 ✔ Seed fixtures (none: the skill is authored in the UI)



## Step 1 ✘ Invalid name is rejected on the create form

- ✘ a name-rule error is shown under Name `[D1]` → "error texts found: 0"
- ✘ Save stays disabled for an invalid name `[D1]` → "Save disabled=false"


## Step 2 ✔ Fix the name, fill the form and Save

- ✔ the saved skill page opens with its name → "https://demo.elitea.ai/app/skills/all/628 name=qa5-release-notes-12211538"


## Step 3 ✔ Instructions preview renders Markdown

- ✔ the Markdown heading is rendered → "headings: 1"


## Step 4 ✔ Test skill opens a Try chat that answers with the skill

- ✔ a "Try: <name>" chat opens → "https://demo.elitea.ai/app/chat/86"
- ℹ chat → {"id": "86", "url": "https://demo.elitea.ai/app/chat/86"}
- ✔ Try reply ends with this run's marker `[D2]` → "What changed\nResolved login timeout issues to improve sign-in reliability.\nAdded dark mode for a more comfortable low-light experience.\n\nRef: REL-12211538"


## Step 5 ✔ The skill is found by name in the Skills list

- ✔ search returns the new skill → "qa5-release-notes-12211538"


