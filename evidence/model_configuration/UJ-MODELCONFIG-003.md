# UJ-MODELCONFIG-003 — Set the project's Default / High / Low model: latest run

**KNOWN** · run `12281627` · published 2026-12-28 14:08 UTC · SamvelSimonyan · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-MODELCONFIG-003](../../journeys/model_configuration/UJ-MODELCONFIG-003-tier-defaults.md) · spec: [UJ-MODELCONFIG-003-tier-defaults.js](../../specs/model_configuration/journeys/UJ-MODELCONFIG-003-tier-defaults.js) · report: [2026-12-28-SamvelSimonyan.md](../../reports/model_configuration/2026-12-28-SamvelSimonyan.md) · [history](../../history/model_configuration/UJ-MODELCONFIG-003.md) · all files: Release [`evidence-model_configuration`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-model_configuration)

🎬 **Video of the whole run:** [UJ-MODELCONFIG-003-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed: none; the three dropdowns show

- ✔ Default, High-tier and Low-tier dropdowns are shown → "{\"def\":\"GPT-5.6-Terra\",\"high\":\"None\",\"low\":\"GPT-6-Luna\"}"

![UJ-MODELCONFIG-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-0.png)

## Step 1 ✘ Low-tier dropdown: shared low-tier models plus the project's own low-tier model

- ℹ Low-tier options → "Claude Haiku 5.5 | GPT-6-Luna"
- ✔ Low-tier lists the shared low-tier model GPT-6-Luna → "Claude Haiku 5.5 | GPT-6-Luna"
- ✘ Low-tier lists the project's own low-tier model gpt-6-astra-2026-09-03 (old app lists its own model) `[D1]` → "Claude Haiku 5.5 | GPT-6-Luna"

![UJ-MODELCONFIG-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-1.png)

## Step 2 ✘ High-tier dropdown: the same rule for high tier

- ℹ High-tier options → "GPT-5.6-Terra | GPT-6.1-Sol"
- ✘ High-tier lists the project's own high-tier model gpt-6-astra-2026-09-03 `[D1]` → "GPT-5.6-Terra | GPT-6.1-Sol"

![UJ-MODELCONFIG-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-2.png)

## Step 3 ✔ Pick Low-tier = GPT-6-Luna; reload: the choice stays

- ✔ Low-tier shows GPT-6-Luna after reload → "GPT-6-Luna"

![UJ-MODELCONFIG-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-3.png)

## Step 4 ✔ Pick Default = Claude Haiku 5.5; reload; a new chat starts on it

- ✔ Default shows Claude Haiku 5.5 after reload → "Claude Haiku 5.5"
- ✔ a new chat's model is Claude Haiku 5.5 → "Claude Haiku 5.5"

![UJ-MODELCONFIG-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-4.png)

## Step 5 ✔ Restore the project Default model (a tier, once set, has no "None" to go back to — same on dev)

- ℹ Low-tier after the journey (cannot be cleared in the UI, dev neither) → "GPT-6-Luna"
- ✔ Default is back to what it was → "{\"before\":{\"def\":\"GPT-5.6-Terra\",\"high\":\"None\",\"low\":\"GPT-6-Luna\"},\"now\":{\"def\":\"GPT-5.6-Terra\",\"low\":\"GPT-6-Luna\"}}"

![UJ-MODELCONFIG-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-5.png)

