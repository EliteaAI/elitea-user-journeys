---
id: "UJ-SKILL-002"
title: "Reuse across agents, single source of truth"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J2"
spec: "specs/skill/j2-reuse-agents.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1735, 1736, 1791, 4155; `test_agent_instructions_tilde_mention.py`"
written: "2026-12-01 aliaksandr-valadzko"
report: "reports/skill/2026-12-01-aliaksandr-valadzko.md"
---

# UJ-SKILL-002 — Reuse across agents, single source of truth

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Reuse across agents, single source of truth: attach one skill to two agents, use it, edit once → both change |
| Old app path | Agent → Skills `+ Skill`; Test Agent; `~` mention; skill editor Save |
| Old TMS / auto cases | ELITEA-1735, 1736, 1791, 4155; `test_agent_instructions_tilde_mention.py` |
| NG app equivalent | Agent → Skills `+ Skill`; agent chat; `~` picker |
| Spec | [`j2-reuse-agents.js`](../../specs/skill/j2-reuse-agents.js) · `./run.sh 2` from `specs/skill/` |
| Status and evidence | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): skills `qa5-release-notes-<run>` (`Ref: REL-<run>1`), `qa5-haiku-reply-<run>` (`Seal: HK-BASE-1`); agents `QA5-Skills-A-<run>`, `QA5-Skills-B-<run>` | — | fixtures exist | `evidence/j2-0.png` |
| 1 | Agent A → Skills → `+ Skill` → pick haiku, then release-notes | picker: Search skills…, *Create new*, project skills; card shows name + `base`; counter `1/50 skills added.` (`old/j2-3-attached.png`) | both cards show; counter `2/50 skills added.` | `evidence/j2-1.png` |
| 2 | Agent B → attach both | same | counter `2/50` | `evidence/j2-2.png` |
| 3 | Agent B chat: "Write a short haiku about autumn." | reply ends `Seal: HK-…`; step row **"Skill: qa5-haiku-reply"** visible (`old/j3-5-agentA-v2-reply.png`) | reply contains `Seal: HK-BASE-1` | `evidence/j2-3.png` |
| 4 | Agent A chat: `~` → pick release-notes → "Changes: fixed login timeout; added dark mode." | **Mention skill** list with name + description of both attached skills; reply **What changed** + `Ref: REL-4101`; step row "Skill: qa5-release-notes" (`old/j2-5-tilde-reply.png`) | picker lists both; reply contains `Ref: REL-<run>1` | `evidence/j2-4.png` |
| 5 | Skill editor: change marker to `REL-<run>2`, Save | saved (`old/j2-6-edit-saved.png`) | saved (no error toast) | `evidence/j2-5.png` |
| 6 | Agent B new chat: "Write release notes: fixed login timeout; added dark mode." | reply `Ref: REL-4102` (`old/j2-8-agentB-after-edit.png`) | reply contains `Ref: REL-<run>2` | `evidence/j2-6.png` |

Docs vs observed: none. Old app shows the skill load as a step row; new app may not (not a verdict item).
Control: if an agent ignores the skill, use `~` explicitly (step 4 path); if `~` works, autonomous loading is the issue.
