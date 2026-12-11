---
id: "UJ-AGENT-012"
title: "Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J12"
spec: "specs/agent/journeys/UJ-AGENT-012-safe-publish.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-012 — Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Spec | [`UJ-AGENT-012-safe-publish.js`](../../specs/agent/journeys/UJ-AGENT-012-safe-publish.js) · `./run.sh UJ-AGENT-012` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-012 evidence](../../evidence/agent/UJ-AGENT-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"When I publish, the validator finds the API key and the TODO hidden in an attached skill, and tells me which skill. After I fix the skill, it passes. An agent with a broken model can't be published, and when an admin blocks publishing for the project, Publish is off."*
Old TMS: ELITEA-3806, 3804, 3814, 0160, 0149, 0163, 0146 · guardrails 0019, 0020 (0018).
Old UI path: agent → ⋮ → Publish → Preparation → Validation findings (context `skill: <name>`) → fix skill → re-validate; admin portal → Block Agent Publishing.
New app entry: agent lifecycle menu → Publish → `publish-version-dialog` (`PublishWizardMessages.tsx`); admin configuration (`pages/admin/configurationFields.ts`).

| Step | Action (UI) | Old app — observed | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-safe-<run>`, skill `qa5-bad-skill-<run>` with `TODO: fill in` and a synthetic key `sk-qa5-FAKE-…`, attached to it; agent `QA5-broken-llm-<run>` without `model_project_id` | fixtures 76, 77, 78, skill 46 | fixtures exist | `evidence/j12-0.png` |
| 1 | Open `QA5-safe` → the skill is listed → ⋮ offers Publish | Publish enabled with the block off; "Publish version" dialog (Preparation / Validation / Publishing) | the skill is listed; Publish offered and enabled | `evidence/j12-1.png` |
| 2 | Run validation and read the findings | 3 critical findings; 2 name `skill: qa5-bad-skill`; none about the sub-pipeline; ⚠ the third has no owner and doesn't match the fixture | two critical findings naming the skill; **Publish** disabled; nothing about the sub-pipeline | `evidence/j12-2.png` |
| 3 | Fix the skill → re-validate | NOT OBSERVED | validation passes; **Publish** enabled | `evidence/j12-3.png` |
| 4 | Open `QA5-broken-llm` → Publish | NOT OBSERVED | publish blocked with a message about the model | `evidence/j12-4.png` |
| 5 | Admin turns on Block Agent Publishing → open `QA5-safe` | Publish disabled, **no reason shown** | **Publish** disabled with a reason | `evidence/j12-5.png` |

Control run: none yet. Planned: `QA5-safe` with no skill attached validates clean, so a step-2 block comes from the skill content.
Result: run `12102032` reads `PASS`, but **that is not a verified journey**. Steps 2–4 are recorded as NOT RUN (security validation is not runnable from the browser, user decision 2026-12-10), and step 5 was N/A because the block was off during the run. Verified in the new app: step 1 only (skill attached and listed, Publish offered and enabled). No journey verdict yet: steps 2–5 are BLOCKED until validation and the admin block can be exercised.
Corrected along the way: the plan's sub-pipeline fixture is not seeded in the new-app spec, so step 2's "nothing about the sub-pipeline" can't be checked there yet.
Fixtures (run `12102032`, project 18): `QA5-safe-12102032` 252 / version 280, `QA5-broken-llm-12102032` 253, skill `qa5-bad-skill-12102032`.
