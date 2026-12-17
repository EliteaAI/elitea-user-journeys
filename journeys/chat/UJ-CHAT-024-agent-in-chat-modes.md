---
id: "UJ-CHAT-024"
title: "Add an agent to a chat and get its reply, with Orchestrator and To completion on or off"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J15"
spec: "specs/chat/journeys/UJ-CHAT-024-agent-in-chat-modes.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2469, 2207, 3603, 5180, 2177, 2178"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-024 — Add an agent to a chat and get its reply, with Orchestrator and To completion on or off

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Add an agent to a chat and get its reply, with Orchestrator and To completion on or off: pick an agent with `#`, send a starter, get its answer with To completion off and on, switch back to the model with Orchestrator off and on, add a second agent and remove it |
| Old app path | `#` Search results → "Reply to <agent>…", starters, X Switch to model; `&` private agents; Participants › Remove agent |
| Old TMS / auto cases | ELITEA-2469, 2207, 3603, 5180, 2177, 2178 |
| NG app equivalent | `chat-hash-participant-popup`, agent panel + Switch to model, `chat-orchestrator-toggle`, `chat-run-to-completion-toggle` / `-open`, `participants-section-Agents` |
| Spec | [`UJ-CHAT-024-agent-in-chat-modes.js`](../../specs/chat/journeys/UJ-CHAT-024-agent-in-chat-modes.js) · `./run.sh UJ-CHAT-024` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-024 evidence](../../evidence/chat/UJ-CHAT-024.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I can add an agent to my chat, talk to it and get its answer — with the Orchestrator on or off and with To completion on or off — switch back to the model, add a second agent and remove it, and nothing I already got is lost."*
Not repeated here: other participant types, `/`, `~`, Create Agent from + (UJ-CHAT-002), the agent's version and LLM settings in chat (UJ-CHAT-006), starters on the agent page (UJ-AGENT-013), published versions in chat (UJ-AGENT-009 / 015). Old TMS: ELITEA-2469, 2207 (`#` pick), 3603 (`&`), 5180 (agent panel, placeholder, X), 2177 (starters), 2178 (remove), 2360 / 2361 (Catalog start conversation).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup (API): agents `QA5-J15-A-<run>` and `QA5-J15-B-<run>`, each with starters "What is your marker?", "Say hello in one line" and a `Ref: QA5-C15A/B-<run>` line in every reply | fixtures above | — | [j15-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-0.png) |
| 1 | New chat; look at the composer; open the ∞ To completion settings | placeholder "Type your message… # for assistants", model chip; no Orchestrator, no To completion (NG-only) | the Orchestrator chip and ∞ To completion are shown and on; the settings read "Continue until the goal is met", "Change limits", "Check the goal before finishing" | [j15-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-1.png) |
| 2 | Type `#` + the start of A's name, pick A | "SEARCH RESULTS · QA5-J15-A-OLD · Agent"; pick → typed text cleared, placeholder "Reply to QA5-J15-A-OLD…", panel name · base · ⚙ · X, starters shown ([j15-1-hash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-1-hash.png), [j15-2-picked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-2-picked.png)) | the list offers A; the agent panel with Switch to model (X); placeholder "Reply to <A>…" (**D43**: stays "Type your message..."); starters shown. Recorded: the Orchestrator chip hides while an agent is the target; To completion stays on | [j15-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-2.png) |
| 3 | Click the starter "What is your marker?", send | the starter fills the field (not sent); reply "My marker is QA5-C15A-OLD" in 5 s ([j15-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-3-reply.png)) | A answers with its marker, signed by A; Participants › Agents lists A | [j15-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-3.png) |
| 4 | Turn To completion off, ask "Repeat what I asked you before" | the agent repeats the question + marker ([j15-6-followup.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-6-followup.png)) | the chip is off; the reply names the earlier question; no "Continued automatically" turn | [j15-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-4.png) |
| 5 | Turn To completion on, send a small task | — (NG-only) | the chip is on; A answers with its marker; any automatic turn is marked and still from A | [j15-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-5.png) |
| 6 | X (Switch to model); Orchestrator off (Direct LLM); ask for "kiwi" | X → "Type your message… # for assistants"; the model answers (walk 2) | the model picker and the Orchestrator chip come back; the chip reads Direct LLM; the model answers "kiwi" without A's marker; A stays in Participants | [j15-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-6.png) |
| 7 | Orchestrator on; ask in plain words for agent A's marker | — (NG-only) | the reply carries A's marker | [j15-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-7.png) |
| 8 | Pick B with `#` in the same chat; send | `&QA5-J15` lists A and B; pick → no text inserted, "Reply to QA5-J15-B-OLD…" ([j15-7-amp.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-7-amp.png)) | NG first asks "Share history from — Now / The start" (dev doesn't); B answers with its marker; Participants lists A and B. Recorded: NG has no `&` trigger | [j15-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-8.png) |
| 9 | Participants: hover B → Remove agent → confirm | "Remove agent? Are you sure to remove the QA5-J15-B-OLD agent from chat? Cancel Remove"; B gone, replies kept, model back ([j15-12-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-12-confirm.png), [j15-13-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-13-removed.png)) | a confirm names B; B is gone; B's reply stays; the composer is back on the model picker | [j15-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-9.png) |
| 10 | Reload | — | A is still a participant, B stays removed, all replies with their markers are still there | [j15-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-10.png) |

Docs vs observed:
- Old docs (chat, participants): `#` adds an agent, `&` a private agent, starters appear after the pick, the trash icon removes the agent with a confirm. Observed as documented. One gap: 2178 expects the starters to go after removal; dev keeps them.
- NG: the Orchestrator chip shows only when the target is not an agent (`ChatBoxComposer.tsx:193`), resets to on for each chat, and an agent send ignores it (`useChatBoxSend.helpers.ts:180`). To completion is on by default (`features/unattended/model/runChoice.ts`). NG mention triggers are `#`, `@`, `/`, `~` only: no `&`.

Old-app fixtures: project 6: agents 351 (v488) `QA5-J15-A-OLD`, `QA5-J15-B-OLD` (v489); chats "Your marker?", 1177.
