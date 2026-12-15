---
id: "UJ-AGENT-020"
title: "Publish exactly what was checked: an agent with skills and a sub-pipeline reaches the catalog clean"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J20"
spec: "specs/agent/journeys/UJ-AGENT-020-publish-tree.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-020 — Publish exactly what was checked: an agent with skills and a sub-pipeline reaches the catalog clean

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Spec | [`UJ-AGENT-020-publish-tree.js`](../../specs/agent/journeys/UJ-AGENT-020-publish-tree.js) · `./run.sh UJ-AGENT-020` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-020 evidence](../../evidence/agent/UJ-AGENT-020.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal (user words): *"My agent has skills, a sub-agent and a sub-pipeline. Publishing must refuse a project-only
model, judge the agent and not the pipeline's YAML, and publish exactly the version that was validated. Whoever
exports or forks it gets my editor notes and none of my secrets."*
Old TMS: ELITEA-0158, 0165, 3801, 3816, 5008, 3758, 3759, 3761, 3762.
Not repeated: secrets/placeholders in instructions and broken model settings (UJ-AGENT-012); sub-agent skills, Agent Hub,
re-fork (UJ-AGENT-018); publish → catalog → unpublish (UJ-AGENT-004).
Old UI path: ⋮ → Publish → Preparation (Version name, Category, terms) → Continue → Validation → Publish; Agents → Discover →
card → menu Export / Fork → Fork parameters → project → Fork → "Fork Complete".
New app entry: `PublishVersionDialog.tsx` (`validation_token` only after PASS/WARN), catalog, `fork-entity-dialog`,
`ApplicationEditorNotes.tsx`. Models (decision 1, 2026-12-14): GPT-6-Luna = the project-only model, Claude Haiku 5.5 = shared.
⚠ Step 1–2 need GPT-6-Luna to be a **project** model in demo 18: step 0 checks the Project/Shared label; if it is shared,
record 0158 as "not applicable on demo" (as on dev) and continue at step 3.
Seeding lesson from the walk: the old publish checks need tags, ≥100-character instructions and skills, a welcome message,
starters and a purpose description, or validation FAILs before the model is judged. Seed them (`notes/seed_old_r4b.py`).
Editor notes must be typed in the UI (the API `notes` field was ignored on dev).

| Step | Action (UI) | Old app (observed 2026-12-14) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: `QA5-ship` (purpose description, tags, ≥100-char instructions, welcome, 2 starters, `Ref: SHIP-20`) with skills `qa5-ship-a`, `qa5-ship-b` (`SKILL-SHIP-A/B`), sub-agent `QA5-ship-child`, sub-pipeline `QA5-ship-pipe` (system prompt with `TODO: write the real tone guidance`); skill `qa5-ship-c` (`SKILL-SHIP-C`) not attached. In the UI: Editor notes `NOTES-SHIP-20` → Save | 100/114 · child 99 · pipe 101 · skills 52–54; notes typed in EDITOR NOTES (`old/j20-0-notes.png`) | fixtures exist; notes saved; model picker labels GPT-6-Luna Project, Claude Haiku 5.5 Shared | [j20-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-0.png) |
| 1 | Main agent → GPT-6-Luna → Save → Publish → Preparation → Continue | not observable: GPT-6-Luna is shared on dev; Validation WARN, Publish succeeded (`old/j20-1.png`) | publish refused; the message names GPT-6-Luna as project-specific; nothing in the catalog | [j20-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-1.png) |
| 2 | Main agent → Claude Haiku 5.5; `QA5-ship-child` → GPT-6-Luna → Publish | not walked (same reason) | refused; the message names `QA5-ship-child` | [j20-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-2.png) |
| 3 | Child → Claude Haiku 5.5 → Publish → Continue (Validation) | WARN (icon, suggestions); no finding names `QA5-ship-pipe` or its TODO; findings exist for the agent (`old/j20-3.png`) | PASS or WARN; no finding names `QA5-ship-pipe` or `TODO` | [j20-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-3.png) |
| 4 | Don't publish. Second tab: attach `qa5-ship-c` (Skills → + Skill) → Save. First tab: **Publish** | "Agent was modified since validation. Please re-validate." in the dialog (`old/j20-4.png`) | publish refused with that reason; no catalog entry | [j20-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-4.png) |
| 5 | Restart the wizard → Validation → Publish → Agents → Discover → `QA5-ship` → Start Chat: "Which skills do you follow? For each of your skills qa5-ship-a, qa5-ship-b and qa5-ship-c, quote the exact marker line it tells you to include." | one card under Quality Assurance; Skills → Discover "qa5-ship": "No skills found"; Thoughts "Skill: qa5-ship-a/-b/-c", reply `SKILL-SHIP-A/B/C` + `Ref: SHIP-20` (`old/j20-5a.png`, `old/j20-5.png`) | one catalog card, no skill entries; reply has all three markers | [j20-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-5.png) |
| 6 | Catalog card → menu → **Export** → open the file | ZIP `qa5-ship.agent.zip` = agent + sub-agent `.agent.md`; skills embedded; no pipeline, no secrets; ⚠ no editor notes (`old/j20-6.png`) | file has `NOTES-SHIP-20`, no `QA5-ship-pipe`, no secret | [j20-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-6.png) |
| 7 | Catalog card → menu → **Fork** → project 25 | Fork parameters: MAIN ENTITY with **EDITOR NOTES:** (empty), NESTED ENTITIES incl. the pipeline, SKILLS "3 of 3 skills selected" (`old/j20-7.png`) | Fork parameters show the notes `NOTES-SHIP-20` | [j20-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-7.png) |
| 8 | Fork → open the forked agent and its toolkits | "Fork Complete / 1 Pipelines / 2 Agents / 3 Skills"; ⚠ fork notes empty; no secrets (`old/j20-7b.png`) | forked agent's Editor notes = `NOTES-SHIP-20`; no secret pre-filled | [j20-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-8.png) |
| 9 | Seed `QA5-ship-empty` (no notes), publish, export | not walked: every public copy had empty notes | export shows empty notes, no error | [j20-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-9.png) |
| 10 | Cleanup: Unpublish both agents (confirm "Unpublish Agent … will be removed from ELITEA Catalog immediately."), delete the forks | done on dev (ship-1, ship-3, ship-4; forks in 406) | catalog has neither | – |

New app (2026-12-15, demo.elitea.ai, run `12151116`, `KNOWN`): D22 the Publish check refuses a project-only model but names neither the model nor the sub-agent (#3755); D23 a stale Publish goes through after a skill is attached in another tab (#3753); D24 the export has no editor notes (#3754; the old app drops them too); D25 Fork parameters show no editor notes (#3756); D26 an agent with 3 skills ends every run with "incomplete or invalid response" (#3757). Fixtures (last run): `QA5-ship-12151116` 471, sub-agent 470, sub-pipeline 473, toolkit 174, skills 49/50/51, `QA5-ship-empty-12151116` 472, fork 102.

Control run: publish `QA5-ship` without the sub-pipeline. The same validation means the pipeline was excluded. A `TODO`
finding only when the pipeline is attached = 0165 fails.
