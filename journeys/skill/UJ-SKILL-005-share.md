---
id: "UJ-SKILL-005"
title: "Share & distribute"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J5"
spec: "specs/skill/j5-share.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2438, 3749, 2602, 4194; `test_skill_export_import.py`"
written: "2026-12-01 aliaksandr-valadzko"
report: "reports/skill/2026-12-01-aliaksandr-valadzko.md"
---

# UJ-SKILL-005 — Share & distribute

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Share & distribute: export → import elsewhere; publish → Marketplace → attach in another agent → unpublish |
| Old app path | ⋮ Export; Add → Import from file; ⋮ Publish |
| Old TMS / auto cases | ELITEA-2438, 3749, 2602, 4194; `test_skill_export_import.py` |
| NG app equivalent | ⋮ Export; List tab Import; Publish → `/marketplace`; Fork |
| Spec | [`j5-share.js`](../../specs/skill/j5-share.js) · `./run.sh 5` from `specs/skill/` |
| Status and evidence | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-release-notes-<run>` (`Ref: REL-<run>`, tag qa5); agent `QA5-Skills-C-<run>` | — | — | `evidence/j5-0.png` |
| 1 | ⋮ → Export | menu VERSION: Set as a default / Export / Share / Fork / Publish / Delete; SKILL: Share / Pin / Run History / Delete skill; downloads `qa5-release-notes.md` with frontmatter name/description/metadata (elitea-tags, model) (`old/j5-2-menu.png`, `old/files/`) | a `.md` downloads with the name in frontmatter and the marker in the body | `evidence/j5-1.png` |
| 2 | Import the file (renamed `…-imported`) — new app stays on the list; check the card, then reopen | Add → **Import from file** → dialog PROJECT + MAIN ENTITY preview → Import → opens skill on **base**, tag qa5, marker kept (`old/j5-7-import-dialog.png`, `old/j5-8-imported.png`) | import dialog → imported skill opens with marker and tag | `evidence/j5-2.png` |
| 3 | ⋮ → Publish | dialog Preparation/Validation/Publishing, Version name (*letters, numbers, dots, hyphens and underscores*), Category, Publishing Terms, Continue disabled until filled (`old/j5-3-publish.png`; **not submitted** on dev — shared Catalog) | publish wizard completes; version shows as published | `evidence/j5-3.png` |
| 4 | Marketplace → Kind Skills → search name | (not observed) | listing found | `evidence/j5-4.png` |
| 5 | From the listing: add to agent C | (not observed) | agent C card shows the skill | `evidence/j5-5.png` |
| 6 | Unpublish (on the published version `qa5-pub-<run>`) | (not observed) | listing gone from Marketplace search | `evidence/j5-6.png` |

Docs vs observed: none. Old app: publish not walked past the dialog (shared catalog hygiene, rule 8).
Control: if import fails, re-import the untouched export; if Marketplace search misses, browse with Kind=Skills.
