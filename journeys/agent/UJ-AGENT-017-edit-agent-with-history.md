---
id: "UJ-AGENT-017"
title: "Keep improving an agent people already chat with: save, version and switch without errors, keep its model"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J17"
spec: "specs/agent/journeys/UJ-AGENT-017-edit-agent-with-history.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0148, 0095, 0096, 3260, 3261, 4230, 4231, 0729"
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-017 — Keep improving an agent people already chat with: save, version and switch without errors, keep its model

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Keep improving an agent people already chat with |
| Old app path | agent with history → Save / Save As Version / VERSION dropdown / Set as default / model selector |
| Old TMS / auto cases | ELITEA-0148, 0095, 0096, 3260, 3261, 4230, 4231, 0729 |
| NG app equivalent | version selector, `model-selector` |
| Spec | [`UJ-AGENT-017-edit-agent-with-history.js`](../../specs/agent/journeys/UJ-AGENT-017-edit-agent-with-history.js) · `./run.sh UJ-AGENT-017` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-017 evidence](../../evidence/agent/UJ-AGENT-017.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"My agent already has conversations. I change it, save a new version and switch between versions — no
'LLM override' error, I always see which version is selected and which is the default, and the model I picked (and
whether it's a project or shared model) is still there after reload."*
Old TMS: ELITEA-0148, 0095, 0096, 3260, 3261, 4230, 4231, 0729.
Old UI path: agent page with Test Agent history → Save / Save As Version / version dropdown → model selector.
New app entry: agent editor version selector (as UJ-AGENT-001); model selector (`model-selector`).

| Step | Action (UI) | Old app (observed 2026-12-11) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-hist` (`Ref: HIST-1`) with 3 test-chat messages | – | agent with history | [j17-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-0.png) |
| 1 | Open the model selector, pick a **Shared** model, Save, reload | Bedrock-GPT-6-Luna kept after reload (4231, [j17-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-1.png)); ⚠ no Project/Shared indicator in the model list — all dev models are shared from project 1 (4230, [j17-1a.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-1a.png)) | same model and indicator after reload | [j17-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-1.png) |
| 2 | Change the instructions to `Ref: HIST-2`, Save | saved with chat history present, no "LLM settings override" error ([j17-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-2.png)) | saved, no error toast | [j17-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-2.png) |
| 3 | Save As Version `v2` | `v2` created and selected, no error ([j17-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-3.png)) | version `v2` exists, selected | [j17-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-3.png) |
| 4 | Switch to base, then to v2 | no error; selected version check-marked; base answers `Ref: HIST-2`, v2 `ref: hist-v2-3` ([j17-4-base.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-4-base.png), [j17-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-4.png)) | selector shows the chosen version; reply in test chat has its `Ref` | [j17-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-4.png) |
| 5 | Set v2 as default | "Set as default?" confirm → "Default version" badge moves to v2 (no pin icon) ([j17-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-5.png)) | default marker on v2 | [j17-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-5.png) |
| 6 | Open Model settings for v2 | Model settings opens with Cancel / Apply; Reasoning level + Max Completion Tokens (Default/Custom), no Creativity slider; model kept ([j17-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j17-6.png)) | modal opens, closes, model kept | [j17-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-017-6.png) |

Control run: the same steps on a fresh agent with no history. An error only in step 2–4 here points at the history.

New app (2026-12-11, demo.elitea.ai project 18, runs `12111348`, `12111353`): every expected result observed. Save, Save As Version `v2`, switching base ↔ v2 and Set as default raise no error with chat history present; base answers `Ref: HIST2-…`, v2 `Ref: HISTV2-…`; the version list check-marks the selected version and shows the "Default" marker on v2 after "Set as default?"; GPT-6-Luna with the Shared (globe) icon survives reload; Model settings opens with Reasoning effort / Max tokens, Cancel / Apply. Fixtures (last run): agent `QA5-hist-12111353` (307: base 362, v2 363).
