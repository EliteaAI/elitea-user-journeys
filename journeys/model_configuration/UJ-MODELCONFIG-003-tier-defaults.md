---
id: "UJ-MODELCONFIG-003"
title: "Set the project's Default / High / Low model"
priority: "1"
area: "model_configuration"
feature: "model_configuration"
round_journey: "J3"
spec: "specs/model_configuration/journeys/UJ-MODELCONFIG-003-tier-defaults.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "parity ACT-061, API-159"
written: "2026-12-28 SamvelSimonyan"
report: "reports/model_configuration/2026-12-28-SamvelSimonyan.md"
---

# UJ-MODELCONFIG-003 — Set the project's Default / High / Low model

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Set the project's Default / High / Low model — choose a model per tier, reload, the choice stays and chat starts on the Default |
| Old app path | AI Providers → Default / High-tier / Low-tier dropdowns; own Low-tier model listed and selectable |
| Old TMS / auto cases | parity ACT-061, API-159 |
| NG app equivalent | same 3 dropdowns |
| Spec | [`UJ-MODELCONFIG-003-tier-defaults.js`](../../specs/model_configuration/journeys/UJ-MODELCONFIG-003-tier-defaults.js) · `./run.sh UJ-MODELCONFIG-003` from `specs/model_configuration/` |
| Evidence (latest run) | [UJ-MODELCONFIG-003 evidence](../../evidence/model_configuration/UJ-MODELCONFIG-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/model_configuration.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed: none (uses J1's model, Low tier + High tier checked) | — | the three dropdowns show | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-0.png) |
| 1 | Open Low-tier dropdown | shared low-tier models + own low-tier model ([j3-1-lowtier-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/old-j3-1-lowtier-list.png)) | shared low-tier models + the project's own low-tier model (#4826) | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-1.png) |
| 2 | Open High-tier dropdown | shared high-tier + own high-tier models | same rule for high tier | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-2.png) |
| 3 | Pick Low-tier = GPT-6-Luna (shared); reload | choice stays | Low-tier shows GPT-6-Luna after reload | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-3.png) |
| 4 | Pick Default = Claude Haiku 5.5; reload; open a new chat | Default stays; chat starts on it | Default shows Claude Haiku 5.5; new chat's model shows Claude Haiku 5.5 | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-4.png) |
| 5 | Restore Default = GPT-5.6-Terra, Low-tier = None | — | values restored | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-003-5.png) |

Docs vs observed: none.
Control run for J3: steps 3–4 use shared models only, so a failure there is the tier save itself, independent of #4826.
