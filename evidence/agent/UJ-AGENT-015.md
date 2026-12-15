# UJ-AGENT-015 — Run a published agent on my own model without changing it for anyone else: latest run

**KNOWN** · run `12111953` · published 2026-12-11 18:11 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **?** · old app **WORKS** · priority 1

Journey: [UJ-AGENT-015](../../journeys/agent/UJ-AGENT-015-published-model-override.md) · spec: [UJ-AGENT-015-published-model-override.js](../../specs/agent/journeys/UJ-AGENT-015-published-model-override.js) · report: [2026-12-09-AksanaBakovets.md](../../reports/agent/2026-12-09-AksanaBakovets.md) · [history](../../history/agent/UJ-AGENT-015.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

Known defects: **D16** reproduced · **D19** reproduced · **D20** reproduced

## Step 0 ✔ Seed agent QA5-ovr on model A (API), then publish it through the UI wizard

- ✔ the agent has a published version (API read after the UI publish) → "base:draft,qa5-ovr-12111953:published"

![UJ-AGENT-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-0.png)

## Step 1 ✘ Catalog → the published agent → Try in chat → agent panel → model settings

- ℹ model-related controls in the chat → ["shell-conversation-more|More for Which AI model and which company made you? Answer ", "shell-conversation-more|More for Which AI model and which company made you? Answer ", "model-selector-name|", "|model settings menu", "chat-voice-settings-button|Voice settings", "chat-run-to-completion-open|Run
- ✔ the chat names the published agent → "QA5-ovr-12111953"
- ✘ the model chip shows the owner model A `[D20]` → "GPT-5.6-Terra"

![UJ-AGENT-015-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-1.png)
![UJ-AGENT-015-1-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-1-chat.png)

## Step 2 ✔ Open the model dropdown, pick model B (GPT-6-Luna)

- ✔ the model chip shows GPT-6-Luna at once → "GPT-6-Luna"

![UJ-AGENT-015-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-2.png)
![UJ-AGENT-015-2-picked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-2-picked.png)

## Step 3 ✘ Type a question and send; the reply carries OVR-1 and there is no error

- ✔ the reply contains OVR-1 → "OVR-1 I am Claude, a model made by Anthropic. The capital of France is Paris."
- ✔ no override error on screen → "error-like elements: 0"
- ✘ the reply comes from the picked model (GPT-6-Luna says OpenAI/ChatGPT, not Claude/Anthropic; ctrl-j15-model-identity) `[D19]` → "OVR-1 I am Claude, a model made by Anthropic. The capital of France is Paris."

![UJ-AGENT-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-3.png)
![UJ-AGENT-015-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-3-reply.png)

## Step 4 ✘ New chat from the catalog → click the starter (model B picked again) → reply carries OVR-1

- ✘ the starter is offered in the new chat `[D16]` → "Which model are you? 12111953"
- ✔ the reply contains OVR-1 → "OVR-1 I am Claude, a model made by Anthropic."
- ✔ no override error on screen → "error-like elements: 0"
- ℹ step 4 reply names the model? (the starter answer is evasive, so D19 is judged at steps 3 and 5 only) → "OVR-1 I am Claude, a model made by Anthropic."

![UJ-AGENT-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-4.png)
![UJ-AGENT-015-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-4-reply.png)
![UJ-AGENT-015-4-starter.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-4-starter.png)

## Step 5 ✘ Repeat steps 2–3 in the team project

- ℹ project switched in storage → {"from": "23", "to": "18"}
- ✔ the reply in the team project contains OVR-1 → "OVR-1 I am Claude, an AI model made by Anthropic. The capital of Spain is Madrid."
- ✘ the team-project reply comes from the picked model, not Claude `[D19]` → "OVR-1 I am Claude, an AI model made by Anthropic. The capital of Spain is Madrid."

![UJ-AGENT-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-5.png)
![UJ-AGENT-015-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-5-reply.png)

## Step 6 ✔ Owner opens the QA5-ovr configuration: the model is still Claude Haiku 5.5

- ✔ the owner agent still uses model A → "Claude Haiku 5.5"

![UJ-AGENT-015-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-015-6.png)

