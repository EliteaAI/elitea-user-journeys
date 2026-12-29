# UJ-MODELCONFIG-004 — Prove a model works before relying on it: latest run

**KNOWN** · run `12281629` · published 2026-12-28 14:08 UTC · SamvelSimonyan · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-MODELCONFIG-004](../../journeys/model_configuration/UJ-MODELCONFIG-004-test-connection.md) · spec: [UJ-MODELCONFIG-004-test-connection.js](../../specs/model_configuration/journeys/UJ-MODELCONFIG-004-test-connection.js) · report: [2026-12-28-SamvelSimonyan.md](../../reports/model_configuration/2026-12-28-SamvelSimonyan.md) · [history](../../history/model_configuration/UJ-MODELCONFIG-004.md) · all files: Release [`evidence-model_configuration`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-model_configuration)

🎬 **Video of the whole run:** [UJ-MODELCONFIG-004-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed: none; the edit form of gpt-6-astra-2026-09-03 opens

- ✔ the edit form of gpt-6-astra-2026-09-03 opens → "https://demo.elitea.ai/app/settings/edit-configuration/164"

![UJ-MODELCONFIG-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-0.png)

## Step 1 ✔ Test connection on the saved model: success with its duration

- ✔ Test connection says "Connected in N s" → "Connected in 2.7 s"

![UJ-MODELCONFIG-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-1.png)

## Step 2 ✔ Model name qa5-no-such-model (not saved) → Test connection: a failure that names the model / "not found"

- ℹ the earlier result is cleared after the change (ELITEA-4168) → "true"
- ✔ Test connection fails and says the model was not found → "Model not found"

![UJ-MODELCONFIG-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-2.png)

## Step 3 ✔ Cancel; reopen the model: nothing was changed

- ✔ Model name is still gpt-6-astra-2026-09-03 → "gpt-6-astra-2026-09-03"

![UJ-MODELCONFIG-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-3.png)

## Step 4 ✘ AI Providers → Check connections: the card result agrees with Test connection

- ℹ card after Check connections → "gpt-6-astra-2026-09-03 Not usable • Local High-Tier Low-Tier"
- ✘ the card does not call the model unusable after it connected (step 1) `[D1]` → "gpt-6-astra-2026-09-03 Not usable • Local High-Tier Low-Tier"

![UJ-MODELCONFIG-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-4.png)

