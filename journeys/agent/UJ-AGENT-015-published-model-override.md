---
id: "UJ-AGENT-015"
title: "Run a published agent on my own model without changing it for anyone else"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J15"
spec: "specs/agent/journeys/UJ-AGENT-015-published-model-override.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0224–0232"
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-015 — Run a published agent on my own model without changing it for anyone else

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Own model on a published agent, owner's agent unchanged |
| Old app path | Catalog → agent → Start Chat → agent settings → model dropdown / gear |
| Old TMS / auto cases | ELITEA-0224–0232 |
| NG app equivalent | chat `chat-agent-editor-llm-settings-button`, `publicLlmOverride` |
| Spec | [`UJ-AGENT-015-published-model-override.js`](../../specs/agent/journeys/UJ-AGENT-015-published-model-override.js) · `./run.sh UJ-AGENT-015` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-015 evidence](../../evidence/agent/UJ-AGENT-015.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"I open a published agent from Agents Studio and pick the model I want. Its answers come from my model, whether
I type or click a starter, in my private and my team project. The owner's agent keeps its own model."*
Old TMS: ELITEA-0226, 0227, 0224, 0225, 0228, 0229, 0231, 0230, 0232.
Old UI path: Agents Studio → published agent → chat → gear icon → Model settings → model dropdown → send.
New app entry: `publicLlmOverride` (`agentEditorViewState.ts:52`) → chat `chat-agent-editor-llm-settings-button`.

| Step | Action (UI) | Old app (observed 2026-12-11) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-ovr` on model A = Claude Haiku 5.5 (instructions: "start each reply with `OVR-1` and state your model name"), one starter, published | agent 82 published as `qa5-ovr-pub` (98) after 4 critical findings were fixed: description < 50 chars, no tags, instructions < 100 chars, vague description ([j15-0b.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-0b.png), [j15-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-0.png)) | published agent in the catalog | [j15-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-0.png) |
| 1 | Open the published agent from the catalog → chat → gear | catalog → QA5-ovr → **Start Chat** → agent settings → gear "Model Settings" opens "Model settings": Reasoning level slider, Max Completion Tokens Default/Custom, Reset to defaults — no Creativity slider (TMS 0226 differs) ([j15-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-1.png)) | model settings open from the chat | [j15-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-1.png) |
| 2 | Open the model dropdown, pick model B = GPT-6-Luna | dropdown lists 10 models; picking Bedrock-GPT-6-Luna updates the label at once ([j15-2a.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-2a.png), [j15-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-2.png)) | toolbar shows GPT-6-Luna | [j15-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-2.png) |
| 3 | Type a question, send | reply "OVR-1. … The capital of France is Paris.", run step Bedrock-GPT-6-Luna, no override error ([j15-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-3.png)) | reply contains `OVR-1`, no error banner | [j15-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-3.png) |
| 4 | New chat → click the starter (model B still picked) | clicking the starter "Which model are you?" only fills the composer; Enter sends it → "OVR-1 …" on Bedrock-GPT-6-Luna, no error ([j15-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-4.png)) | reply contains `OVR-1`, no error | [j15-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-4.png) |
| 5 | Repeat steps 2–3 in the team project (demo 25 / old 406) | team project 406 "Bugs & Features": "OVR-1 …" on Bedrock-GPT-6-Luna, no error ([j15-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-5.png)) | reply contains `OVR-1` | [j15-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-5.png) |
| 6 | Owner opens `QA5-ovr` configuration | versions 91 (base) and 98 (published) still `claude-haiku-5-5` ([j15-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j15-6.png)) | model field shows Claude Haiku 5.5 | [j15-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-6.png) |

Control run: chat with the same agent without picking a model. A reply there and an error in step 3 isolate the
override path.
