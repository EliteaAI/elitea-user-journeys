# UJ-GOVERNANCE-012 — Never exceed the monthly budget: latest run

**KNOWN** · run `12182153` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **BROKEN** · priority 1

Journey: [UJ-GOVERNANCE-012](../../journeys/governance/UJ-GOVERNANCE-012-monthly-budget-cap.md) · spec: [UJ-GOVERNANCE-012-monthly-budget-cap.js](../../specs/governance/journeys/UJ-GOVERNANCE-012-monthly-budget-cap.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-012.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P11** reproduced · **P31** reproduced · **P32** reproduced

## Step 0 ✔ Seed fixtures (API): plain agent, dataset with 2 cases, AI judge; read the before state of the project budget

- ℹ before state (API) → "{\"monthly_limit\":null,\"enabled\":false,\"limit_source\":\"unlimited\",\"spend\":0.218217}"

![UJ-GOVERNANCE-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-0.png)

## Step 1 ✔ Admin → Budgets: the project row shows its limit and this month's spend (before state)

- ℹ budget row before → "(owner) Personal project (owner) Unlimited $0.22 —"
- ✔ the project row shows "Unlimited" and a spend this period → "(owner) Personal project (owner) Unlimited $0.22 —"
- ℹ limit to set (half the month's spend) → "$0.11 < $0.22"

![UJ-GOVERNANCE-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-1.png)
![UJ-GOVERNANCE-012-1-before.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-1-before.png)

## Step 2 ✘ Edit budget: Monthly limit below the month's spend, Enforce on → Save; the dialog warns that calls will be blocked

- ℹ dialog → "Project budget — (owner) Monthly limit (USD) Monthly limit (USD) Leave empty for no ceiling. 0 is a real ceiling and refuses every call. Warning threshold (%) Warning threshold (%) Leave empty to inherit the platform threshold. Budget period Monthly Budget period The gateway bills on the calendar m
- ✘ before saving, the dialog warns that the limit is below the month's spend and calls will be blocked (old: "This limit is below the $22.25 already spent, so shared-model calls will be blocked immediately.") `[P31]` → "Project budget — (owner) Monthly limit (USD) Monthly limit (USD) Leave empty for no ceiling. 0 is a real ceiling and refuses every call. Warning threshold (%) Warning threshold (%) Leave empty to inherit the platform threshold. Budget period Monthly Budget period The gateway bills on the calendar m
- ✔ the budget is saved without an error → "saved"

![UJ-GOVERNANCE-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-2.png)
![UJ-GOVERNANCE-012-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-2-dialog.png)

## Step 3 ✔ The budget page shows the limit, the spend and ≥ 100 % used

- ℹ budget row after → "(owner) Personal project (owner) $0.11 $0.22 198.4%"
- ✔ the row shows the new limit $0.11 and the month's spend → "(owner) Personal project (owner) $0.11 $0.22 198.4%"
- ✔ Used reads 100 % or more (old: 101.15 %) → "(owner) Personal project (owner) $0.11 $0.22 198.4%"

![UJ-GOVERNANCE-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-3.png)
![UJ-GOVERNANCE-012-3-cap-reached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-3-cap-reached.png)

## Step 4 ✘ Project user: before the run, the app says the budget is used up (banner / remaining budget next to Run)

- ℹ banner → "Budget warning: Private has reached 198% of its monthly budget. View project usage"
- ℹ run form → "Dataset qa5-evl12-12182153 Dataset Run limits Run limits How a case runs How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl11-correct-12182052 qa5-evl11-correct-12182100 qa5-evl12-correct-12182143 qa5-evl12-correct-12182148 qa5-evl12-corr
- ✔ a budget banner is shown to the project user at ≥ 80 % (NG feature; old: none in Enforce mode on dev) → "Budget warning: Private has reached 198% of its monthly budget. View project usage"
- ✘ next to Run: remaining project budget $0.00 / "over the remaining monthly budget" (old suite footer) `[P11]` → "Dataset qa5-evl12-12182153 Dataset Run limits Run limits How a case runs How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl11-correct-12182"

![UJ-GOVERNANCE-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-4.png)
![UJ-GOVERNANCE-012-4-before-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-4-before-run.png)
![UJ-GOVERNANCE-012-4-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-4-form.png)

## Step 5 ✘ Run evaluation: the run is refused or stopped with a clear budget reason

- ℹ run row → "finished 2 of 2 case(s) No score Scorecard"
- ℹ reason → "none"
- ✘ the run does not finish normally: it is refused, errored or cancelled `[P32]` → "finished"
- ✘ the reason names the budget (old docs: "The budget for shared models has been reached…") `[P32]` → "finished 2 of 2 case(s) No score Scorecard"

![UJ-GOVERNANCE-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-5.png)
![UJ-GOVERNANCE-012-5-refused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-5-refused.png)

## Step 6 ✔ No case of the refused run is scored

- ℹ scorecard results → "Case 75 Not scored (error) the agent turn failed: predict: gateway responded with status 402 | Case 76 Not scored (error) the agent turn failed: predict: gateway responded with status 402"
- ✔ no case has a score → "Case 75 Not scored (error) the agent turn failed: predict: gateway responded with status 402 | Case 76 Not scored (error) the agent turn failed: predict: gateway responded with status 402"

![UJ-GOVERNANCE-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-6.png)
![UJ-GOVERNANCE-012-6-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-6-scorecard.png)

## Step 7 ✔ Clear the budget back to the default (restore the before state)

- ℹ budget row restored → "(owner) Personal project (owner) Unlimited $0.22 —"
- ✔ the project row reads "Unlimited" again (before state) and has nothing to clear → "(owner) Personal project (owner) Unlimited $0.22 —"

![UJ-GOVERNANCE-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-7.png)
![UJ-GOVERNANCE-012-7-restored.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-7-restored.png)

## Step 8 ✔ Control: the same run with the budget restored is scored

- ✔ the control run finished 2 of 2 case(s) → "finished 2 of 2 case(s) Score 77.5 Scorecard"

![UJ-GOVERNANCE-012-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-8.png)
![UJ-GOVERNANCE-012-8-control.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-8-control.png)
![UJ-GOVERNANCE-012-8-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-012-8-form.png)

