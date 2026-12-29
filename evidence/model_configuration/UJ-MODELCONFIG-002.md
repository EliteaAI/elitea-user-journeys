# UJ-MODELCONFIG-002 — A wrong form tells me what is wrong: latest run

**KNOWN** · run `12281620` · published 2026-12-28 14:08 UTC · SamvelSimonyan · round · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-MODELCONFIG-002](../../journeys/model_configuration/UJ-MODELCONFIG-002-incomplete-save.md) · spec: [UJ-MODELCONFIG-002-incomplete-save.js](../../specs/model_configuration/journeys/UJ-MODELCONFIG-002-incomplete-save.js) · report: [2026-12-28-SamvelSimonyan.md](../../reports/model_configuration/2026-12-28-SamvelSimonyan.md) · [history](../../history/model_configuration/UJ-MODELCONFIG-002.md) · all files: Release [`evidence-model_configuration`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-model_configuration)

🎬 **Video of the whole run:** [UJ-MODELCONFIG-002-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D2** reproduced

## Step 0 ✔ Seed: none; the create form opens

- ✔ the LLM model create form opens → "https://demo.elitea.ai/app/settings/create-configuration/llm_model"

![UJ-MODELCONFIG-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-0.png)

## Step 1 ✔ Type only the display name: Save is enabled or says why not

- ℹ Save enabled with only the display name → "true"
- ✔ Save is enabled (old app) or disabled with a visible reason → "enabled=true"

![UJ-MODELCONFIG-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-1.png)

## Step 2 ✘ Save: a message names the missing required field and the form stays open

- ✘ a message says which required field is missing (old app: "Model name is required." …) `[D2]` → "[]"
- ✘ the form stays open (nothing saved) `[D2]` → "https://demo.elitea.ai/app/settings/model-configuration?reveal=%22167%22"

![UJ-MODELCONFIG-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-2.png)

## Step 3 ✘ AI Providers: no new incomplete card, or the card says why it is not usable

- ℹ incomplete model card → "qa5-mc-inc-12281620 Not usable • Local"
- ✘ nothing incomplete was saved (old app), or its card says why it is not usable `[D2]` → "qa5-mc-inc-12281620 Not usable • Local"

![UJ-MODELCONFIG-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-3.png)

