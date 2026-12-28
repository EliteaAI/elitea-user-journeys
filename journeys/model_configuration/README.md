# model_configuration: user journeys

One file per journey (`UJ-MODEL_CONFIGURATION-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = every bug of elitea-ng/elitea-platform that names the journey, open first, with its status (open · closed · closed, but reproduced = the journey failed again after the close) ([all](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

<!-- notes -->
<!-- /notes -->

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-MODELCONFIG-001](UJ-MODELCONFIG-001-add-model-use.md) | Add our own model and use it | 1 | WORKS | KNOWN | 2026-12-28 14:08 UTC · SamvelSimonyan · round | [spec](../../specs/model_configuration/journeys/UJ-MODELCONFIG-001-add-model-use.js) | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-001.md) | [history](../../history/model_configuration/UJ-MODELCONFIG-001.md) | — |
| [UJ-MODELCONFIG-002](UJ-MODELCONFIG-002-incomplete-save.md) | A wrong form tells me what is wrong | 1 | WORKS | KNOWN | 2026-12-28 14:08 UTC · SamvelSimonyan · round | [spec](../../specs/model_configuration/journeys/UJ-MODELCONFIG-002-incomplete-save.js) | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-002.md) | [history](../../history/model_configuration/UJ-MODELCONFIG-002.md) | — |
| [UJ-MODELCONFIG-003](UJ-MODELCONFIG-003-tier-defaults.md) | Set the project's Default / High / Low model | 1 | WORKS | KNOWN | 2026-12-28 14:08 UTC · SamvelSimonyan · round | [spec](../../specs/model_configuration/journeys/UJ-MODELCONFIG-003-tier-defaults.js) | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-003.md) | [history](../../history/model_configuration/UJ-MODELCONFIG-003.md) | — |
| [UJ-MODELCONFIG-004](UJ-MODELCONFIG-004-test-connection.md) | Prove a model works before relying on it | 2 | WORKS | KNOWN | 2026-12-28 14:08 UTC · SamvelSimonyan · round | [spec](../../specs/model_configuration/journeys/UJ-MODELCONFIG-004-test-connection.js) | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-004.md) | [history](../../history/model_configuration/UJ-MODELCONFIG-004.md) | — |
| [UJ-MODELCONFIG-006](UJ-MODELCONFIG-006-page-picker.md) | See the page and pick a model | 2 | WORKS | KNOWN | 2026-12-28 14:08 UTC · SamvelSimonyan · round | [spec](../../specs/model_configuration/journeys/UJ-MODELCONFIG-006-page-picker.js) | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-006.md) | [history](../../history/model_configuration/UJ-MODELCONFIG-006.md) | — |
| [UJ-MODELCONFIG-005](UJ-MODELCONFIG-005-refusal-message.md) | When a model refuses, the message says why | 3 | NOT OBSERVED | KNOWN | 2026-12-28 14:08 UTC · SamvelSimonyan · round | [spec](../../specs/model_configuration/journeys/UJ-MODELCONFIG-005-refusal-message.js) | [evidence](../../evidence/model_configuration/UJ-MODELCONFIG-005.md) | [history](../../history/model_configuration/UJ-MODELCONFIG-005.md) | — |

## Why these journeys (round 2026-12-28, SamvelSimonyan)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai (8.1.0), the QA project; old app
https://dev.elitea.ai (2.0.8), the QA dev project. 2026-12-28.

Business value of model_configuration: *a project owner connects the models the project may use, picks the Default /
High-tier / Low-tier one, and every chat, agent and pipeline in the project can then call them.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Add our own model and use it** — add an LLM on the project credential, see it ready, pick it in chat, get an answer | Settings → AI Providers → + → LLM Model → Save; card "OK • Local"; chat model list | ELITEA-4161, 0729, 0733 | `/settings/model-configuration` → + → `create-configuration/llm_model`; chat "Select LLM Model" |
| J2 | **A wrong form tells me what is wrong** — save a model with required fields empty and see why it was not saved | Save → "Model name is required." etc. under each field, nothing saved | ELITEA-4165, 4054 | same form; Save |
| J3 | **Set the project's Default / High / Low model** — choose a model per tier, reload, the choice stays and chat starts on the Default | AI Providers → Default / High-tier / Low-tier dropdowns; own Low-tier model listed and selectable | parity ACT-061, API-159 | same 3 dropdowns |
| J4 | **Prove a model works before relying on it** — Test connection on a good and a broken model shows a clear result, and the page status agrees | form → Test connection → "Connected in N s" / reason | ELITEA-4161…4170 | form Test connection; page Check connections |
| J5 | **When a model refuses, the message says why** — a refused chat names the real cause (provider quota vs project budget) | chat error text | — (#4824) | chat refusal card |
| J6 | **See the page and pick a model** — the AI Providers page shows every model kind, the OpenAI template, and the model I pick in the Model selector stays picked | Settings → AI Providers: LLMs, Embedding, Vector Storage, Image Generation, ASR, TTS, AI Credentials; OpenAI Template on Settings → General; no Model selector | ELITEA-2392, 2393, 2394, 4230 | `/settings/model-configuration` tabs Configurations / OpenAI Template; Model selector above Model Capabilities (#4833) |

Selection rationale: J1 + J3 carry the value sentence (connect → choose → use) and hold the reported bugs #4826 (J1, J3)
and the dev reference behaviour. J2 is #4825 and the TMS's "visible error" cases. J4 is the critical TMS block
(4161–4170, 10 critical cases). J5 is #4824; it needs a provider that refuses for quota, which we cannot cause on purpose,
so it is planned as observe-if-it-happens (else NOT RUN). Left out: embedding / image / ASR / TTS defaults (no models of
those kinds in the QA project on NG), DIAL protocol matrix (ELITEA-4047…4056 — needs several DIAL model families), sharing a
model across projects (admin/Public project).
