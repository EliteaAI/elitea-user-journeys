---
id: "UJ-MODELCONFIG-005"
title: "When a model refuses, the message says why"
priority: "3"
area: "model_configuration"
feature: "model_configuration"
round_journey: "J5"
spec: "specs/model_configuration/journeys/UJ-MODELCONFIG-005-refusal-message.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "— (#4824)"
written: "2026-12-28 SamvelSimonyan"
report: "reports/model_configuration/2026-12-28-SamvelSimonyan.md"
---

# UJ-MODELCONFIG-005 — When a model refuses, the message says why

Priority **3** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | When a model refuses, the message says why — a refused chat names the real cause (provider quota vs project budget) |
| Old app path | chat error text |
| Old TMS / auto cases | — (#4824) |
| NG app equivalent | chat refusal card |
| Spec | [`UJ-MODELCONFIG-005-refusal-message.js`](../../specs/model_configuration/journeys/UJ-MODELCONFIG-005-refusal-message.js) · `./run.sh UJ-MODELCONFIG-005` from `specs/model_configuration/` |
| Evidence (latest run) | [UJ-MODELCONFIG-005 evidence](../../evidence/model_configuration/UJ-MODELCONFIG-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/model_configuration.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed: none | — | Usage page shows project budget Unlimited | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-005-0.png) |
| 1 | Chat with each own model (164, 19) → `hi` | not observed | either a reply, or a refusal that names the model/provider when the provider refused (#4824) — never "project budget" while the budget is Unlimited | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-005-1.png) |

Control run for J5: the same `hi` on a shared model answers, so a refusal is specific to the model/credential.
