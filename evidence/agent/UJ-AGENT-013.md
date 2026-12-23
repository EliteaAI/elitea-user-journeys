# UJ-AGENT-013 — Welcome first-time users: a welcome message and chat starters lead them into a working conversation: latest run

**KNOWN** · run `12211654` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-AGENT-013](../../journeys/agent/UJ-AGENT-013-welcome-starters.md) · spec: [UJ-AGENT-013-welcome-starters.js](../../specs/agent/journeys/UJ-AGENT-013-welcome-starters.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-013.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-013-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed fixtures (API): QA5-greeter (no starters) and QA5-greeter-legacy (non-string starter)

- ℹ new API on a non-string starter (old app accepted it, bug 0092) → {"status": 400, "body": "{\"error\":\"conversation_starters[1] must be a string\"}"}
- ✔ both fixtures were created (API) → "{\"g\":\"153\",\"l\":\"154\"}"

![UJ-AGENT-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-0.png)

## Step 1 ✔ Write the welcome message and add starters until the limit

- ✔ four starter rows exist → "rows: 4"
- ✔ "+ Starter" is disabled at the limit → "disabled=true"
- ℹ visible counter text (old: "4/5 starters added.") → "none"
- ℹ parity: old app shows a "4/5 starters added." counter; new app shows it → false
- ✔ a tooltip explains the limit on the disabled add control → "You have reached the limit of chat starters"

![UJ-AGENT-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-1.png)
![UJ-AGENT-013-1-starters.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-1-starters.png)

## Step 2 ✔ Save → reload: welcome and all starters are kept

- ✔ the welcome message is kept → "Hi from qa5 greeter 12211654"
- ✔ all four starters are kept, in order → "[\"Say hello 12211654\",\"Tell me a fact 12211654\",\"Give me a tip 12211654\",\"Summarise yourself 12211654\"]"

![UJ-AGENT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-2.png)

## Step 3 ✔ Chat with the agent in a new chat: welcome text and starters are visible

- ✔ the welcome message is shown `[D1]` → "Hi from qa5 greeter 12211654"
- ✔ the starters are shown `[D1]` → "seen 4/4"

![UJ-AGENT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-3.png)

## Step 4 ✔ Click a starter: it is sent and the reply carries the marker

- ✔ a starter tile can be clicked `[D1]` → "tile found"
- ℹ composer after the starter click (old app: the starter fills the input, the user sends it) → "Say hello 12211654"
- ✔ the starter text was sent as the user message → "Aliaksandr Valadzko\nSay hello 12211654\nless than a minute ago"
- ✔ the reply contains the marker (no LLM override error) → "Hello 12211654! Ref: GREET-12211654"

![UJ-AGENT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-4.png)
![UJ-AGENT-013-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-4-reply.png)

## Step 5 ✘ Add the agent as a participant in an existing chat: starters are offered

- ℹ Share history dialog shown on adding a participant to a chat with messages
- ℹ starters visible after adding the participant → []
- ✘ starters of the agent are offered in the participant chat `[D1]` → "seen 0/4"

![UJ-AGENT-013-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-5.png)
![UJ-AGENT-013-5-after-add.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-5-after-add.png)

## Step 6 ✔ Open QA5-greeter-legacy: the editor opens, no error page (non-string starters are rejected by the new API)

- ℹ starter rows shown → ["plain starter", "second starter"]
- ✔ the editor opens (Save button present) → "editor visible"
- ✔ no error boundary / error page → "no error text"
- ✔ the plain starter is shown → "[\"plain starter\",\"second starter\"]"
- ✔ no uncaught page errors → "none"

![UJ-AGENT-013-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-6.png)

