---
id: "UJ-CHAT-006"
title: "Choose who answers and how"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J6"
spec: "specs/chat/journeys/UJ-CHAT-006-choose-who-answers.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0387, ELITEA-0386; `chat.modelSelector`, `chat.versionSwitch` e2e"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-006 — Choose who answers and how

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Choose who answers and how: build an agent with two versions (Create, Save As Version), pick the model and its Reasoning in a chat and keep them after a reload, add the unpublished agent, switch its version and change its LLM settings with no false error |
| Old app path | Agents → Create → Save As Version; chat model chip + gear; + → Agents; version selector; agent settings (inline editor) |
| Old TMS / auto cases | ELITEA-0387, ELITEA-0386; `chat.modelSelector`, `chat.versionSwitch` e2e |
| NG app equivalent | `shell-create-agents`, Save As Version; `model-selector-name` + model settings menu; `version selector menu`; `chat-agent-editor-llm-settings-button` |
| Spec | [`UJ-CHAT-006-choose-who-answers.js`](../../specs/chat/journeys/UJ-CHAT-006-choose-who-answers.js) · `./run.sh UJ-CHAT-006` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-006 evidence](../../evidence/chat/UJ-CHAT-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I create my agent and save a second version of it. In a chat I pick the model and change its settings, and the choice stays after a reload. I add my unpublished agent, switch its version and change its LLM settings with no false error. Each reply shows which choice answered."*
Old TMS: ELITEA-0387, 0386 (0366 Canvas save on a non-default version → UJ-CHAT-010). Not repeated here: reload keeps the version and the published-agent control (UJ-AGENT-009, UJ-AGENT-015).
Why the agent is made before the chat: from a chat (+ → Agents → Create Agent) only a one-version agent can be created, so the user builds it in Agents first: create, edit, **Save As Version**.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: read the model catalogue (reference only, nothing seeded). Before each send (steps 4, 8, 10, 11) check the composer's **∞ To completion** chip: if Run to completion is on, turn it off | 10 models, default Bedrock-GPT-6-Luna | A = project default, B = Claude Haiku 5.5 | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-0.png) |
| 1 | Agents → Create: name `QA5-chat-versioned-<run>`, description, instructions ending `Seal: VER-BASE-6001` → **Save** | `/agents/create`: Name*, Description*, Tags, INSTRUCTIONS…; Save opens the editor on **VERSION: base** with Save / Save As Version / Discard (agent 338, [j6-0a-create.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-0a-create.png), [j6-0b-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-0b-created.png)) | editor opens on version `base`, instructions carry the base seal | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-1.png) |
| 2 | Change the instructions to the v2 text (lowercase, `seal: VER-V2-6002`) → **Save As Version** → name `v2` → Save | saved instructions open in preview: switch to `</>` to edit; dialog "Create version · Name · Cancel / Save"; editor on **VERSION: v2** with the v2 text, URL `/agents/all/338/474`; both versions draft ([j6-0c-saveas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-0c-saveas.png), [j6-0d-v2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-0d-v2.png)) | editor shows `v2` with the v2 text; the version list has base and v2; both draft | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-2.png), `j6-2-dialog.png` |
| 3 | New chat → turn **∞ To completion** off (on by default) → open the model chip | chip shows **Auto**, menu: Auto + 10 models, each with reasoning/vision icons ([j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-1.png)) | To completion is off (tooltip "Run to completion is off. The run stops at a limit and waits for you."); menu lists the catalogue models (chip = default is CHAT-001's check) | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-3.png) |
| 4 | Pick model B, send a question only that model answers one way | chip "Anthropic Claude Haiku 5.5"; reply "I'm Claude, an AI model made by Anthropic", reply chip "Anthropic Claude Haiku 5.5 · 2.3s" ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-2.png)) | chip shows B; the reply comes from B (names Anthropic) | [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-4.png) |
| 5 | Open the gear next to the chip | "Model settings": REASONING (Low/Medium/High for Haiku — levels follow the model: GPT-6-Luna shows Off…Max), MAX COMPLETION TOKENS Default/Custom, STEPS LIMIT 25, CAPABILITIES Image analysis/Reasoning; **Apply disabled until a change** ([j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-3.png)) | "Model settings" with a Reasoning control (NG: Reasoning effort, Max tokens Auto/Custom, Steps limit, Vision/Reasoning) | [j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-5.png) |
| 6 | Reasoning → High, Apply | Apply enabled after the change; dialog closes, no alert ([j6-4-high.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-4-high.png), [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-4.png)) | dialog closes, no error | [j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-6.png) |
| 7 | Reload, reopen the gear; check **∞ To completion** and turn it off again if the reload turned it on | same chat, chip still Haiku, slider on **High** ([j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-5.png)) | chip still B; Reasoning still High; To completion off before the next send | [j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-7.png) |
| 8 | + → Agents → add the agent, send "Say your seal" | selector `base`; reply "My seal is VER-BASE-6001. / Seal: VER-BASE-6001" ([j6-6-added.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-6-added.png), [j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-6.png)) | agent in Participants, selector `base`, reply has `VER-BASE-6001` | [j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-8.png) |
| 9 | Version selector → `v2` (0387) | menu base / v2; selector v2; no alert, same URL, no navigation, history stays ([j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-7.png)) | v2 selected, no error toast, page not reloaded, history stays visible | [j6-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-9.png) |
| 10 | Send "Say your seal" | "my seal is ver-v2-6002. / seal: VER-V2-6002" ([j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-8.png)) | reply has `VER-V2-6002`, not the base seal | [j6-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-10.png) |
| 11 | No reload: the agent's LLM settings → change a setting → save, check To completion is still off, then send (0386) | **agent settings** opens an inline editor for v2 (model chip + gear, instructions, tools…); model → Haiku, **Save** → toast "The agent has been updated", no override error; version 471 now on Haiku, still draft; reply on "Anthropic Claude Haiku 5.5" with `VER-V2-6002` ([j6-9-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-9-open.png), [j6-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-9.png), [j6-9-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-9-reply.png)) | the agent's LLM settings open (NG: Temperature + Max tokens, no model picker), Apply saves with no "LLM settings override is only allowed for published agents" error; next reply still has the v2 seal | [j6-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-11.png), `j6-11-open.png` |
| 12 | Switch back to `base`, change its LLM setting, save | switch closes the editor, no alert; reopened on base: Reasoning Off…Max → High → Apply → Save → "The agent has been updated" ([j6-10-base.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-10-base.png), [j6-10-gear.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-10-gear.png), [j6-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-10.png)) | no false error on the switch or the save | [j6-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-12.png) |
| 13 | Reload, open the agent's LLM settings | selector `base`, editor on base, Reasoning **High** ([j6-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j6-11.png)) | selector `base`, the changed setting kept | [j6-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-13.png) |

Docs vs observed:
- The old docs/TMS mention temperature ("Creativity"); neither app's **chat** gear shows it for these models (UJ-AGENT-015 step 1 found the same), so the chat steps use Reasoning. NG's **agent participant** dialog shows only Temperature + Max tokens (no Reasoning, no model picker), so steps 11–12 change temperature there.
- Old app: the Reasoning scale follows the model's `supported_efforts` (Haiku: Low/Medium/High; GPT-6-Luna: Off…Max). NG: always Low/Medium/High (`ReasoningSlider.tsx:16-18`).
- Old app: the agent's settings in chat are the **agent version itself** (Save writes the version, "The agent has been updated"). NG: a per-chat participant override (`entity_settings.llm_settings`, `ChatBoxLlmSettingsDialog.tsx`), guarded for unpublished agents by `handler.go:1766-1775`; NG shows no confirmation toast.
- NG has **∞ To completion** in the composer, on by default; the old app has no such control. With it on, a turn can carry on by itself ("Continued automatically"), so the seal and model checks could read an extra turn. The journey turns it off before every send. The choice is per chat and kept only in memory (`runChoice.ts`), so it is checked again after the step 7 reload.
- NG asks "Share history from — Now / The start" when an agent joins a chat that has messages; the old app doesn't ask.

Control for J6:
- `specs/ctrl-j6-reasoning-save.js`: Reasoning High → Apply, watch the writes, then reload. This isolates D14 (the Apply write is refused).
- `specs/ctrl-j6-agent-llm.js`, `ctrl-j6-v2-history.js`, `ctrl-j6-v2-temp.js`: these separate the agent-settings and version-switch failures (D15, D16) from the chat's history. Each one runs with and without a model turn before the agent joins.
