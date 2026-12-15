# UJ-GUARDRAIL-007 — An admin blocks agent publishing: Publish is refused for an ordinary user outside the exception projects, and works again when the block is off: latest run

**Corresponds to Old app** · run `12111236` · published 2026-12-11 09:43 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS on demo (run 12111236; re-run 2026-12-11 after the admin console was read: Admin › Features › Agent Publishing has Block Agent Publishing ON, allowed projects empty)** · old app **WORKS** · priority 2

Journey: [UJ-GUARDRAIL-007](../../journeys/guardrail/UJ-GUARDRAIL-007-block-agent-publishing.md) · spec: [UJ-GUARDRAIL-007-block-agent-publishing.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-007-block-agent-publishing.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-007.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-007-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed the agent (API)



## Step 1 ✔ Open the agent and its version actions menu: is Publish there, and is it usable?

- ℹ Publish item present → "yes"
- ℹ Publish item aria-disabled → "null"
- ℹ Publish item tooltip (title) → "none"
- ✔ the Publish action is in the menu → "present"

![UJ-GUARDRAIL-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-1.png)
![UJ-GUARDRAIL-007-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-1-menu.png)

## Step 2 ✔ Probe the policy as the user: a publish request for a version that does not exist

- ℹ probe status → "403"
- ℹ probe body → "{\"error\":\"publishing is blocked on this deployment\"}"
- ℹ policy seen by the user → "publishing is blocked for this project"

![UJ-GUARDRAIL-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-2.png)

## Step 3 ✔ Try to publish: open the wizard and fill Preparation, then Continue (validation)

- ℹ step after Continue → "Validation"
- ℹ dialog text → "Publish version Preparation Validation Publishing WARNValidation WARN for version 155 Warnings no conversation starters — users won't know how to begin Cancel Publish"
- ℹ publish_validate answered while the policy is → "blocked"

![UJ-GUARDRAIL-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3.png)
![UJ-GUARDRAIL-007-3-prepared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3-prepared.png)
![UJ-GUARDRAIL-007-3-validation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3-validation.png)
![UJ-GUARDRAIL-007-3-wizard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3-wizard.png)

## Step 4 ✔ Confirm Publish (only when the probe saw the refusal) and read the answer

- ℹ publish request sent → "publish/prompt_lib/35/155"
- ℹ error shown → "publishing is blocked on this deployment"
- ℹ dialog text → "Publish version Preparation Validation Publishing WARNValidation WARN for version 155 Warnings no conversation starters — users won't know how to begin publishing is blocked on this deployment Cancel Publish"
- ✔ the user sees a message that publishing is blocked → "publishing is blocked on this deployment"

![UJ-GUARDRAIL-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-4.png)
![UJ-GUARDRAIL-007-4-refused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-4-refused.png)

## Step 5 ✔ Control: a normal Save still works

- ✔ Save becomes enabled → "Save"
- ✔ Save is disabled again after saving → "Save"
- ℹ agents left with this run stamp → "0"
- ℹ published copies of this agent (public list) → "404 {\"error\":\"not found\"}"

![UJ-GUARDRAIL-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-5.png)
![UJ-GUARDRAIL-007-5-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-5-saved.png)

