# UJ-SKILL-014 — Author a skill as a SKILL.md: latest run

**KNOWN** · run `12211618` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **FAIL (D1–D4)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-SKILL-014](../../journeys/skill/UJ-SKILL-014-author-skill-md.md) · spec: [UJ-SKILL-014-author-skill-md.js](../../specs/skill/journeys/UJ-SKILL-014-author-skill-md.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-014.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-014-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** not reproduced · **D4** not reproduced

## Step 0 ✔ Pick a unique name and check it is free

- ✔ no skill qa5-fm-121852 in the Skills list yet → "matches: 0"


## Step 1 ✘ New skill: look at Instructions

- ℹ instructions on a new skill → "\"---\\nname: ''\\ndescription: ''\\n---\\n\\n\""
- ✘ the Instructions editor shows an empty header (`---`, `name:`, `description:`, `---`) `[D1]` → "\"---\\nname: ''\\ndescription: ''\\n---\\n\\n\" (empty editor, no header)"
- ✔ no validation error is shown before typing → "errors: 0"


## Step 2 ✘ Fill the header, add a body, Save

- ✔ the Name field shows the name typed into the header `[D1]` → "Name field: \"qa5-fm-121852\""
- ✔ the Description field shows the description typed into the header `[D1]` → "Description field: \"Header walk 121852\""
- ✔ the new skill is in the Skills list with its name and description → "rows named qa5-fm-121852: 1"
- ✘ the saved Instructions hold only the body (no header block) `[D1]` → "\"---\\nname: qa5-fm-121852\\ndescription: Header walk 121852\\n---\\n\\n# Walk body\\n- one\""


## Step 3 ✔ Edit the Name and Description fields: the header follows

- ✔ the `name:` line of the header shows the new name `[D1]` → "\"---\\nname: qa5-fm-121852-b\\ndescription: 'Header walk 121852: a \\\"q\\\" #1'\\n---\\n\\n# Walk body\\n- one\""
- ✔ the `description:` line of the header shows the new description `[D1]` → "\"---\\nname: qa5-fm-121852-b\\ndescription: 'Header walk 121852: a \\\"q\\\" #1'\\n---\\n\\n# Walk body\\n- one\""
- ✔ the body below the header is unchanged → "body present: true"


## Step 4 ✔ Break the header: the fields keep their last values

- ✔ the Name field keeps its last value while the header is broken → "Name: \"qa5-fm-121852-b\" (before: \"qa5-fm-121852-b\")"
- ✔ editing the Description field leaves the broken editor text untouched → "\"---\\nname: \\\"oops\\ndescription: broken\\n---\\n\\n# Walk body\\n- one\""


## Step 5 ✘ Paste a whole SKILL.md over Instructions

- ✔ the Name field is filled from the pasted header `[D2]` → "Name field: \"qa5-fm-pasted-121852\""
- ✔ the Description field is filled from the pasted header `[D2]` → "Description field: \"Skill pasted from a full SKILL.md file\""
- ✔ no warning about the extra keys (license, version) is shown → "warnings: 0"
- ✘ the saved Instructions hold only the pasted body `[D2]` → "\"---\\nname: qa5-fm-121852\\ndescription: Header walk 121852\\n---\\n\\n# Pasted body\\n- one\""


## Step 6 ✔ Preview hides the header; the draft survives the switch

- ✔ Preview shows the body → "\"Pasted body\\none\\ntwo\\nunsaved-marker\""
- ✔ Preview shows no header text (`name:`, `description:`, `license:`) `[D3]` → "\"Pasted body\\none\\ntwo\\nunsaved-marker\""
- ✔ the unsaved edit is still in the editor after Preview → Edit → "\"Pasted body\\n- one\\n- two\\n- unsaved-marker\""
- ✔ Save is still enabled (nothing was saved by switching) → "Save enabled: true"


## Step 7 ✔ Export the skill

- ℹ exported file → "evidence/j14-qa5-fm-121852.md"
- ✔ the file starts with a header that names the skill → "\"---\\nname: qa5-fm-121852\\ndescription: Header walk 121852\\nlicense: MIT\\nversion: 1.\""
- ✔ the file has exactly one header block (two `---` lines) `[D4]` → "lines that are `---`: 2"
- ✔ the body appears once → "occurrences: 1"


