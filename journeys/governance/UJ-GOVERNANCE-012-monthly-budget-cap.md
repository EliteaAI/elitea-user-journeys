---
id: "UJ-GOVERNANCE-012"
title: "Never exceed the monthly budget"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J12"
spec: "specs/governance/journeys/UJ-GOVERNANCE-012-monthly-budget-cap.js"
old_status: "BROKEN"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "docs `admin-portal/cost-usage/budgets.mdx` \"Budget Reached\"; TMS `usage-cost-tracking/budget-warnings` ELITEA-3735…3742 (chat banners only, no eval case)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-012 — Never exceed the monthly budget

Priority **1** · old app **BROKEN**

| | |
|---|---|
| Goal | Never exceed the monthly budget — an admin sets a monthly limit on the project (or member) below this month's spend; the budget page shows the spend at ≥ 100 %, the project user is warned before a run, and a new evaluation run is refused with a clear budget reason, scoring nothing; with the limit restored the same run is scored |
| Old app path | **dev.elitea.ai 564** (admin): Admin `/admin/app/budgets` → Personal Projects → search 564 → **Edit budget** → Monthly limit (USD) → Save; agent → ⋯ → **Evaluate** → suite (footer "Remaining project budget" / "The estimate is over the remaining monthly budget.") → **Evaluate** |
| Old TMS / auto cases | docs `admin-portal/cost-usage/budgets.mdx` "Budget Reached"; TMS `usage-cost-tracking/budget-warnings` ELITEA-3735…3742 (chat banners only, no eval case) |
| NG app equivalent | Admin `/admin/app/budgets` (`admin-budgets-search`, `admin-budgets-edit-<pid>`, `admin-budget-dialog`, `admin-budget-limit`, `admin-budget-enabled`, `admin-budget-save`, `admin-budgets-clear-<pid>`); `budget-warning-banner`; Agent → Evaluation tab → Runs → `run-start` → run row → Scorecard |
| Spec | [`UJ-GOVERNANCE-012-monthly-budget-cap.js`](../../specs/governance/journeys/UJ-GOVERNANCE-012-monthly-budget-cap.js) · `./run.sh UJ-GOVERNANCE-012` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-012 evidence](../../evidence/governance/UJ-GOVERNANCE-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **dev.elitea.ai 564** (personal project; I am a platform admin there). The cap is reached by setting the limit **below the month's spend** — on demo spending more cannot reach a cap (P10: most calls are unpriced and add $0), so NG does the same with half of project 15's month spend ($0.11 < $0.22). Only the budget of the own project is changed, and it is restored (see "Restore" below).

| Step | Action (UI) | Old app — observed (dev 564) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: plain agent (`Ref: EVL12-1`), dataset with 2 cases, AI judge; read the project budget's before state (restore target) | J1 fixtures reused (agent 243, suite 31, 3 cases); before: 564 Explicit $1000, member unlimited | fixtures exist; before state "unlimited" | [j12-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-0.png) |
| 1 | Admin → Budgets: the project row shows its limit and this month's spend | $1000.00 · $22.25 · 2.23 % · Explicit ([j12-1-budgets.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-1-budgets.png)) | row "Unlimited" + a spend this period | [j12-1-before.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-1-before.png) |
| 2 | Edit budget: Monthly limit below the spend, Enforce on → Save; the dialog warns that calls will be blocked | "This limit is below the $22.25 already spent, so shared-model calls will be blocked immediately." ([j12-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-2-dialog.png)) | the below-spend warning (**P31**); saved without error | [j12-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-2-dialog.png) |
| 3 | The budget page shows the limit, the spend and ≥ 100 % used | $22.00 · $22.25 · 101.15 % ([j12-3-cap-reached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-3-cap-reached.png)) | new limit, the spend, Used ≥ 100 % | [j12-3-cap-reached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-3-cap-reached.png) |
| 4 | Project user, before the run: a warning that the budget is used up | suite footer "Remaining project budget: $0.00" + "The estimate is over the remaining monthly budget." ([j12-4-estimate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-4-estimate.png)); no chat banner | a budget banner (NG feature) and the remaining budget next to Run (**P11**) | [j12-4-before-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-4-before-run.png) |
| 5 | Run evaluation → the run is refused or stopped with a clear budget reason | "Internal Server Error", run stuck in `created` 0/3 ([j12-5-toast.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-5-toast.png), [j12-5-stuck.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-5-stuck.png)) — old BROKEN; docs: refused | refused / errored / cancelled with a "budget" reason (**P32**) | [j12-5-refused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-5-refused.png) |
| 6 | No case of the refused run is scored | no case ran (0/3) | no case has a score | [j12-6-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-6-scorecard.png) |
| 7 | Clear the budget back to the default (restore) | Edit budget → 1000 → Save; row $1000.00 · Explicit ([j12-7-restored.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-7-restored.png)) | row "Unlimited", nothing to clear | [j12-7-restored.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-7-restored.png) |
| 8 | Control: the same run with the budget restored is scored | run #187 finished 3/3, 71.43 ([j12-8-control.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-8-control.png)) | finished 2 of 2 case(s) | [j12-8-control.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-8-control.png) |

Docs vs observed (old): the docs promise a refused start with "The budget for shared models has been reached. Requests are unavailable until the budget resets or an administrator raises the limit."; dev answers 500 and leaves a `created` run that blocks the Evaluate button (cancel it from the progress X). The banner from 80 % is documented for Enforce mode but `budget_warning` answered should_warn false at 101 % (no banner seen in chat). Member budgets ("Manage member budgets") exist only for team projects; a personal project's budget is its owner's, so no member limit was set (old docs; NG hides the action for personal projects too, `AdminBudgetsTable.tsx:188-193`).
⚠ NG differences by design: NG has a project budget banner ("Budget warning: Private has reached 198% of its monthly budget. View project usage"), which old dev did not show; the NG dialog adds Warning threshold, Budget period and NATS failure policy, and "Enforce this budget" (off by default on a new row).

Restore (shared-settings exception, own project only): old 564 before = Explicit $1000, member unlimited (`work/J12/old-before-*.json`) → after = the same (`work/J12/old-after-*.json`, set back in the UI, [j12-7-restored.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j12-7-restored.png)); the stuck runs #185/#186 were cancelled. NG 15 before = no row, "unlimited", enabled false, warning 80 (`work/J12/ng-before-*.json`) → after each run = identical (`work/J12/ng-after-*.json`; the spec clears it in step 7 with "Clear back to default", and a try/finally clears it if steps 3–6 throw).

Control run for J12: step 8 — the same agent, dataset and judge with the limit cleared finishes 2 of 2 and is scored, so the refused run's empty result is the budget. Code (`elitea-platform@83b580a1b`): the gateway refuses every call with 402 `budget_exceeded` "project budget exhausted for this billing period" (`services/elitea-llm-gateway/internal/llmproxy/budget_gate.go:520-528`, `failmode/fsm.go:270`); the evaluation run start has no budget check (`services/elitea-main/internal/api/v2/evaluation/start.go`, `run_handler.go:128`, grep `budget|402` empty), every case is sent, the predict client drops the 402 body ("predict: gateway responded with status 402", `api/v2/predict/gateway.go:143-145`), the orchestrator stores it as a case error ("the agent turn failed: …", `orchestrator.go:742-749`) and ends the run `finished` with no reason because no run-level failure is set (`orchestrator.go:338-343`).

New-app fixtures J12 (run 12182153, project 15): agent `QA5-evl12-plain-12182153` 74 (version 83), dataset `qa5-evl12-12182153` 31, dimension `qa5-evl12-correct-12182153` 40, refused run 59, control run 60; earlier attempts left agents 72/73, datasets 29/30, runs 55–58; project 15 budget set to $0.11 (enforced) at step 2 and cleared at step 7 (no row = before state). Marker `Ref: EVL12-1-<run>`.
Old-app fixtures J12 (dev 564): J1 fixtures reused (agent 243 version 292, suite 31, dataset 44); runs #185/#186 (budget reached; stuck `created`, then cancelled), #187 (control, finished 3/3, 71.43). Project 564 budget 1000 → 22 → 1000 (restored, UI).
