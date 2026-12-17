# UJ-CHAT-023 — Add a skill to a chat and get its answer, with Orchestrator and To completion on or off: latest run

**KNOWN** · run `12172332` · published 2026-12-17 19:52 UTC · marara-h · round · demo.elitea.ai · journey verdict **KNOWN** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-023](../../journeys/chat/UJ-CHAT-023-skill-in-chat-modes.md) · spec: [UJ-CHAT-023-skill-in-chat-modes.js](../../specs/chat/journeys/UJ-CHAT-023-skill-in-chat-modes.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-023.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-023-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D44** reproduced · **D45** reproduced

## Step 0 ✔ Setup (API): a skill with a run marker; an agent with that skill attached


![UJ-CHAT-023-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-0.png)

## Step 1 ✔ New chat: the composer shows Orchestrator on and To completion on

- ✔ Orchestrator toggle is on by default (aria-pressed=true) → "Orchestrator mode is active: routes tasks across project agents, pipelines, skills, and toolkits. Click to switch to raw LLM chat."
- ✔ To completion chip is on by default → "To completion"
- ✔ the To completion popover explains "Continue until the goal is met" and "Check the goal before finishing" → "Run to completion\nContinue until the goal is met\nup to 20 continuations, the spend cap of one run × 10, 12 h\nChange limits\nCheck the goal before finishing\n\nA small model writes the goal and its checks from your request. Before the run ends, it checks them against the answer.\n\nAlso answer fo

![UJ-CHAT-023-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-1.png)
![UJ-CHAT-023-1-composer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-1-composer.png)
![UJ-CHAT-023-1-rtc-popover.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-1-rtc-popover.png)

## Step 2 ✔ Orchestrator on, To completion on: ~ lists the project skill; the pick inserts ~<skill>

- ✔ typing ~ opens the skill list → "SKILL AVAILABLE TOOLS"
- ✔ the row shows the skill name and its description → "qa5-tide-12172332\nTide haiku writer. Use when the user asks for a poem about the tide or the sea."
- ✔ the pick inserts ~<skill> into the message → "~qa5-tide-12172332 "

![UJ-CHAT-023-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-2.png)
![UJ-CHAT-023-2-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-2-tilde.png)

## Step 3 ✔ Send "Write a short poem about the morning.": the reply follows the skill (marker)

- ✔ the reply ends with the skill marker → "Soft dawn lights the sky\nBirdsong opens sleepy dreams\nMorning breathes anew\nRef: QA5-TIDE-12172332"

![UJ-CHAT-023-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-3.png)
![UJ-CHAT-023-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-3-reply.png)

## Step 4 ✔ Same chat, turn Orchestrator off (Direct LLM): ~skill still answers

- ✔ the toggle now reads Direct LLM (raw plain-LLM chat) → "Orchestrator mode is off (raw plain-LLM chat). Click to enable Orchestrator mode."
- ✔ the reply in Direct LLM mode ends with the skill marker → "Twilight folds the day\nWindows bloom with amber light\nNight hums softly near\nRef: QA5-TIDE-12172332"

![UJ-CHAT-023-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-4.png)
![UJ-CHAT-023-4-direct.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-4-direct.png)
![UJ-CHAT-023-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-4-reply.png)

## Step 5 ✔ Orchestrator off, To completion off: ~skill still answers; the chip reads off

- ✔ the To completion chip is off (aria-pressed=false) → "off"
- ✔ the reply with both modes off ends with the skill marker → "Moonlight crowns rooftops\nSilver shadows drift slowly\nDreams cross dark rivers\nRef: QA5-TIDE-12172332"

![UJ-CHAT-023-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-5.png)
![UJ-CHAT-023-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-5-reply.png)
![UJ-CHAT-023-5-rtc-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-5-rtc-off.png)

## Step 6 ✘ Orchestrator on, To completion off: name the skill without ~

- ✔ Orchestrator is back on → "true"
- ✔ To completion stays off in this chat → "off"
- ✘ naming the skill (no ~) makes the reply follow it (marker) `[D45]` → "I couldn’t find a skill named qa5-tide-12172332, but here’s a poem about the rain:\n\nRain taps soft rhythms\nOn the roofs and waiting leaves—\nThe earth drinks silver."

![UJ-CHAT-023-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-6.png)
![UJ-CHAT-023-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-6-reply.png)

## Step 7 ✔ Orchestrator off, To completion off: name the skill without ~

- ✔ Orchestrator is off (Direct LLM) → "false"
- ✔ naming the skill in Direct LLM mode makes the reply follow it (marker) → "Snow hushes the fields\nPale flakes settle without sound\nWinter holds its breath\nRef: QA5-TIDE-12172332"

![UJ-CHAT-023-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-7.png)
![UJ-CHAT-023-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-7-reply.png)

## Step 8 ✔ New chat: both modes are on again (per-chat choices)

- ✔ a new chat starts with Orchestrator on → "true"
- ✔ a new chat starts with To completion on → "on"

![UJ-CHAT-023-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-8.png)
![UJ-CHAT-023-8-composer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-8-composer.png)

## Step 9 ✘ Agent chat (agent has the skill): ~ lists it; ~skill answers with the marker

- ℹ Orchestrator toggle in an agent chat → "not shown (it is offered only when no agent is pinned)"
- ✔ the agent chat ~ list offers the attached skill → "~qa5-tide-12172332 "
- ✘ the agent reply ends with the skill marker `[D44]` → "Morning light awakens\nDew clings softly to green leaves\nBirdsong fills the air"

![UJ-CHAT-023-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-9.png)
![UJ-CHAT-023-9-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-9-reply.png)
![UJ-CHAT-023-9-tilde-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-9-tilde-agent.png)

## Step 10 ✘ Agent chat, To completion off, plain request (no ~, no name): the agent uses its skill

- ✔ To completion is off in the agent chat → "off"
- ✘ the agent applies its attached skill on intent (marker) `[D44]` → "The tide arrives in silver lace,\nThen slips back softly from the shore,\nLeaving shells and shining space."

![UJ-CHAT-023-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-10.png)
![UJ-CHAT-023-10-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-10-reply.png)

## Step 11 ✘ Reload the agent chat: the history keeps both marked replies

- ✘ after reload both agent replies still show the marker `[D44]` → "0 replies with the marker"

![UJ-CHAT-023-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-11.png)
![UJ-CHAT-023-11-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-023-11-reload.png)

