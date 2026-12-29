# UJ-MODELCONFIG-006 — See the page and pick a model: latest run

**KNOWN** · run `12281746` · published 2026-12-28 14:08 UTC · SamvelSimonyan · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-MODELCONFIG-006](../../journeys/model_configuration/UJ-MODELCONFIG-006-page-picker.md) · spec: [UJ-MODELCONFIG-006-page-picker.js](../../specs/model_configuration/journeys/UJ-MODELCONFIG-006-page-picker.js) · report: [2026-12-28-SamvelSimonyan.md](../../reports/model_configuration/2026-12-28-SamvelSimonyan.md) · [history](../../history/model_configuration/UJ-MODELCONFIG-006.md) · all files: Release [`evidence-model_configuration`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-model_configuration)

🎬 **Video of the whole run:** [UJ-MODELCONFIG-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D4** reproduced

## Step 0 ✔ Seed: none; the page opens with its tabs and model sections

- ℹ sections shown (old app: all seven, shared models listed in each) → "LLMs | AI Credentials"
- ✔ the LLMs section and the Default selector are shown → "{\"def\":\"GPT-6.1-Terra\",\"pick\":\"GPT-6.1-Terra\"}"

![UJ-MODELCONFIG-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-0.png)

## Step 1 ✔ OpenAI Template tab: base URL, server URL, project and a code sample for a model

- ℹ template fields → "OpenAI-BaseURL: https://demo.elitea.ai/llm/v1 | Server URL: https://demo.elitea.ai/api/v2 | Model: GPT-6.1-Terra"
- ✔ the template shows non-empty base URL, server URL, project and code → "all present"

![UJ-MODELCONFIG-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-1.png)

## Step 2 ✘ Pick GPT-6.1-Sol in the "Model" selector; reload: the pick stays (or is saved)

- ✔ the selector shows GPT-6.1-Sol right after the pick → "GPT-6.1-Sol"
- ✘ changing the model sends a save request (#4833 expects an auto-save or a Save button) `[D4]` → "no request"
- ✘ after reload the selector still shows GPT-6.1-Sol `[D4]` → "GPT-6.1-Terra"

![UJ-MODELCONFIG-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-2.png)

## Step 3 ✔ Restore: the project Default is what it was

- ✔ Default is back to what it was → "{\"before\":\"GPT-6.1-Terra\",\"now\":\"GPT-6.1-Terra\"}"

![UJ-MODELCONFIG-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-3.png)

