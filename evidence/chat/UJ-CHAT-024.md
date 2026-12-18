# UJ-CHAT-024 — Add an agent to a chat and get its reply, with Orchestrator and To completion on or off: latest run

**KNOWN** · run `12172329` · published 2026-12-17 19:51 UTC · marara-h · round · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-024](../../journeys/chat/UJ-CHAT-024-agent-in-chat-modes.md) · spec: [UJ-CHAT-024-agent-in-chat-modes.js](../../specs/chat/journeys/UJ-CHAT-024-agent-in-chat-modes.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-024.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-024-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D43** reproduced

## Step 0 ✔ Setup (API): agents A and B, each with 2 starters and a marker in every reply


![UJ-CHAT-024-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-0.png)

## Step 1 ✔ New chat: the composer shows the Orchestrator chip and ∞ To completion, both on by default

- ✔ Orchestrator chip is shown next to the model picker → "Orchestrator mode is active: routes tasks across project agents, pipelines, skills, and toolkits. Click to switch to raw LLM chat."
- ✔ Orchestrator is on by default → "true"
- ✔ To completion chip is shown and on by default → "true"
- ✔ To completion settings: Continue until the goal is met, Change limits, Check the goal before finishing → "Run to completion Continue until the goal is met up to 20 continuations, the spend cap of one run × 10, 12 h Change limits Check the goal before finishing A small model writes the goal and its checks from your request. Before the run ends, it checks them against the answer. Also answer for me (off 

![UJ-CHAT-024-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-1.png)
![UJ-CHAT-024-1-rtc-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-1-rtc-settings.png)

## Step 2 ✘ Type # and the start of agent A's name, pick it from the list

- ✔ # opens the agents list and it offers agent A → "AGENTS AND PIPELINES QA5-J15-A-12172256 Agent QA5-J15-A-12172302 Agent QA5-J15-A-12172307 Agent QA5-J15-A-12172312 Agent QA5-J15-A-12172329 Agent"
- ✔ the agent panel under the field names agent A, with Switch to model (X) → {"chip": true}
- ✘ the empty field says "Reply to <agent A>…" `[D43]` → "Type your message..."
- ✔ the agent's 2 starters are offered → ["What is your marker?", "Say hello in one line"]
- ℹ Orchestrator chip once an agent answers → {"shown": false}
- ℹ To completion chip once an agent answers → {"shown": true, "pressed": true}

![UJ-CHAT-024-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-2.png)
![UJ-CHAT-024-2-hash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-2-hash.png)

## Step 3 ✔ Click the starter "What is your marker?", send it: agent A answers with its marker (Orchestrator and To completion on)

- ℹ starter click: what the field holds → "What is your marker?"
- ✔ agent A answers with its marker → "My marker is QA5-C15A-12172329.\nRef: QA5-C15A-12172329"
- ✔ the reply is signed by agent A → "QA5-J15-A-12172329 My marker is QA5-C15A-12172329. Ref: QA5-C15A-12172329 less than a minute ago"
- ✔ Participants › Agents lists agent A → "Participants M Agents · 1 QA5-J15-A-12172329 Done 0% Context 645 / 269 280 tokens Context Budget 645 / 269 280 tokens 0% Provider-reported input and output for the latest model call, including cached "

![UJ-CHAT-024-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-3.png)
![UJ-CHAT-024-3-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-3-panel.png)
![UJ-CHAT-024-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-3-reply.png)

## Step 4 ✔ Turn To completion off, ask a follow-up: agent A answers from the earlier turn, no automatic continuation

- ✔ To completion is off after a click → "false"
- ✔ the follow-up reply names the earlier question and has the marker → "What is your marker?\nRef: QA5-C15A-12172329"
- ✔ no "Continued automatically" turn with To completion off → {"before": 0, "after": 0}

![UJ-CHAT-024-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-4.png)
![UJ-CHAT-024-4-followup.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-4-followup.png)

## Step 5 ✔ Turn To completion back on, send a task: agent A answers; any automatic turns are marked and still agent A

- ✔ To completion is on again → "true"
- ✔ agent A answers the task with its marker → "Red, blue, green\nRef: QA5-C15A-12172329"
- ℹ automatic continuations after this send (0 is fine: the goal was met) → 1
- ✔ the last answer is still from agent A, not the model → "QA5-J15-A-12172329 Red Blue Green Ref: QA5-C15A-12172329 Done · 2 of 2 checks · model-reviewed Using 3 memories less than a minute ago"

![UJ-CHAT-024-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-5.png)
![UJ-CHAT-024-5-rtc-on.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-5-rtc-on.png)

## Step 6 ✔ X (Switch to model): the model picker and the Orchestrator chip come back; Direct LLM: the model answers, the agent stays a participant

- ✔ the model picker is back under the field → "GPT-5.6-Terra"
- ✔ the Orchestrator chip is back → {"shown": true}
- ✔ Orchestrator off: the chip reads Direct LLM → "Orchestrator mode is off (raw plain-LLM chat). Click to enable Orchestrator mode."
- ✔ the model answers "kiwi" without agent A's marker → "kiwi"
- ✔ agent A is still in Participants → "row"

![UJ-CHAT-024-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-6.png)
![UJ-CHAT-024-6-direct.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-6-direct.png)

## Step 7 ✔ Orchestrator on, ask by name for agent A in plain words: the reply carries agent A's marker

- ✔ Orchestrator is on → "Orchestrator mode is active: routes tasks across project agents, pipelines, skills, and toolkits. Click to switch to raw LLM chat."
- ✔ the orchestrated reply carries agent A's marker → "Ref: QA5-C15A-12172329"
- ℹ the relayed marker keeps the "Ref: " prefix → {"kept": true}

![UJ-CHAT-024-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-7.png)
![UJ-CHAT-024-7-orchestrator.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-7-orchestrator.png)

## Step 8 ✔ Pick agent B with #, then send: B answers with its marker; Participants lists A and B

- ℹ NG asked "Share history from" (Now / The start) when B joined a chat with messages; chose The start → {"shown": true}
- ✔ the agent panel now names agent B → "chip"
- ✔ agent B answers with its marker → "Hello\nRef: QA5-C15B-12172329"
- ✔ Participants › Agents lists A and B → "rows"
- ℹ & opens a private-agents list (dev ELITEA-3603; NG has no & trigger) → {"popup": false}

![UJ-CHAT-024-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-8.png)
![UJ-CHAT-024-8-agent-b.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-8-agent-b.png)

## Step 9 ✔ Remove agent B (confirm): it leaves Participants, its replies stay, the next message goes to the model

- ✔ a confirm names agent B and asks to remove it → "Remove agent? Are you sure to remove QA5-J15-B-12172329 agent from conversation? Cancel Remove"
- ✔ agent B is gone from Participants → "row"
- ✔ agent B's earlier reply stays in the chat → "Ref: QA5-C15B-12172329"
- ✔ the composer is back on the model picker → "GPT-5.6-Terra"

![UJ-CHAT-024-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-9.png)
![UJ-CHAT-024-9-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-9-confirm.png)
![UJ-CHAT-024-9-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-9-removed.png)

## Step 10 ✔ Reload: agent A is still a participant and all replies with their markers are still there

- ✔ agent A is still in Participants after reload → "row"
- ✔ agent B stays removed after reload → "row"
- ✔ agent A's and B's replies are still in the chat → {"a": 5, "b": 1}

![UJ-CHAT-024-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-10.png)
![UJ-CHAT-024-10-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-024-10-reload.png)

