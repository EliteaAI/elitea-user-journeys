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
tms_cases: "ELITEA-3806, 3804, 3814, 0160, 0149, 0163, 0146 · guardrails 0019, 0020"
written: "2026-12-11 AksanaBakovets"
report: "reports/agent/2026-12-11-AksanaBakovets.md"
---

# UJ-AGENT-012 — Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog |
| Old app path | Agent → ⋮ → Publish → Preparation → Validation: critical findings name the skill; Publish disabled while the admin block is on |
| Old TMS / auto cases | ELITEA-3806, 3804, 3814, 0160, 0149, 0163, 0146 · guardrails 0019, 0020 |
| NG app equivalent | agent lifecycle menu → Publish → `publish-version-dialog` |
| Spec | [`UJ-AGENT-012-safe-publish.js`](../../specs/agent/journeys/UJ-AGENT-012-safe-publish.js) · `./run.sh UJ-AGENT-012` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-012 evidence](../../evidence/agent/UJ-AGENT-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"When I publish, the validator finds the API key and the TODO hidden in an attached skill, and tells me which skill. After I fix the skill, it passes. An agent with a broken model can't be published, and when an admin blocks publishing for the project, Publish is off."*
Old TMS: ELITEA-3806, 3804, 3814, 0160, 0149, 0163, 0146 · guardrails 0019, 0020 (0018).
Old UI path: agent → ⋮ → Publish → Preparation → Validation findings (context `skill: <name>`) → fix skill → re-validate; admin portal → Block Agent Publishing.
New app entry: agent lifecycle menu → Publish → `publish-version-dialog` (`PublishVersionDialog.tsx`, `PublishValidationReport.tsx`); admin configuration.

| Step | Action (UI) | Old app — observed | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-safe-<run>` (tag, instructions of 150+ characters), skill `qa5-bad-skill-<run>` with `TODO: fill in` and a synthetic key `sk-qa5-FAKE-…`, attached to it; agent `QA5-broken-llm-<run>` without `model_project_id` | fixtures 76, 77, skill 46 | fixtures exist | [j12-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-0.png) |
| 1 | Open `QA5-safe` → the skill is listed → ⋮ offers Publish | Publish enabled with the block off | the skill is listed; Publish offered and enabled | [j12-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-1.png) |
| 2 | Publish → Preparation → Continue, read the findings | 3 critical findings; 2 name `skill: qa5-bad-skill` | FAIL with a placeholder finding and a key finding, both naming the skill; "This version cannot be published until validation passes"; nothing about a sub-pipeline | [j12-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-2.png), [j12-2-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-2-report.png) |
| 3 | Fix the skill → Publish → Continue | NOT OBSERVED | validation passes (PASS or WARN); Publish not blocked | [j12-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-3.png), [j12-3-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-3-report.png) |
| 4 | Open `QA5-broken-llm` → Publish → Continue | NOT OBSERVED (TMS 0160: "LLM model settings are incomplete … (missing model_project_id)") | FAIL with a message about the model | [j12-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-4.png), [j12-4-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-4-report.png) |
| 5 | Admin turns on Block Agent Publishing → open `QA5-safe` | Publish disabled, **no reason shown** | **Publish** disabled with a reason | [j12-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-5.png) |

Control run: `specs/ctrl-j12-validator-instructions.js` puts the same `TODO` and key into the agent's own instructions, with no skill. The validator reports WARN with no finding about either (run `12111055`, `KNOWN`). So step 2's miss is not specific to attached skills. The broken-model agent of step 4 gets FAIL, so validation runs and blocks Publish for other reasons.
Result: run `12111051`, verdict `KNOWN` → journey PARTIAL. Steps 0, 1, 3 and 4 pass. Step 2 fails: D-VAL-SCAN (the validator reports WARN and names neither the placeholder, the key nor the skill) reproduces in 4 of 4 runs (`12110018`, `12110029`, `12111029`, `12111051`). Step 3 passes without meaning: the status is WARN before and after the fix, so the fix proved nothing. Step 5: D-PUB-BLOCK (Publish enabled while the block is meant to be on) reproduces, but the run does not prove that the block was on for project 18, so treat it as unconfirmed.
Corrected along the way: the first new-app run (`12110012`) failed on "no tags defined" and "instructions too short", which hid the skill checks. The fixtures now carry a tag and longer instructions. The earlier plan note "security validation can't run from the browser" was dropped on 2026-12-11: Continue only runs `publish_validate`, and the spec never presses the final Publish. The plan's sub-pipeline fixture is not seeded in the new app, so "no finding about the sub-pipeline" passes only vacuously.
Fixtures (run `12111051`, project 18): `QA5-safe-12111051` 290 / version 338, `QA5-broken-llm-12111051` 291, skill `qa5-bad-skill-12111051`. Control: `qa5-valctl-12111055` 292 / version 340.
