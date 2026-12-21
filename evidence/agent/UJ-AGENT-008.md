# UJ-AGENT-008 — Improve with AI: let AI rewrite the instructions, keep what you want, see every runtime follow the saved text: latest run

**Corresponds to Old app** · run `12211614` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-AGENT-008](../../journeys/agent/UJ-AGENT-008-edit-with-ai-runtime.md) · spec: [UJ-AGENT-008-edit-with-ai-runtime.js](../../specs/agent/journeys/UJ-AGENT-008-edit-with-ai-runtime.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-008.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-008-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed fixtures (API)

- ℹ pipeline ← agent relation → "HTTP 201"

![UJ-AGENT-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-0.png)

## Step 1 ✔ Open the agent: Instructions shown

- ✔ Instructions show PINEAPPLE and the Ref line → "Always start your answer with the word PINEAPPLE.\nRef: AIE-1-12211614"
- ✔ the Edit with AI button is shown → "ai-edit-instructions-button"

![UJ-AGENT-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-1.png)

## Step 2 ✔ Edit with AI → ask for MANGO + new description → Generate draft

- ℹ Generate draft enabled before typing → false
- ✔ a review form with proposed changes appears → "Edit instructions with AI\nProposed changes\nName *\nName *\nDescription\nDescription\nAlways start your answer with the word MANGO.\nRef: AIE-1-12211614\nInstructions\nInstructions\nWelcome message\nWelcome message\nConversation starters (one per line)\nConversation starters (one per line)\nRefine
- ℹ proposed → {"instructions": "Always start your answer with the word MANGO.\nRef: AIE-1-12211614", "description": "QA5 agent for AI-assisted editing."}
- ✔ the proposed Instructions use MANGO and keep the Ref line → "Always start your answer with the word MANGO.\nRef: AIE-1-12211614"
- ✔ a new Description is proposed → "QA5 agent for AI-assisted editing."

![UJ-AGENT-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-2.png)

## Step 3 ✔ Keep only the Instructions: restore the Description in the form

- ✔ the Description field holds the old text again → "QA5 agent for Edit with AI"
- ✔ the Instructions still propose MANGO → "Always start your answer with the word MANGO.\nRef: AIE-1-12211614"

![UJ-AGENT-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-3.png)

## Step 4 ✔ Cancel path: Cancel the review → nothing changes

- ✔ the dialog closes → "hidden"
- ✔ Instructions still say PINEAPPLE → "Always start your answer with the word PINEAPPLE.\nRef: AIE-1-12211614"
- ℹ Save enabled after Cancel (nothing to save) → false

![UJ-AGENT-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-4.png)

## Step 5 ✔ Repeat → Apply → Save → reload

- ℹ Generate draft enabled before typing → false
- ✔ the second draft is generated → "review shown"
- ✔ Apply writes the proposed Instructions into the editor → "Always start your answer with the word MANGO.\nRef: AIE-1-12211614"
- ℹ saved instructions → {"proposed": "Always start your answer with the word MANGO.\nRef: AIE-1-12211614", "after": "Always start your answer with the word MANGO.\nRef: AIE-1-12211614"}
- ✔ after reload the Instructions say MANGO and keep the Ref line → "Always start your answer with the word MANGO.\nRef: AIE-1-12211614"
- ✔ the Description is unchanged → "QA5 agent for Edit with AI"

![UJ-AGENT-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-5.png)

## Step 6 ✔ Test chat: "Hello" → the reply starts with MANGO

- ✔ the test-chat reply starts with MANGO → "MANGO Hello! How can I help?"

![UJ-AGENT-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-6.png)

## Step 7 ✔ A normal chat with the agent: "Hello" → MANGO

- ℹ chat id → "160"
- ✔ the chat reply starts with MANGO → "MANGO Hello! How can I help?"

![UJ-AGENT-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-7.png)
![UJ-AGENT-008-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-7-reply.png)

## Step 8 ✔ Run the pipeline with "Hello" → MANGO

- ✔ the pipeline output starts with MANGO → "MANGO Hello! How can I help?"

![UJ-AGENT-008-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-8.png)
![UJ-AGENT-008-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-8-reply.png)

