# UJ-GUARDRAIL-007 — An admin blocks agent publishing: Publish is refused for an ordinary user outside the exception projects, and works again when the block is off: latest run

**Corresponds to Old app** · run `12101622` · published 2026-12-10 14:09 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **NOT CONFIRMED on demo (run 12101622; the spec only records what the user sees) — demo is not blocked for project 35, demo policy unknown (not called a defect); dev walked in both states with the setting switched by the user** · old app **WORKS** · priority 2

Journey: [UJ-GUARDRAIL-007](../../journeys/guardrail/UJ-GUARDRAIL-007-block-agent-publishing.md) · spec: [UJ-GUARDRAIL-007-block-agent-publishing.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-007-block-agent-publishing.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-007.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-007-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed the agent (API)


![UJ-GUARDRAIL-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-0.png)

## Step 1 ✔ Open the agent and its version actions menu: is Publish there, and is it usable?

- ℹ Publish item present → "yes"
- ℹ Publish item aria-disabled → "null"
- ℹ Publish item tooltip (title) → "none"
- ✔ the Publish action is in the menu → "present"

![UJ-GUARDRAIL-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-1.png)
![UJ-GUARDRAIL-007-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-1-menu.png)

## Step 2 ✔ Probe the policy as the user: a publish request for a version that does not exist

- ℹ probe status → "404"
- ℹ probe body → "{\"error\":\"version not found\"}"
- ℹ policy seen by the user → "publishing is NOT blocked for this project"

![UJ-GUARDRAIL-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-2.png)

## Step 3 ✔ Try to publish: open the wizard and fill Preparation, then Continue (validation)

- ℹ step after Continue → "Validation"
- ℹ dialog text → "Publish version Preparation Validation Publishing FAILValidation FAIL for version 153 Critical issues agent instructions are too short for a meaningful public agent no tags defined — add at least one relevant tag Warnings no conversation starters — users won't know how to begin Recommendations cons
- ℹ publish_validate answered while the policy is → "not blocked"

![UJ-GUARDRAIL-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3.png)
![UJ-GUARDRAIL-007-3-prepared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3-prepared.png)
![UJ-GUARDRAIL-007-3-validation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3-validation.png)
![UJ-GUARDRAIL-007-3-wizard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3-wizard.png)

## Step 4 ✔ Confirm Publish (only when the probe saw the refusal) and read the answer

- ℹ final click → "NOT made: the probe saw no refusal, the click would publish the agent"

![UJ-GUARDRAIL-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-4.png)

## Step 5 ✔ Control: a normal Save still works

- ✔ Save becomes enabled → "Save"
- ✔ Save is disabled again after saving → "Save"
- ℹ agents left with this run stamp → "0"
- ℹ published copies of this agent (public list) → "404 {\"error\":\"not found\"}"

![UJ-GUARDRAIL-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-5.png)
![UJ-GUARDRAIL-007-5-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-5-saved.png)

