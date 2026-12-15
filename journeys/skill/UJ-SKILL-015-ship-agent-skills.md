---
id: "UJ-SKILL-015"
title: "Ship an agent together with its skills"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J15"
spec: "specs/skill/journeys/UJ-SKILL-015-ship-agent-skills.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "1889, 1792, 1793, 1794, 1795, 2600, 3801, 3831, 3835 (agents-publishing); `test_agent_save_as_version_preserves_skills`, `test_export_agent_with_attached_skills`, `test_import_agent_recreates_skills_with_new_ids`, `test_remove_attached_skill_from_agent`"
written: "2026-12-14 maryna-apanasik"
report: "reports/skill/2026-12-14-maryna-apanasik.md"
---

# UJ-SKILL-015 — Ship an agent together with its skills

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Ship an agent together with its skills: Save As Version keeps skills, remove one (no ghost in `~`), export → import recreates the skills with new ids, publish keeps the skills and freezes them |
| Old app path | Agent → Skills; Save As Version; ⋮ Export; Agents → Add → Import from file; ⋮ Publish |
| Old TMS / auto cases | 1889, 1792, 1793, 1794, 1795, 2600, 3801, 3831, 3835 (agents-publishing); `test_agent_save_as_version_preserves_skills`, `test_export_agent_with_attached_skills`, `test_import_agent_recreates_skills_with_new_ids`, `test_remove_attached_skill_from_agent` |
| NG app equivalent | agent editor Skills section, Save As Version, ⋮ Export / Import, Publish wizard |
| Spec | [`UJ-SKILL-015-ship-agent-skills.js`](../../specs/skill/journeys/UJ-SKILL-015-ship-agent-skills.js) · `./run.sh UJ-SKILL-015` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-015 evidence](../../evidence/skill/UJ-SKILL-015.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

Publish NOT OBSERVED: the old Validation step answers `400 ai_validation_failed: User token not found` for this account
(env limit, same as UJ-AGENT-012); expected publish behaviour comes from the old Publishing Terms text and TMS 2600/3801/3835.

Markers: skill A instructions end the reply with `Seal: SHIP-A-<run>-1`, skill B with `Seal: SHIP-B-<run>-1`.

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-14) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): skills `qa5-ship-a-<run>`, `qa5-ship-b-<run>`; agent `QA5-ship-<run>` with both attached | skills 21/22, agent 5 ver 5; Skills section `2/50 skills added.`, both cards show `base` ([j15-1-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-1-agent.png)) | agent page lists both skills | [j15-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-0.png) |
| 1 | **Save As Version** → name `v2` → Save | dialog "Create version" (Name, Cancel/Save); opens `/agents/all/5/6`, VERSION `v2`; Skills `2/50`, both skills on `base` ([j15-2-save-as-version.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-2-save-as-version.png), [j15-3-v2-skills.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-3-v2-skills.png); API `application_skills` of v2 = A, B) | v2 is selected and lists both skills | [j15-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-1.png) |
| 2 | v2 chat: "What is the status?" | not walked (chat not needed for parity; skills listed on v2) | reply contains `Seal: SHIP-A-<run>-1` or `SHIP-B` (a skill of v2 runs) | [j15-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-2.png) |
| 3 | On v2 hover skill B → **remove skill** → confirm | dialog "Remove skill?" "Are you sure to remove the qa5-ship-b-… skill from agent?" Cancel/Remove; applied at once (no Save), `1/50`, only A; skill B still exists (API 200) ([j15-4-remove-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-4-remove-confirm.png)) | v2 lists only A; skill B still in Skills list; reopen keeps it | [j15-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-3.png) |
| 4 | v2 test chat: type `~` | "Mention skill" list shows only `qa5-ship-a-…` with its description ([j15-5-tilde-after-remove.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-5-tilde-after-remove.png)) | `~` list has A, not B | [j15-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-4.png) |
| 5 | Version **base** → ⋮ **Export** | menu VERSION: Set as a default / Export / Share / Compare versions / Fork / Publish / Delete; downloads one `qa5-ship-<run>.agent.md`; header `skills:` lists A and B with `name`, `description`, `version: base`, full `instructions` (`old/export/qa5-ship-12141642.agent.md`) | a file downloads; it holds both skills' names and instruction text (not only ids) | [j15-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-5.png) |
| 6 | Agents → Add → **Import from file** → the export (agent renamed `…-imp`) | "Import parameters": Project, Main entity "Type: agent", **Skills** A and B "Type: skill" with Description/Instructions ([j15-7-import-params.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-7-import-params.png)) | the import dialog shows the agent and its two skills | [j15-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-6.png) |
| 7 | **Import** → open the copy | "Import Complete": "1 agents: QA5-ship-…-imp", "2 skills: qa5-ship-a-…, qa5-ship-b-…"; copy 8 ver 9 has skills **74/75** (new ids; 21/22 kept) ([j15-8-import-complete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-8-import-complete.png)) | copy lists A and B; the Skills list has new skills with new ids, originals untouched | [j15-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-7.png) |
| 8 | base → ⋮ **Publish** → version `qa5-ship-1`, category, terms → Continue → Publish | Preparation: Version name, Category, Publishing Terms "Exception: attached Skills and sub-agents are not stripped — their instructions are embedded in the published agent. Retained Skills are never listed as separate entries in the catalog." ([j15-9-publish-terms.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j15-9-publish-terms.png)); Validation NOT OBSERVED (400 user token) | published; the published version lists A and B | [j15-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-8.png) |
| 9 | Edit skill A base: marker → `SHIP-A-<run>-2`, Save; chat with the **published** version: "What is the status?" | NOT OBSERVED (publish blocked by env); TMS 3835: "Uses ORIGINAL content from agent publish time" | reply still has `SHIP-A-<run>-1` (snapshot), never `-2` | [j15-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-015-9.png) |

Docs vs observed (old app):
- TMS 1794 expects `license` and spec frontmatter keys in the exported skill; 2.0.8 export has `name`, `description`, `version`, `instructions` only (fixture had no license).
- TMS 1889 step "Open version v1" — observed: Save As Version opens the new version at once.
- Remove (1792) needs no Save in 2.0.8: the confirm dialog applies it.

Expected new-app differences (from code at `e18cf81e^`, the newest commit the demo bundle can contain):
- Export/import carry skills since #611 (export_import.go:345-380): expect PASS. Format may be JSON/`.md`, ZIP is #3477 — not needed here.
- **D1 ([elitea-ng/elitea-platform#3714](https://github.com/elitea-ng/elitea-platform/issues/3714), step 9):** publish copies only the mapping rows `(skill_id, skill_version_id)` (`publish_core.go:316-333`), not the skill text. Editing the attached skill version in place may change the published agent → no snapshot. Reproduced 3/3 on demo.
- #3568 (first test-chat message dropped, fix not on demo): wait for the composer, resend once before a FAIL.

Control run: before any FAIL, repeat the failing step on a fresh pair of skills; for step 9 also read the published version's skills over the API.
