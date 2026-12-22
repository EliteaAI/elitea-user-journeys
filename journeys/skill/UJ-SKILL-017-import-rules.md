---
id: "UJ-SKILL-017"
title: "Import a skill file: what is accepted, what is refused, what a clash does"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J17"
spec: "specs/skill/journeys/UJ-SKILL-017-import-rules.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none found (check TMS before the first run)"
written: "2026-12-22 DzianisSlava (draft, not run)"
report: "none yet"
---

# UJ-SKILL-017 — Import a skill file: what is accepted, what is refused, what a clash does

Priority **2** · old app **NOT WALKED** · status **DRAFT: spec written, not run**

| | |
|---|---|
| Goal | A skill file with the right header imports and opens; a wrong file type, missing fields or a bad name is refused with a message that says why; importing a name that exists creates a separate skill |
| Docs | `how-tos/agents-pipelines/import-export.mdx`, section "Import a Skill" (Files, Required fields, Rules, Same Name, Versions) |
| Spec | [`UJ-SKILL-017-import-rules.js`](../../specs/skill/journeys/UJ-SKILL-017-import-rules.js) · `./run.sh UJ-SKILL-017` from `specs/skill/` |
| Not repeated here | ZIP and `.skill` packages with files (UJ-SKILL-010), skills inside an agent export (UJ-SKILL-015). The size limits (10 MB per file, 30 MB per version, 500 files) and the Claude plugin ZIP are **not** covered: they need large or special archives; add them after the first run if the area owner wants them |

Goal (user words): *"I load a skill from a file. If the file is wrong I want to be told what is wrong, and I do not want a good skill replaced by accident."*

All files are built by the spec in memory. The skill is `qa5-imp-<run>` (lowercase, digits, hyphens).

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 0 | Open Skills, show the side panel if it is hidden | not walked | the Import button is visible |
| 1 | Import `qa5-imp-<run>.md` with `name`, `description`, instructions body | not walked | dialog "Import skill" shows the name, description and instructions; no refusal |
| 2 | **Import** → the skill opens in the editor | not walked | message confirms the import and the dialog closes (no Import Complete screen); the skill has one version `base` |
| 3 | Import a `.txt` file | not walked | refused with "Only .md, .zip or .skill files can be imported." |
| 4 | Import an `.md` with no `description` | not walked | refused or flagged; the message names the missing field |
| 5 | Import an `.md` with an uppercase, over-long name (65 characters) | not walked | refused or flagged by the name rule (up to 64 characters: lowercase letters, digits, hyphens); record the exact message |
| 6 | Import the step 1 file again | not walked | a **second** skill with the same name appears; the first is not replaced; no warning (docs: "Same Name") |
| 7 | Skills list | not walked | two skills named `qa5-imp-<run>`, each with one version `base` |

Control run: if step 4 or 5 imports without any message, record the skill id and file content as the defect evidence and delete the skill, then repeat the step with the file from step 1 to prove the happy path still works.
Unverified in this draft: dialog test ids other than `skill-import-input` (taken from UJ-SKILL-010). Messages are read from the dialog or from role `alert`.
