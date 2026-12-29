---
id: "UJ-MODELCONFIG-001"
title: "Add our own model and use it"
priority: "1"
area: "model_configuration"
feature: "model_configuration"
round_journey: "J1"
spec: "specs/model_configuration/journeys/UJ-MODELCONFIG-001-add-model-use.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4161, 0729, 0733"
written: "2026-12-28 SamvelSimonyan"
report: "reports/model_configuration/2026-12-28-SamvelSimonyan.md"
---

# UJ-MODELCONFIG-001 — Add our own model and use it

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Add our own model and use it — add an LLM on the project credential, see it ready, pick it in chat, get an answer |
| Old app path | Settings → AI Providers → + → LLM Model → Save; card "OK • Local"; chat model list |
| Old TMS / auto cases | ELITEA-4161, 0729, 0733 |
| NG app equivalent | `/settings/model-configuration` → + → `create-configuration/llm_model`; chat "Select LLM Model" |
| Spec | [`UJ-MODELCONFIG-001-add-model-use.js`](../../specs/model_configuration/journeys/UJ-MODELCONFIG-001-add-model-use.js) · `./run.sh UJ-MODELCONFIG-001` from `specs/model_configuration/` |
| Evidence (latest run) | [UJ-MODELCONFIG-001 evidence](../../evidence/model_configuration/UJ-MODELCONFIG-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/model_configuration.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed: none (credential `Dial` already in the QA project); note the shared models list | — | the `Dial` credential is listed under AI Credentials | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-0.png) |
| 1 | AI Providers → + → LLM model: Display name `qa5-mc-<stamp>`, Model name `gpt-6-astra-2026-09-03`, credential `Dial`, Context 128000, Max output 16000 → Test connection | Test connection on a valid model shows success | "Connected in N s" | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-1.png) |
| 2 | Save | the new card is listed with **OK • Local** ([j1-1-cards.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/old-j1-1-cards.png)) | the new card is listed and is **not** "Not usable" | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-2.png) |
| 3 | Chat → Orchestrator off → open "Select LLM Model" | own model listed next to the shared ones ([j1-3-chat-models.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/old-j1-3-chat-models.png)) | the new model is in the list (#4826) | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-3.png) |
| 4 | Pick it and send `Reply with exactly: Ref: MC-4101` | — (not sent on dev: the old model is the round's reference only) | the reply contains `Ref: MC-4101` | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-001-4.png) |

Docs vs observed: none on dev. ⚠ new docs (configure-ai-provider step 4) promise the model "appears in the pickers".
Control run for J1: the same chat with a shared model (GPT-5.6-Terra) answering `Ref: MC-4101` proves chat itself works;
Test connection passing on the same model proves the model and credential are good, so a missing / "Not usable" model
is the product's catalogue (#4826), not the provider.
