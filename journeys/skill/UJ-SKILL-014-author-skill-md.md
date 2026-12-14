---
id: "UJ-SKILL-014"
title: "Author a skill as a SKILL.md"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J14"
spec: "specs/skill/journeys/UJ-SKILL-014-author-skill-md.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4276, 4277, 4278, 4280, 4282, 4745, 4746, 4762; 2432"
written: "2026-12-14 maryna-apanasik"
report: "reports/skill/2026-12-14-maryna-apanasik.md"
---

# UJ-SKILL-014 — Author a skill as a SKILL.md

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Author a skill as a SKILL.md: open a new skill, fill it through the header, edit a field and see the header follow, break the header, paste a whole SKILL.md, check Preview hides the header and the draft survives the mode switch, save, export |
| Old app path | Skills → **Add → New Skill** → **Instructions (SKILL.md)** Edit mode (`</>`); fields; **Preview mode** (eye); ⋮ → **Export** |
| Old TMS / auto cases | ELITEA-4276, 4277, 4278, 4280, 4282, 4745, 4746, 4762; 2432 |
| NG app equivalent | Skills → **New skill** (`/app/skills/create`): Name, Description, Tags, **Instructions** + **Preview**; **Export** button — no header block (see Expected differences) |
| Spec | [`UJ-SKILL-014-author-skill-md.js`](../../specs/skill/journeys/UJ-SKILL-014-author-skill-md.js) · `./run.sh UJ-SKILL-014` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-014 evidence](../../evidence/skill/UJ-SKILL-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

All seven capabilities walked on dev.elitea.ai 2.0.8 (`old/j14-*.png`).

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-14) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Pick unique name `qa5-fm-<run>`; check over the API that no such skill exists | none | name is free | [j14-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-0.png) |
| 1 | Skills → **New skill**; look at **Instructions** | opens in **Edit**; editor shows `---`, `name:`, `description:` (empty), `metadata: elitea-model…`, `---`; no validation error; counter visible ([j14-11-create-mode.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j14-11-create-mode.png)) | the editor shows an empty header with `name:` and `description:` and no error | [j14-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-1.png) |
| 2 | Type the name and description **into the header lines**; type a body line below; Save | Name and Description fields fill as you type; Save creates the skill (id 20); stored Instructions = body only; page opens in **Preview** ([j14-12-create-filled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j14-12-create-filled.png), `j14-13-after-first-save.png`) | Name and Description fields show the typed header values; the skill is in the Skills list with that name and description; its stored Instructions hold only the body | [j14-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-2.png) |
| 3 | Type a suffix in the **Name** field, then in the **Description** field (with `:`, `"`, `#`) | only that header line is rewritten; the description is written quoted ([j14-4-field-edit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j14-4-field-edit.png)) | the header line `name:` / `description:` shows the new value; other lines are unchanged | [j14-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-3.png) |
| 4 | Break the header (unclosed quote in `name:`), edit the Description field, then fix the quote | both fields freeze at the last values; the editor text is not rewritten; after the fix the header value wins ([j14-5-broken-yaml.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j14-5-broken-yaml.png)) | fields keep their last values while the header is broken; a field edit leaves the editor text alone | [j14-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-4.png) |
| 5 | Select all in **Instructions** and paste a full SKILL.md (`name: pasted-skill-example`, `description`, `license`, `version`, body) | Name/Description fill from the header; no warning; Save stores the body only; reopen shows the header again with `license`, `version` kept ([j14-8-paste.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j14-8-paste.png), `j14-9-reopen.png`) | Name/Description fill from the pasted header; the stored Instructions are the body | [j14-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-5.png) |
| 6 | Switch **Preview** → **Edit** with unsaved edits | Preview shows only the rendered body (no header); the unsaved draft and Save/Discard survive both switches; nothing is saved ([j14-6-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j14-6-preview.png)) | Preview shows no `name:`/`description:`/`---` text; edits survive; Save stays enabled | [j14-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-6.png) |
| 7 | **Export** the skill | `.md`: header (`name`, `description`, `metadata: elitea-*`) then the body once (`notes/old-export-qa5-fm-new-1150.md`) | the file starts with one header block and the body appears once; no second `---` block | [j14-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-014-7.png) |

Docs vs observed (old app):
- TMS 4280 expects every non-ELITEA key to be dropped on Save; 2.0.8 keeps `license`, `version`, `allowed-tools` in `meta.frontmatter` and drops `tags`.
- TMS 4745 says a saved skill opens in Preview; observed the same, and after the very first Save of a new skill the page also switches to Preview.
- Repairing a broken header throws away a field edit made while it was broken (` ZZ` in the Description was lost).

Expected new-app differences (known before the run, from the code and the manual probe):
- D1 ([#3697](https://github.com/elitea-ng/elitea-platform/issues/3697)): no header block in the Instructions editor, so steps 1–4 have nothing to type into (`SkillForm.tsx:261-290`, `notes/new-2-create.png`). Asserted as the old behaviour; if the author decides this is by design the verdict is a parity difference, not a defect.
- D2 ([#3698](https://github.com/elitea-ng/elitea-platform/issues/3698)): pasting a whole SKILL.md leaves Name/Description untouched and saves the header as part of Instructions (skill 56, `notes/new-3-preview.png`).
- D3 ([#3699](https://github.com/elitea-ng/elitea-platform/issues/3699)): Preview renders the pasted header as text.
- D4 ([#3700](https://github.com/elitea-ng/elitea-platform/issues/3700)): Export puts a fresh header in front of Instructions unchanged: a pasted header makes **two** `---` blocks (`notes/new-export-qa5-fm-ng-1150.md`).

Control run for J14: before any FAIL, repeat step 5 and 7 by hand in a fresh skill once and read the stored Instructions over the API.
