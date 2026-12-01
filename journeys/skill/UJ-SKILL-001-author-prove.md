---
id: "UJ-SKILL-001"
title: "Author & prove a skill"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J1"
spec: "specs/skill/journeys/UJ-SKILL-001-author-prove.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2430, 4275, 4635; `test_skill_editor_test_button_execution.py`"
written: "2026-12-01 aliaksandr-valadzko"
report: "reports/skill/2026-12-01-aliaksandr-valadzko.md"
---

# UJ-SKILL-001 — Author & prove a skill

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Author & prove a skill: write it with valid name rules and prove it works before giving it to anyone |
| Old app path | Skills → Add → New Skill; Test skill panel |
| Old TMS / auto cases | ELITEA-2430, 4275, 4635; `test_skill_editor_test_button_execution.py` |
| NG app equivalent | `/skills/create`; **Test skill** → `Try:` chat |
| Spec | [`UJ-SKILL-001-author-prove.js`](../../specs/skill/journeys/UJ-SKILL-001-author-prove.js) · `./run.sh UJ-SKILL-001` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-001 evidence](../../evidence/skill/UJ-SKILL-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence |
|---|---|---|---|---|
| 0 | Seed: nothing (J1 creates in the UI) | — | — | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-0.png) |
| 1 | `/skills/create`: Name `QA5 Bad_Name!`, Description | inline error *"Name must be lowercase letters, digits and hyphens only (no spaces), and cannot start or end with a hyphen or contain consecutive hyphens"*, **Save disabled** ([j1-2-name-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j1-2-name-invalid.png)) | a name error is shown and Save stays disabled (ng docs promise the same rule) | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-1.png) |
| 2 | Fix Name `qa5-release-notes-<run>`, Description, tag `qa5`, Instructions with `Ref: REL-<run>`; Save | (form: General/Instructions/Run settings, 50000 characters left) (`old/j1-1.yml`) | skill page opens with the name in the header | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-2.png) |
| 3 | Instructions → Preview | Preview default, Markdown rendered | Markdown rendered (heading text visible) | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-3.png) |
| 4 | **Test skill** → send "We fixed login timeouts and added dark mode." | Test panel on the right, model chip *Bedrock-GPT-6-Luna*; reply has heading **What changed** + `Ref: REL-4101` ([j1-5-test-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j1-5-test-reply.png)) | `Try: <name>` chat opens with the skill pinned; reply contains `Ref: REL-<run>` | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-4.png) |
| 5 | Skills list: search `qa5-release-notes-<run>` | (search by name: `test_skill_search.py`) | the skill is the row found | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-001-5.png) |

Docs vs observed: none. ⚠ new docs: Test/Try is a separate chat, not a side panel (redesign; result counts, not layout).
Control: if Try fails, pin the same skill in a plain model chat (J4 path). Reply OK there → Try path defect.
