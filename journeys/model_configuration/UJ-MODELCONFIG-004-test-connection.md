---
id: "UJ-MODELCONFIG-004"
title: "Prove a model works before relying on it"
priority: "2"
area: "model_configuration"
feature: "model_configuration"
round_journey: "J4"
spec: "specs/model_configuration/journeys/UJ-MODELCONFIG-004-test-connection.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4161…4170"
written: "2026-12-28 SamvelSimonyan"
report: "reports/model_configuration/2026-12-28-SamvelSimonyan.md"
---

# UJ-MODELCONFIG-004 — Prove a model works before relying on it

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Prove a model works before relying on it — Test connection on a good and a broken model shows a clear result, and the page status agrees |
| Old app path | form → Test connection → "Connected in N s" / reason |
| Old TMS / auto cases | ELITEA-4161…4170 |
| NG app equivalent | form Test connection; page Check connections |
| Spec | [`UJ-MODELCONFIG-004-test-connection.js`](../../specs/model_configuration/journeys/UJ-MODELCONFIG-004-test-connection.js) · `./run.sh UJ-MODELCONFIG-004` from `specs/model_configuration/` |
| Evidence (latest run) | [UJ-MODELCONFIG-004 evidence](../../evidence/model_configuration/UJ-MODELCONFIG-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/model_configuration.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed: none | — | edit form of model 164 opens | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-0.png) |
| 1 | Edit model 164 → Test connection | success with duration | "Connected in N s" | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-1.png) |
| 2 | Change Model name to `qa5-no-such-model` (not saved) → Test connection | "model not found" (ELITEA-4162) | a failure that names the model / "not found" | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-2.png) |
| 3 | Discard; reopen model 164 | no persistence side effects (ELITEA-4167) | Model name still `gpt-6-astra-2026-09-03` | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-3.png) |
| 4 | AI Providers → Check connections | each card shows its result | each LLM card shows a result consistent with step 1 (not "unsupported") | [j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-004-4.png) |

Docs vs observed: none. NG probe: `check_stored_connection` answers 400 `unsupported_type` for `llm_model` while the
form's Test connection passes → step 4 checks what the page shows for that.
Control run for J4: step 1 on the same row before step 2 proves the credential works.
