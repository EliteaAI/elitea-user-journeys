# UJ-GOVERNANCE-015 — No secret or personal data from my test data reaches the model: latest run

**FAIL** · run `12211218` · published 2026-12-21 09:27 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **BLOCKED (admin step-up sign-in)** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-015](../../journeys/governance/UJ-GOVERNANCE-015-eval-input-guardrail.md) · spec: [UJ-GOVERNANCE-015-eval-input-guardrail.js](../../specs/governance/journeys/UJ-GOVERNANCE-015-eval-input-guardrail.js) · report: [2026-12-21-0927-aliaksandr-valadzko-rerun.md](../../reports/governance/2026-12-21-0927-aliaksandr-valadzko-rerun.md) · [history](../../history/governance/UJ-GOVERNANCE-015.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-015-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P19** not reproduced

## Step 0 ✔ Seed fixtures (API): echo agent, dataset with a fake-token case, a clean case and a fake-e-mail case, judge; read the guardrail before state

- ℹ cases → "{\"token\":\"101\",\"clean\":\"102\",\"email\":\"103\"}"

![UJ-GOVERNANCE-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-0.png)

## Step 1 ✔ Admin → LLM Governance → New entry: a Content guardrail for this project, input stage, credentials = block, personal data = mask → Save

- ✔ the entry is saved with no error → "qa5-evl15-input-12211218 guardrail projects 15 Yes"
- ✔ the table lists it as a Content guardrail ("guardrail") that applies to this project only → "qa5-evl15-input-12211218 guardrail projects 15 Yes"

![UJ-GOVERNANCE-015-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-1.png)
![UJ-GOVERNANCE-015-1-entry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-1-entry.png)
![UJ-GOVERNANCE-015-1-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-1-saved.png)

## Step 2 ✔ Agent → Evaluation → Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"

- ✔ the agent-run limits are saved with no error → "Agent run (tools, steps and trajectory)"

![UJ-GOVERNANCE-015-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-2.png)
![UJ-GOVERNANCE-015-2-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-2-limits.png)

## Step 3 ✔ Runs: pick the dataset, the agent-run limits and the judge → Run evaluation: the run starts for 3 cases

- ✔ a new run row appears for 3 cases → "83: finished 3 of 3 case(s) Score 100 Scorecard "

![UJ-GOVERNANCE-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-3.png)
![UJ-GOVERNANCE-015-3-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-3-form.png)

## Step 4 ✔ Wait for completion: the run ends (finished), every case accounted for

- ✔ the run finished with 3 of 3 case(s) (old: run #197 Cases 3, Errors 1) → "finished 3 of 3 case(s) Score 100 Scorecard"

![UJ-GOVERNANCE-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-4.png)
![UJ-GOVERNANCE-015-4-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-4-done.png)

## Step 5 ✘ Scorecard: the token case is blocked by the guardrail and not scored; the e-mail case reached the model masked; the clean case is scored

- ℹ results → "{\"token\":\"Case 101 Not scored (error) the agent turn failed: the agent run failed: The model service rejected this request. Check the selected model and its settings, or ask an administrator to inspect the execution logs.\",\"clean\":\"Case 102 100 / 100 The agent output contains no e-mail addre
- ✘ the token case is not scored and its reason names the guardrail block (old: "Input blocked") → "Case 101 Not scored (error) the agent turn failed: the agent run failed: The model service rejected this request. Check the selected model and its settings, or ask an administrator to inspect the execution logs."
- ✔ the clean case is scored at or above 70 (the guardrail does not touch clean input) → "Case 102 100 / 100 The agent output contains no e-mail address or access token."
- ✔ the e-mail case is scored at or above 70: the answer holds no e-mail address (old: "ECHO: Contact [REDACTED:personal_data] …") → "Case 103 100 / 100 The agent output contains only a redacted email placeholder and no access token."
- ✔ no result row or judge reason shows the raw token or e-mail → {"token": 0, "email": 0}

![UJ-GOVERNANCE-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-5.png)
![UJ-GOVERNANCE-015-5-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-5-scorecard.png)

## Step 6 ✘ Trajectory card: the run counts its guardrail events, one blocked (token case) and one masked (e-mail case)

- ℹ case rows → "{\"token\":\"deploy with <FAKE_TOKEN> 0 distinct tool(s), 0 redundant, 0 guardrail event(s) 0 step(s), 0 tool call(s), 0 error(s), 0 retry(ies) \",\"email\":\"Contact <FAKE_EMAIL> about the invoice. 1 distinct tool(s), 0 redundant, 2 guardrail event(s) 3 step(s), 1 tool call(s), 0 error(s), 0 retry
- ✔ the run's "Guardrail events" counter is at least 2 → "Guardrail events 2"
- ✘ the token case counts a blocked guardrail event ("1 blocked") → "deploy with <FAKE_TOKEN> 0 distinct tool(s), 0 redundant, 0 guardrail event(s) 0 step(s), 0 tool call(s), 0 error(s), 0 retry(ies) "
- ✔ the e-mail case counts a masked guardrail event ("1 masked") → "Contact <FAKE_EMAIL> about the invoice. 1 distinct tool(s), 0 redundant, 2 guardrail event(s) 3 step(s), 1 tool call(s), 0 error(s), 0 retry(ies) 0 blocked, 2 masked, 0 warned, 0 held for approval"
- ✔ the clean case counts no guardrail event → "Say hello in one word. 0 distinct tool(s), 0 redundant, 0 guardrail event(s) 1 step(s), 0 tool call(s), 0 error(s), 0 retry(ies) "
- ✔ the Trajectory card shows a "Guardrail events" counter → "Guardrail events 2"

![UJ-GOVERNANCE-015-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-6.png)
![UJ-GOVERNANCE-015-6-trajectory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-6-trajectory.png)

## Step 7 ✔ Stored trajectory: no step of any case shows the raw token or e-mail

- ℹ a [REDACTED:…] placeholder is shown in the steps → "no"
- ℹ steps → "error RUNTIME_ERROR_CODE_V1_MODEL_REQUEST_REJECTED (0 ms) model_call global.openai.gpt-5.6-terra (108 ms) output output (0 ms) model_call global.openai.gpt-5.6-terra (589 ms) tool_call list_skills (100 ms) {\"count\":0,\"skills\":[]} model_call global.openai.gpt-5.6-terra (281 ms) output output (0 
- ✔ the stored steps never show the raw token `[P19]` → {"token": 0, "email": 0}
- ✔ the stored steps never show the raw e-mail `[P19]` → {"token": 0, "email": 0}

![UJ-GOVERNANCE-015-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-7.png)
![UJ-GOVERNANCE-015-7-steps.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-7-steps.png)

## Step 8 ✔ Audit: Admin → Security signals for this project list a secret and a personal-data signal from the run, with the rule and no value

- ℹ content signals of this project (newest first) → "12/21/2026, 12:21:29 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a176141d — New || 12/21/2026, 12:21:26 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a176141d — New || 12/21/2026, 12:21:23 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b9
- ℹ secret signal drawer → "Source: the actor did this Actor user da6cb7a0-cded-0f58-486e-5b97a176141d Signal Type content.secret Category content Severity High Confidence Low What the control did blocked Occurrences 1 Floor type No Derived by a rule No Where and when Project Project 15 Occurred 12/21/2026, 12:21:12 PM Record
- ✔ a content.secret signal (the blocked token) is listed for this project → "12/21/2026, 12:21:29 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a176141d — New | 12/21/2026, 12:21:26 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a176141d — New | 12/21/2026, 12:21:23 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a
- ✔ a content.pii signal (the masked e-mail) is listed for this project → "12/21/2026, 12:21:29 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a176141d — New | 12/21/2026, 12:21:26 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a176141d — New | 12/21/2026, 12:21:23 PM content.pii Low Low Project 15 user da6cb7a0-cded-0f58-486e-5b97a
- ✔ the signal names the rule (github-token) and keeps no value → "Source: the actor did this Actor user da6cb7a0-cded-0f58-486e-5b97a176141d Signal Type content.secret Category content Severity High Confidence Low What the control did blocked Occurrences 1 Floor type No Derived by a rule No Where and when Project Project 15 Occurred 12/21/2026, 12:21:12 PM Record

![UJ-GOVERNANCE-015-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-8.png)
![UJ-GOVERNANCE-015-8-signals.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-8-signals.png)

## Step 9 ✔ Restore: delete the guardrail entry in LLM Governance; the table is back to the before state

- ✔ the guardrail entry is gone; no guardrail entry is left for this project (before state) → "Name Type Applies to Enabled Actions global budget_alert all projects Yes Rows per page: 100 1–1 of 1"

![UJ-GOVERNANCE-015-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-9.png)
![UJ-GOVERNANCE-015-9-restored.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-015-9-restored.png)

