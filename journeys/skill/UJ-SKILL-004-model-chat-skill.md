---
id: "UJ-SKILL-004"
title: "Use a skill in chat without an agent"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J4"
spec: "specs/skill/journeys/UJ-SKILL-004-model-chat-skill.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4263–4273; `test_chat_add_skill_participant_plus_menu.py`, `test_chat_tilde_mention_skill_without_agent.py`"
written: "2026-12-01 aliaksandr-valadzko"
report: "reports/skill/2026-12-01-aliaksandr-valadzko.md"
---

# UJ-SKILL-004 — Use a skill in chat without an agent

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Use a skill in chat without an agent |
| Old app path | Chat → `+` → Skills → participant chip (Switch Skill, version selector) |
| Old TMS / auto cases | ELITEA-4263–4273; `test_chat_add_skill_participant_plus_menu.py`, `test_chat_tilde_mention_skill_without_agent.py` |
| NG app equivalent | model chat → pin skill / `~` picker |
| Spec | [`UJ-SKILL-004-model-chat-skill.js`](../../specs/skill/journeys/UJ-SKILL-004-model-chat-skill.js) · `./run.sh UJ-SKILL-004` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-004 evidence](../../evidence/skill/UJ-SKILL-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-release-notes-<run>` (`Ref: REL-<run>`) | — | — | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-004-0.png) |
| 1 | New chat (no agent) | composer *Type your message… # for assistants*, `plus menu` (`old/j4-1.yml`) | composer, no agent | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-004-1.png) |
| 2 | Add the skill: old `+` → Skills → pick; new: `~` picker (or pin) | `+` → Modules/Agents/Pipelines/**Skills**/Toolkits/MCPs; Skills list has project skills + **Catalog** badges; chip **Switch Skill** + `version selector menu: base` + Switch to model; composer *Reply to qa5-release-notes…* ([j4-4-participant.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j4-4-participant.png)) | the picked skill shows in the composer | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-004-2.png) |
| 3 | Send "We fixed login timeouts and added dark mode." | reply **What changed** + `Ref: REL-4102` ([j4-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j4-5-reply.png)) | reply contains `Ref: REL-<run>` | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-004-3.png) |

Docs vs observed: none. ⚠ new docs: skill is *pinned to the conversation* rather than a participant that answers itself.
Control: same skill attached to an agent (J2) answering → model-chat path defect.
