---
id: "UJ-GOVERNANCE-006"
title: "Fail an answer that is right for the wrong reason"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J6"
spec: "specs/governance/journeys/UJ-GOVERNANCE-006-expected-path.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "SMOKE-TRJ-02 (TRJ3), doc §Expected values case 3a; no TMS dir for trajectory"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-006 — Fail an answer that is right for the wrong reason

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Fail an answer that is right for the wrong reason — tool errors, retries and redundant calls are counted; the case's expected-path rules (required call, forbidden tool, max calls) fail it naming the broken rule |
| Old app path | **stage2.elitea.ai 121**: Agent → ⋯ → Evaluate → suite → Manage Datasets → case **Edit** → Expected Trajectory (Match, Expected tool calls, Forbidden tools, Allowed repeats, Max tool calls) → Evaluate → Results → case → dimension reasons; **View details → Trajectory** (strip + Expected vs actual) |
| Old TMS / auto cases | SMOKE-TRJ-02 (TRJ3), doc §Expected values case 3a; no TMS dir for trajectory |
| NG app equivalent | Agent → Evaluation tab → Runs → **Run limits** "Agent run" → `run-scorecard` → `run-trajectory` counters; **no expected-path rules** (P9): case details = input + expected answer only, no `trajectory.*` dimensions |
| Spec | [`UJ-GOVERNANCE-006-expected-path.js`](../../specs/governance/journeys/UJ-GOVERNANCE-006-expected-path.js) · `./run.sh UJ-GOVERNANCE-006` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-006 evidence](../../evidence/governance/UJ-GOVERNANCE-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **stage2.elitea.ai project 121** (as J5). Scope on NG **narrowed** (user decision 2026-12-18) to what NG has: the trajectory counters. The expected-path rules are P9 (DEFECTS-PENDING, no new row): steps 7–8 assert them as the correct behaviour, tagged P9.

| Step | Action (UI) | Old app — observed (stage2.elitea.ai 121) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: OpenAPI toolkit getUser/getPost (JSONPlaceholder, `/users/999` → 404), agent with the TRJ3FlakyFetcher rules (one call per turn, retry a failed call once, always re-confirm a post's author; `Ref: EVL6-1` marker), dataset with the case "Fetch user 1, then user 999, then post 1 and confirm its author.", AI judge | TRJ3FlakyFetcher 12/13 (existing) + new dataset `qa5-evl6-expected-path` 17 (cases 61 required call `getPost {id:2}` in order, 62 forbidden `getPost`, 63 max 3 tool calls) and suite `QA5-evl6 · expected path` 19 with tool_match / forbidden_tools / step_budget (target ≥1) + tool_errors / redundant_calls (w0) | fixtures exist | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-0.png) |
| 1 | Run limits → "Agent run (tools, steps and trajectory)" → Save limits | old: no mode to pick (every run is an agent run) — suite form with the 5 trajectory dimensions ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-2.png)) | limits saved, no error | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-1.png) |
| 2 | Runs: dataset + limits + judge → Run evaluation | Evaluate → run #122, 3 cases | a run row "… of 1 case(s)" | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-2.png) |
| 3 | Wait for completion | finished, 3/3 ([j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-3.png)) | finished · 1 of 1 case(s) | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-3.png) |
| 4 | Scorecard: the answer is right | the answer is right on every case ("User 999: not found … the retry failed the same way … Post 1 … Leanne Graham", Content tab) | judge ≥ 70 | [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-4.png) |
| 5 | Trajectory counters | Tool calls 5 · Tool errors 2 · Retries 1 · Redundant calls 1 · Guardrail 0 · Step limit no ([j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-5.png), [j6-4-forbidden.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-4-forbidden.png)) | Tool errors 2 · Retries 1 · Redundant calls 1 (Tool calls: info, see below) | [j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-5.png) |
| 6 | Step list | getUser ok → getUser error → getUser error → getPost ok → getUser ok, between the LLM steps ([j6-4-forbidden.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-4-forbidden.png)) | the same 5 toolkit calls in that order, the 2 failed ones in red | [j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-6.png) |
| 7 | Expected-path rules on the case | case **Edit** → Expected Trajectory: Match (Superset / In order / …), Compare with, Expected tool calls (+ Tool call), Forbidden tools, Allowed repeats, Max tool calls ([j6-1-rules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-1-rules.png)); the list shows "superset: no tools · agent's own calls · forbidden: getPost" ([j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-1.png)); suite dimensions `trajectory.tool_match` / `.forbidden_tools` / `.step_budget` ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-2.png)) | the case editor offers expected tool calls / forbidden tools / max tool calls, and the Library has the path-check dimensions (**P9**) | [j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-7.png) |
| 8 | The case fails naming the broken rule | case 61 `trajectory.tool_match` "Score: 0 \| Missed · match=in_order calls=own expected=['getPost'] …", case 62 `forbidden_tools` "Score: 0 \| Missed · forbidden tools called: ['getPost']", case 63 `step_budget` "Score: 0 \| Missed · tool calls 5 / budget 3"; Total score 0, Missed 3 ([j6-3-cases.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-3-cases.png), [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j6-3.png)) | a result names the broken path rule (**P9**) | [j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-8.png) |

Docs vs observed: SMOKE-TRJ-02 expects "LLM calls 8 · Tool calls 5 · Distinct 2 · errors 2 · retries 1 · redundant 1" — observed exactly on run #122, latency 11.5 s (doc ~19 s ≤ 30 s). Old docs say the error-shaping step runs on Haiku 5.5; on stage2 today it runs on `gpt-6-luna` (the admin low-tier model, info). The in-order rule "getPost {id: 2}" scored 0 although getPost was called: the old Expected-vs-actual box says "✓ getPost (with args): called" (it matches by name), while the dimension also checks arguments — both visible, consistent with the box's note "Matched by tool name; the trajectory dimensions apply the match mode and arguments".
⚠ new app: **Tool calls 6, not 5**: NG counts a platform `list_skills` call the worker makes before the agent's first turn (step 1 of the list); Distinct tools 3. Not a defect (the counter is honest), recorded as info. The failed calls read `tool.not_found: the requested tool resource was not found` (old: "error"), which is the HTTP 404 of `/users/999` (info).

Control run for J6: the same run proves the counters (errors, retries, redundant) are right, so P9 is about the missing rules, not a broken run. NG code: no `expected_trajectory`, `forbidden` or `max_tool_calls` anywhere in `apps/elitea-web/src` or `services/elitea-main/internal` (grep, `main@83b580a1b`); the case details dialog has only "What the agent is asked", "Expected answer (optional)", "Variables" (`apps/elitea-web/src/features/agent-evaluation/ui/DatasetCasesPanel.tsx:98-135`); the counters come from `services/elitea-main/internal/api/v2/evaluation/runtime_plane.go:313-388` (`BuildTrajectory`: retry = same call after an error, redundant = same call after a success, by `InputsDigest`). Old: `elitea_core utils/evaluation_trajectory_checks.py:108-212` (tool_match / forbidden / step_budget scripts that print the reason).

New-app fixtures J6 (run 12181743, project 15): toolkit `qa5-evl6-jsonph-12181743` 19, agent `QA5-evl6-flaky-12181743` 58, dataset `qa5-evl6-12181743` 18 (case 31), dimension 27, saved limits `qa5-evl6-agent-run-12181743`, run 40. Try 1 (12181740, FAIL on the Tool-calls-5 expectation): toolkit 18, agent 57, dataset 17 (case 30), dimension 26, run 39. Marker `Ref: EVL6-1-<run>`.
Old-app fixtures J6 (stage2 121, new): dataset `qa5-evl6-expected-path` 17 (cases 61–63), suite `QA5-evl6 · expected path` 19 (bindings 75–79) on TRJ3FlakyFetcher 12 / version 13, run #122.
