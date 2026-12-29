---
id: "UJ-MODELCONFIG-002"
title: "A wrong form tells me what is wrong"
priority: "1"
area: "model_configuration"
feature: "model_configuration"
round_journey: "J2"
spec: "specs/model_configuration/journeys/UJ-MODELCONFIG-002-incomplete-save.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4165, 4054"
written: "2026-12-28 SamvelSimonyan"
report: "reports/model_configuration/2026-12-28-SamvelSimonyan.md"
---

# UJ-MODELCONFIG-002 — A wrong form tells me what is wrong

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | A wrong form tells me what is wrong — save a model with required fields empty and see why it was not saved |
| Old app path | Save → "Model name is required." etc. under each field, nothing saved |
| Old TMS / auto cases | ELITEA-4165, 4054 |
| NG app equivalent | same form; Save |
| Spec | [`UJ-MODELCONFIG-002-incomplete-save.js`](../../specs/model_configuration/journeys/UJ-MODELCONFIG-002-incomplete-save.js) · `./run.sh UJ-MODELCONFIG-002` from `specs/model_configuration/` |
| Evidence (latest run) | [UJ-MODELCONFIG-002 evidence](../../evidence/model_configuration/UJ-MODELCONFIG-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/model_configuration.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed: none | — | the create form opens | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-0.png) |
| 1 | + → LLM model; type only Display name `qa5-mc-inc-<stamp>` | Save enabled | Save enabled (or disabled with a reason) | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-1.png) |
| 2 | Save | errors under Model name, Context window, Max output tokens, AI Credentials; stays on the form ([j2-2-save-incomplete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/old-j2-2-save-incomplete.png)) | a message says which required field is missing; the form stays open (#4825) | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-2.png) |
| 3 | Open AI Providers | nothing new was saved | no new `qa5-mc-inc-*` card, or if one was saved, it says why it is not usable | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-model_configuration/UJ-MODELCONFIG-002-3.png) |

Docs vs observed: none. Probe 2026-12-28 on NG: Save with only Name filled returned 201, the page went back to AI Providers
with a "Not usable • Local" card `qa5-mc-ng-incomplete` (id 165) and no message at all (`notes/orient-ng-save-incomplete.png`).
Control run for J2: the same form with every required field filled saves and lists a card (J1 step 2), so the missing
message is about validation, not saving in general.
