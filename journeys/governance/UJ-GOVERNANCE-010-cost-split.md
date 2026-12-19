---
id: "UJ-GOVERNANCE-010"
title: "See what the run cost and who spent it"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J10"
spec: "specs/governance/journeys/UJ-GOVERNANCE-010-cost-split.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "SMOKE-CNS-01/02 (stage doc `Consumption.md`), Limits.md \"Estimate line\" / \"Remaining project budget moves\"; no TMS dir"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-010 — See what the run cost and who spent it

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | See what the run cost and who spent it — a pre-run estimate (cost + tokens per run) and the remaining project budget, then a Consumption card split Agent / Judge that adds up, per-case usage, sub-agent spend under Agent, and the budget lower by about the run's cost |
| Old app path | **stage2.elitea.ai 121**: CNS3Orchestrator → ⋯ → Evaluate (Beta) → suite `CNS3 · consumption` → footer "Estimated $… · Range …" + "Remaining project budget: $…" → Evaluate → Results History → run → Consumption card; case **View details → Trajectory** (Usage by role, BY AGENT) |
| Old TMS / auto cases | SMOKE-CNS-01/02 (stage doc `Consumption.md`), Limits.md "Estimate line" / "Remaining project budget moves"; no TMS dir |
| NG app equivalent | Agent → Evaluation tab → Runs → `run-start-form` (no estimate, P11) → `run-start` → `run-scorecard` → `run-consumption` Agent / Judge / Total ("not priced") → `trajectory-case-<id>` (no per-case usage, no per-agent split: P29) |
| Spec | [`UJ-GOVERNANCE-010-cost-split.js`](../../specs/governance/journeys/UJ-GOVERNANCE-010-cost-split.js) · `./run.sh UJ-GOVERNANCE-010` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-010 evidence](../../evidence/governance/UJ-GOVERNANCE-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **stage2.elitea.ai project 121** (existing CNS fixtures, `evaluation/6716_consumption_agents/deployed_stage2_121.json`: CNS3Orchestrator 20 / version 21, sub-agents CNS3aPostFinder 18 / CNS3bDocsScout 19, suite `CNS3 · consumption` 11, dataset 9, cases 20–22). NG mirrors the shape with a lead agent that calls getPost and delegates the author lookup to a sub-agent (getUser), 2 cases, an AI judge; the run is started with "How a case runs: Agent run" (runtime_plane, so the sub-agent really runs).

| Step | Action (UI) | Old app — observed (stage2.elitea.ai 121) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: toolkit (getPost, getUser), sub-agent, lead agent with the sub-agent (`Ref: EVL10-1`), approved delegation grant, dataset with 2 cases, AI judge | existing CNS3 fixtures | fixtures exist | [j10-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-0.png) |
| 1 | Runs: dataset + Agent run + judge chosen → an estimate of the run's cost and tokens | "Estimated $0.0955 · Range $0.0934–$0.0968", basis "3 cases · based on run #114 · agent + judge" ([j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j10-1.png)) | an estimated cost / tokens per run (**P11**) | [j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-1.png) |
| 2 | Remaining project budget next to the estimate (run form or Run limits) | "Remaining project budget: $298.62" ([j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j10-1.png)) | the remaining project budget (**P11**) | [j10-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-2.png) |
| 3 | Run evaluation → the run finishes | Evaluate → run #130 finished 3/3 | finished, 2 of 2 case(s) | [j10-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-3.png) |
| 4 | Consumption card: Agent and Judge rows apart, each with tokens and cost | Agent 90,450 / $0.0587 · Judge 9,443 / $0.0249 ([j10-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j10-3.png)) | Agent row + Judge row with tokens | [j10-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-4.png) |
| 5 | The rows add up | no combined row; the cases add up to each role | Agent + Judge = Total | [j10-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-5.png) |
| 6 | Per case: Agent and Judge usage of each case | case → Trajectory → "Usage by role" Agent / Judge rows ([j10-4-case.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j10-4-case.png)) | per-case Agent and Judge usage (**P29**) | [j10-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-6.png) |
| 7 | Sub-agent spend counted under Agent | BY AGENT 17,419 + 8,389 + 3,820 = Agent 29,628; no sub-agent role, nothing under Judge ([j10-4-byagent-114.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j10-4-byagent-114.png)) | no sub-agent role on the card (passes); a per-agent split naming the sub-agent inside the Agent figure (**P29**) | [j10-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-7.png) |
| 8 | Cost side: both roles priced | Agent $0.0587 · Judge $0.0249 | a $ cost per role (**P10**: demo prices nothing) | [j10-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-8.png) |
| 9 | After the run: remaining project budget lower by about the run's cost | $298.62 → $298.52 → $298.43 ([j10-6-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j10-6-after.png)) | a lower remaining budget (**P11**) | [j10-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-9.png) |

Docs vs observed (old): SMOKE-CNS-02 expects ~11 LLM calls per case with both sub-agents; the 12-18 runs #129/#130 skipped the sub-agents (3 steps per case); the doc's "Agent cost > Judge cost, about 2.1×" still holds (2.4×). The estimate line shows only cost (and its range); tokens appear in the API (`estimate.tokens`), not in the footer — the "tokens per run" part of the Limits.md row is not in the old UI. The estimate sits in the suite editor footer, open by default when a suite is selected (not only inside RUN LIMITS).
⚠ NG adds a **Total** row (Agent + Judge); old deliberately shows no combined total. Parity difference, not a defect.

Control run for J10: the same run's trajectory shows the delegation step `delegation QA5-evl10-sub-…` and the sub-agent's getUser ([j10-7-subagent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-7-subagent.png)), so the sub-agent did run and its spend exists; the NG run-analytics response carries `by_case` (agent / judge per case) that the UI never renders (`apps/elitea-web/src/shared/api/generated/model/analyticsEvaluationRun.zod.ts` `by_case`, `RunInsightCards.tsx:84-104` renders only agent/judge/totals). NG code: no estimate or remaining-budget in `RunStartForm.tsx` / `RunSuitesPanel.tsx` (grep `estimate|budget|remaining` empty apart from the limits explainer); the server has an analytics cost estimate for windows (`services/elitea-main/internal/api/v2/analytics/estimate_evaluation.go`), not a per-suite pre-run estimate.

New-app fixtures J10 (run 12182022, project 15): toolkit `qa5-evl10-jsonph-12182022` 24, agents `QA5-evl10-sub-12182022` 68 (version 77) / `QA5-evl10-lead-12182022` 69 (version 78), delegation grant 5 (approved), dataset `qa5-evl10-12182022` 26 (cases 63/64), dimension 35, eval run 50. Marker `Ref: EVL10-1-<run>`.
Old-app fixtures J10 (stage2 121, existing): CNS3Orchestrator 20 / suite `CNS3 · consumption` 11; new runs #129, #130 (no limits changed).
