# UJ-MODELCONFIG-001 — Add our own model and use it: latest run

**KNOWN** · run `12281611` · published 2026-12-28 14:08 UTC · SamvelSimonyan · round · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-MODELCONFIG-001](../../journeys/model_configuration/UJ-MODELCONFIG-001-add-model-use.md) · spec: [UJ-MODELCONFIG-001-add-model-use.js](../../specs/model_configuration/journeys/UJ-MODELCONFIG-001-add-model-use.js) · report: [2026-12-28-SamvelSimonyan.md](../../reports/model_configuration/2026-12-28-SamvelSimonyan.md) · [history](../../history/model_configuration/UJ-MODELCONFIG-001.md) · all files: Release [`evidence-model_configuration`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-model_configuration)

🎬 **Video of the whole run:** [UJ-MODELCONFIG-001-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed: none (credential already in project); the credential is listed under AI Credentials

- ✔ the AI credential "Dial" is listed → "Dial"

![UJ-MODELCONFIG-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-0.png)

## Step 1 ✔ Add an LLM model on the credential and Test connection

- ✔ Test connection says the model is reachable ("Connected in N s") → "Connected"

![UJ-MODELCONFIG-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-1.png)

## Step 2 ✘ Save: the new card is listed and is not "Not usable"

- ✔ the new model card is listed → "qa5-mc-12281611 Not usable • Local"
- ✘ the new model is ready (old app: "OK • Local"), not "Not usable" `[D1]` → "qa5-mc-12281611 Not usable • Local"

![UJ-MODELCONFIG-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-2.png)

## Step 3 ✘ Chat (Orchestrator off): the new model is in "Select LLM Model"

- ✘ the chat model list offers the new model qa5-mc-12281611 `[D1]` → "Claude Haiku 5.5, GPT-5.6-Terra, GPT-6-Luna, GPT-6.1-Sol"

![UJ-MODELCONFIG-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-3.png)

## Step 4 ✘ Pick it and send: the reply carries the marker

- ℹ picked → "not in the list — control: sending on GPT-5.6-Terra"
- ✘ the new model answers with this run's marker `[D1]` → "model not selectable (step 3)"
- ℹ control: GPT-5.6-Terra answers with the marker → "Elitea\n\nThe usage budget for this work is used up.\n\nRefusals are reported to your administrators.\n\nView project usage\nDetails for support\n2 minutes ago"

![UJ-MODELCONFIG-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-4.png)

