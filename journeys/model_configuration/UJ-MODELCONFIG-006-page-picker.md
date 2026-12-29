---
id: "UJ-MODELCONFIG-006"
title: "See the page and pick a model"
priority: "2"
area: "model_configuration"
feature: "model_configuration"
round_journey: "J6"
spec: "specs/model_configuration/journeys/UJ-MODELCONFIG-006-page-picker.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2392, 2393, 2394, 4230"
written: "2026-12-28 SamvelSimonyan"
report: "reports/model_configuration/2026-12-28-SamvelSimonyan.md"
---

# UJ-MODELCONFIG-006 — See the page and pick a model

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | See the page and pick a model — the AI Providers page shows every model kind, the OpenAI template, and the model I pick in the Model selector stays picked |
| Old app path | Settings → AI Providers: LLMs, Embedding, Vector Storage, Image Generation, ASR, TTS, AI Credentials; OpenAI Template on Settings → General; no Model selector |
| Old TMS / auto cases | ELITEA-2392, 2393, 2394, 4230 |
| NG app equivalent | `/settings/model-configuration` tabs Configurations / OpenAI Template; Model selector above Model Capabilities (#4833) |
| Spec | [`UJ-MODELCONFIG-006-page-picker.js`](../../specs/model_configuration/journeys/UJ-MODELCONFIG-006-page-picker.js) · `./run.sh UJ-MODELCONFIG-006` from `specs/model_configuration/` |
| Evidence (latest run) | [UJ-MODELCONFIG-006 evidence](../../evidence/model_configuration/UJ-MODELCONFIG-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/model_configuration.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Open AI Providers | LLMs, Embedding, Vector Storage, Image Generation, ASR, TTS, AI Credentials sections, each listing shared models | LLMs section + Default selector; other sections are listed in `info` | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-0.png) |
| 1 | OpenAI Template tab | OpenAI-BaseURL, Server URL, OpenAI-Project, Project ID (Settings → General) | base URL, server URL, project id and a code sample | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-1.png) |
| 2 | Pick GPT-6.1-Sol in "Model" above Model Capabilities; reload | no such selector; tier dropdowns save on change | a save request is sent (or a Save button), and the pick stays after reload (#4833) | [j6-2a.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-2a.png), [j6-2b.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-2b.png) |
| 3 | Restore Default | — | Default as before | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-006-3.png) |

Docs vs observed: none. NG code: the selector is local state (`useModelConfigurationLayer.ts` `selectedModel`/`onSelectModel`), and empty sections are not rendered (`ConfigurationSection.tsx:165`).
Control run for J6: step 2's own control is the Default dropdown on the same page, which does send `POST /configurations/models/<pid>` (J3 step 4 PASS).
