# UJ-SKILL-014 — Author a skill as a SKILL.md: latest run

**KNOWN** · run `12141204` · published 2026-12-14 09:40 UTC · maryna-apanasik · round · demo.elitea.ai <RUN_PID> · journey verdict **FAIL (D1–D4)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-SKILL-014](../../journeys/skill/UJ-SKILL-014-author-skill-md.md) · spec: [UJ-SKILL-014-author-skill-md.js](../../specs/skill/journeys/UJ-SKILL-014-author-skill-md.js) · report: [2026-12-14-maryna-apanasik.md](../../reports/skill/2026-12-14-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-014.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-014-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced · **D4** reproduced

## Step 0 ✔ Pick a unique name and check it is free

- ✔ no skill qa5-fm-080428 in the Skills list yet → "matches: 0"

![UJ-SKILL-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-0.png)
![UJ-SKILL-014-0-skills-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-0-skills-list.png)

## Step 1 ✘ New skill: look at Instructions

- ℹ instructions on a new skill → "\"\""
- ✘ the Instructions editor shows an empty header (`---`, `name:`, `description:`, `---`) `[D1]` → "\"\" (empty editor, no header)"
- ✔ no validation error is shown before typing → "errors: 0"

![UJ-SKILL-014-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-1.png)
![UJ-SKILL-014-1-create.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-1-create.png)

## Step 2 ✘ Fill the header, add a body, Save

- ✘ the Name field shows the name typed into the header `[D1]` → "Name field: \"\""
- ✘ the Description field shows the description typed into the header `[D1]` → "Description field: \"\""
- ✔ the new skill is in the Skills list with its name and description → "rows named qa5-fm-080428: 1"
- ✘ the saved Instructions hold only the body (no header block) `[D1]` → "\"---\\nname: qa5-fm-080428\\ndescription: Header walk 080428\\n---\\n\\n# Walk body\\n- one\""

![UJ-SKILL-014-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-2.png)
![UJ-SKILL-014-2-header-typed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-2-header-typed.png)
![UJ-SKILL-014-2-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-2-saved.png)

## Step 3 ✘ Edit the Name and Description fields: the header follows

- ✘ the `name:` line of the header shows the new name `[D1]` → "\"---\\nname: qa5-fm-080428\\ndescription: Header walk 080428\\n---\\n\\n# Walk body\\n- one\""
- ✘ the `description:` line of the header shows the new description `[D1]` → "\"---\\nname: qa5-fm-080428\\ndescription: Header walk 080428\\n---\\n\\n# Walk body\\n- one\""
- ✔ the body below the header is unchanged → "body present: true"

![UJ-SKILL-014-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-3.png)
![UJ-SKILL-014-3-fields-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-3-fields-edited.png)

## Step 4 ✔ Break the header: the fields keep their last values

- ✔ the Name field keeps its last value while the header is broken → "Name: \"qa5-fm-080428-b\" (before: \"qa5-fm-080428-b\")"
- ✔ editing the Description field leaves the broken editor text untouched → "\"---\\nname: \\\"oops\\ndescription: broken\\n---\\n\\n# Walk body\\n- one\""

![UJ-SKILL-014-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-4.png)
![UJ-SKILL-014-4-broken-header.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-4-broken-header.png)

## Step 5 ✘ Paste a whole SKILL.md over Instructions

- ✘ the Name field is filled from the pasted header `[D2]` → "Name field: \"qa5-fm-080428-b\""
- ✘ the Description field is filled from the pasted header `[D2]` → "Description field: \"Header walk 080428: a \"q\" #1 ZZ\""
- ✔ no warning about the extra keys (license, version) is shown → "warnings: 0"
- ✘ the saved Instructions hold only the pasted body `[D2]` → "\"---\\nname: qa5-fm-pasted-080428\\ndescription: Skill pasted from a full SKILL.md fi\""

![UJ-SKILL-014-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-5.png)
![UJ-SKILL-014-5-pasted.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-5-pasted.png)

## Step 6 ✘ Preview hides the header; the draft survives the switch

- ✔ Preview shows the body → "\"name: qa5-fm-pasted-080428\\ndescription: Skill pasted from a full SKILL.md file\\nl\""
- ✘ Preview shows no header text (`name:`, `description:`, `license:`) `[D3]` → "\"name: qa5-fm-pasted-080428\\ndescription: Skill pasted from a full SKILL.md file\\nlicense: MIT\\nversion: 1.0.0\\nPasted body\\none\\ntwo\\nunsaved-marker\""
- ✔ the unsaved edit is still in the editor after Preview → Edit → "\"Pasted body\\n- one\\n- two\\n- unsaved-marker\""
- ✔ Save is still enabled (nothing was saved by switching) → "Save enabled: true"

![UJ-SKILL-014-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-6.png)
![UJ-SKILL-014-6-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-6-preview.png)

## Step 7 ✘ Export the skill

- ℹ exported file → "evidence/j14-qa5-fm-080428.md"
- ✔ the file starts with a header that names the skill → "\"---\\nname: qa5-fm-080428\\ndescription: Header walk 080428\\n---\\n---\\nname: qa5-fm-pas\""
- ✘ the file has exactly one header block (two `---` lines) `[D4]` → "lines that are `---`: 4"
- ✔ the body appears once → "occurrences: 1"

![UJ-SKILL-014-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-7.png)

