# UJ-MODELCONFIG-005 — When a model refuses, the message says why: latest run

**KNOWN** · run `12281631` · published 2026-12-28 14:08 UTC · SamvelSimonyan · round · demo.elitea.ai · journey verdict **FAIL** · old app **NOT OBSERVED** · priority 3

Journey: [UJ-MODELCONFIG-005](../../journeys/model_configuration/UJ-MODELCONFIG-005-refusal-message.md) · spec: [UJ-MODELCONFIG-005-refusal-message.js](../../specs/model_configuration/journeys/UJ-MODELCONFIG-005-refusal-message.js) · report: [2026-12-28-SamvelSimonyan.md](../../reports/model_configuration/2026-12-28-SamvelSimonyan.md) · [history](../../history/model_configuration/UJ-MODELCONFIG-005.md) · all files: Release [`evidence-model_configuration`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-model_configuration)

🎬 **Video of the whole run:** [UJ-MODELCONFIG-005-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-005-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D3** reproduced

## Step 0 ✔ Seed: none; Usage shows the project budget

- ✔ Usage shows the project budget limit → "Unlimited"

![UJ-MODELCONFIG-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-005-0.png)

## Step 1 ✘ Chat on each model → "hi": a reply, or a refusal that names the real cause

- ℹ Claude Haiku 5.5 → "MODEL_BUDGET_EXHAUSTED: Elitea The usage budget for this work is used up. Refusals are reported to your administrators. View project usage Details for support less than a minute ago"
- ℹ GPT-5.6-Terra → "MODEL_BUDGET_EXHAUSTED: Elitea The usage budget for this work is used up. Refusals are reported to your administrators. View project usage Details for support less than a minute ago"
- ✘ no refusal blames the budget while the project budget is Unlimited `[D3]` → "Claude Haiku 5.5: MODEL_BUDGET_EXHAUSTED; GPT-5.6-Terra: MODEL_BUDGET_EXHAUSTED"

![UJ-MODELCONFIG-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-005-1.png)
![UJ-MODELCONFIG-005-1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-005-1-1.png)
![UJ-MODELCONFIG-005-1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-005-1-2.png)

