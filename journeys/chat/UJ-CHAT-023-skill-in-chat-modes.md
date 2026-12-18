---
id: "UJ-CHAT-023"
title: "Add a skill to a chat and get its answer, with Orchestrator and To completion on or off"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J19"
spec: "specs/chat/journeys/UJ-CHAT-023-skill-in-chat-modes.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4629, 4630, 2607, 4155, 5272"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-023 — Add a skill to a chat and get its answer, with Orchestrator and To completion on or off

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Add a skill to a chat and get its answer, with Orchestrator and To completion on or off: pick a project skill with `~` or name it, in a model chat and in an agent chat that has the skill, across Orchestrator on/off and To completion on/off |
| Old app path | `~` MENTION SKILL list, skill named in plain words, agent intent, + → Skills |
| Old TMS / auto cases | ELITEA-4629, 4630, 2607, 4155, 5272 |
| NG app equivalent | `~` SKILL list, Orchestrator chip (`chat-orchestrator-toggle`), To completion chip (`chat-run-to-completion`) |
| Spec | [`UJ-CHAT-023-skill-in-chat-modes.js`](../../specs/chat/journeys/UJ-CHAT-023-skill-in-chat-modes.js) · `./run.sh UJ-CHAT-023` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-023 evidence](../../evidence/chat/UJ-CHAT-023.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I can bring one of my skills into a chat — by picking it with `~` or just by naming it — and the answer follows the skill, whether the Orchestrator is on or off, whether To completion is on or off, and in a chat with an agent that has the skill."*
Not repeated here: + → Skills and catalog skills as participants (UJ-CHAT-002 step 10, UJ-SKILL-004), invocation keys and argument hints (UJ-SKILL-012), skill builder in chat (UJ-SKILL-013), many skills in one agent (UJ-SKILL-016), skill reuse across agents (UJ-SKILL-002). No published journey covers Orchestrator or To completion. Old TMS: ELITEA-4629 (`~` without agent), 4630 (intent), 2607 (attached skill only), 4155 (description on `~`), 5272 (`~` list hint), 4628, 4240, 4200.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup (API): skill `qa5-tide-<run>` ("Tide haiku writer. Use when the user asks for a poem about the tide or the sea.", every reply ends `Ref: QA5-TIDE-<run>`); agent `QA5-J19-HOST-<run>` with the skill attached | fixtures above | — | [j19-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-0.png) |
| 1 | New chat; look at the composer; open the To completion settings | no Orchestrator, no To completion (NG-only) | Orchestrator on ("Orchestrator mode is active…"), To completion on; the settings read "Continue until the goal is met", "Change limits", "Check the goal before finishing" | [j19-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-1.png) |
| 2 | Type `~` + the start of the name, pick the skill | model chat before an agent joins: "No skills in this chat" ([j19-2-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j19-2-tilde.png)); agent chat: "MENTION SKILL" + name + description, pick → `~qa5-tide-… ` ([j19-2-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j19-2-chip.png)) | the list ("SKILL AVAILABLE TOOLS") shows the skill and its description; the pick inserts `~<skill>` | [j19-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-2.png) |
| 3 | Orchestrator on, To completion on: send "Write a short poem about the morning." | reply ends with the marker ([j19-3-tilde-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j19-3-tilde-reply.png)) | the reply ends with the marker | [j19-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-3.png) |
| 4 | Same chat, Orchestrator off (Direct LLM), `~skill` + request | — (NG-only) | the chip reads Direct LLM; the reply ends with the marker | [j19-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-4.png) |
| 5 | Orchestrator off, To completion off, `~skill` + request | — | the chip reads off; the reply ends with the marker | [j19-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-5.png) |
| 6 | Orchestrator on, To completion off: "Use the <skill> skill: write a poem about the rain." (no `~`) | named skill → step "Skill: qa5-tide…", marker ([j19-4-name-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j19-4-name-reply.png)) | the reply ends with the marker (**D45** → [#4067](https://github.com/elitea-ng/elitea-platform/issues/4067): "I couldn't find a skill named <skill>…") | [j19-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-6.png) |
| 7 | Orchestrator off: name the skill (no `~`) | as step 6 | the reply ends with the marker | [j19-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-7.png) |
| 8 | New chat | — | Orchestrator and To completion are both on again (choices are per chat) | [j19-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-8.png) |
| 9 | Chat with the agent; `~` + pick the skill; send | `~` lists it; reply with marker ([j19-3-tilde-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j19-3-tilde-reply.png)) | the `~` list offers the attached skill; the reply ends with the marker (**D44** = [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966): the skill is loaded but not applied). Recorded: no Orchestrator chip while an agent is the target | [j19-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-9.png) |
| 10 | Agent chat, To completion off, plain request "Write a short poem about the tide." | intent → "Skill: qa5-tide…", marker ([j19-5-intent-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j19-5-intent-reply.png)) | the agent uses its skill: marker (**D44**) | [j19-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-10.png) |
| 11 | Reload the agent chat | — | both agent replies keep the marker (**D44**) | [j19-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-11.png) |

Bugs of this journey:
- **D44** → [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (known; the agent's own attached skill is loaded as untrusted and its instructions are not applied; steps 9–11). Fixed on main by commit 6a0d8efe9 ([PR #4040](https://github.com/elitea-ng/elitea-platform/pull/4040)), not deployed in demo 7.13.0. Related: [#3967](https://github.com/elitea-ng/elitea-platform/issues/3967) (an unattached project skill is not found by intent, closed by the same commit).
- **D45** → [#4067](https://github.com/elitea-ng/elitea-platform/issues/4067) (P2 proposed; with the Orchestrator on, a skill named in the message is not found, step 6).

Control `ctrl-j19-skill-modes` (run `12172323`): A model chat, Orchestrator on, skill named → "couldn't find a skill named…" (send contract `agent.execute.orchestrator.v1`); A2 same, intent ("poem about the sea") → no marker; B a clean chat in Direct LLM (`agent.execute.adhoc.v1`), skill named → marker; E the agent editor lists the attached skill; C agent chat `~skill` (`agent.execute.application.v1`, `skills:[{source:"project",id}]`) → thinking shows "Listed skills … Loaded skill …" but no marker; D agent intent → no marker.

Docs vs observed:
- Old docs (skills in chat): `~` mentions a skill; an agent picks an attached skill by intent; the description shows in the list. Observed as documented. Dev also follows a skill named in plain words with no `~` (it was found by name and by intent in a model chat as well).
- NG: the Orchestrator chip is shown only when no agent is the target, and it resets to on per chat (`useOrchestratorModeState.ts`). To completion is on by default (`runChoice.ts`); the choice lives per chat in memory only. To completion on/off made no difference to how skills behaved in any step.

Old-app fixtures: project 6: skill 102 (v103) `qa5-tide-12171919`, agent 353 (v490) `QA5-Skillhost-12171919`; chat 1178 + the model chats of the walk.
