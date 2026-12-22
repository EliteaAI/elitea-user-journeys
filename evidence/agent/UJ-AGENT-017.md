# UJ-AGENT-017 — Keep improving an agent people already chat with: save, version and switch without errors, keep its model: latest run

**Corresponds to Old app** · run `12211736` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-017](../../journeys/agent/UJ-AGENT-017-edit-agent-with-history.md) · spec: [UJ-AGENT-017-edit-agent-with-history.js](../../specs/agent/journeys/UJ-AGENT-017-edit-agent-with-history.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-017.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-017-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D18** not reproduced

## Step 0 ✔ Seed: agent QA5-hist (Ref HIST1) + 3 test-chat messages

- ✔ the test chat holds the 3 seeded exchanges → "6 messages"

![UJ-AGENT-017-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-0.png)

## Step 1 ✔ Model selector → pick the Shared model GPT-6-Luna, Save, reload

- ✔ the option GPT-6-Luna carries the Shared (globe) icon → "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 1"
- ✔ the toolbar shows the picked model at once → "GPT-6-Luna"
- ✔ after reload the model is still GPT-6-Luna → "GPT-6-Luna"
- ✔ after reload the Shared indicator (globe icon) is still shown → "GPT-6-Luna"

![UJ-AGENT-017-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-1.png)
![UJ-AGENT-017-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-1-menu.png)

## Step 2 ✔ Change the instructions to Ref HIST2, Save — no override error

- ✔ Save raises no error / LLM-override toast → "none"
- ✔ the Save button is disabled again (nothing unsaved) → "disabled=true"
- ✔ the test chat (with history) answers with HIST2 → "Hi!\nRef: HIST2-12211736"

![UJ-AGENT-017-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-2.png)
![UJ-AGENT-017-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-2-reply.png)

## Step 3 ✔ Save As Version v2 (Ref HISTV2) — no override error

- ✔ Save As Version raises no error / LLM-override toast → "none"
- ✔ the version selector shows v2 → "v2 – 21.12.2026"
- ✔ v2 keeps the model GPT-6-Luna → "GPT-6-Luna"

![UJ-AGENT-017-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-3.png)

## Step 4 ✔ Switch to base, then to v2 — selected version marked, each answers with its own Ref

- ✔ switching to base raises no error → "none"
- ✔ the selector shows base → "base"
- ✔ base answers with HIST2 → "Hi again!\nRef: HIST2-12211736"
- ✔ switching to v2 raises no error → "none"
- ✔ the version list marks v2 as selected (check mark) → "v2 – 21.12.2026\nAliaksandr Valadzko · Dec 21, 2026, 5:37 PM"
- ✔ v2 answers with HISTV2 `[D18]` → "What would you like me to do once more?\nRef: HISTV2-12211736"

![UJ-AGENT-017-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-4.png)
![UJ-AGENT-017-4-base-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-4-base-reply.png)
![UJ-AGENT-017-4-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-4-menu.png)
![UJ-AGENT-017-4-v2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-4-v2-reply.png)

## Step 5 ✔ Set v2 as default — default marker on v2

- ✔ the version menu offers "Set as default" → "v2 – 21.12.2026\nAliaksandr Valadzko · Dec 21, 2026, 5:37 PM · base · Set as default · Delete version"
- ✔ the "Set as default?" dialog names v2 → "v2"
- ✔ Set as default raises no error → "none"
- ✔ after reload the Default marker is on v2 → "v2 – 21.12.2026\nAliaksandr Valadzko · Dec 21, 2026, 5:37 PM\nDEFAULT"
- ✔ only one version carries the Default marker → "1 marked"

![UJ-AGENT-017-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-5.png)
![UJ-AGENT-017-5-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-5-menu.png)

## Step 6 ✔ Open Model settings for v2 — modal opens, Apply closes it, model kept

- ✔ the Model settings modal opens with Cancel and Apply → "Model settings\n\nReasoning effort\n\nAlways on\n\nThis model always thinks and cannot be switched off.\n\nMax tokens\n\nMax: 128000\nAuto\nCustom\n​\nVision\nReasoning\nCancel\nApply"
- ℹ settings shown → "Model settings Reasoning effort Always on This model always thinks and cannot be switched off. Max tokens Max: 128000 Auto Custom ​ Vision Reasoning Cancel Apply"
- ✔ Apply closes the modal → "hidden"
- ✔ Apply / Save raise no error → "none"
- ✔ after reload v2 still runs on GPT-6-Luna → "v2 · GPT-6-Luna"

![UJ-AGENT-017-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-6.png)
![UJ-AGENT-017-6-modal.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-6-modal.png)

