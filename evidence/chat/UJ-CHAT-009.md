# UJ-CHAT-009 — Answer the model's clarifying questions: latest run

**FAIL** · run `12161649` · published 2026-12-16 13:15 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-009](../../journeys/chat/UJ-CHAT-009-answer-clarifying-questions.md) · spec: [UJ-CHAT-009-answer-clarifying-questions.js](../../specs/chat/journeys/UJ-CHAT-009-answer-clarifying-questions.js) · report: [2026-12-16-1315-marara-h-rerun.md](../../reports/chat/2026-12-16-1315-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-009.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-009-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D23** not reproduced · **D24** reproduced

## Step 0 ✔ Setup: none (nothing seeded); markers carry the run stamp

- ℹ markers → {"MARK": "Ref: QA5-C9-12161649", "MARKW": "Ref: QA5-C9W-12161649", "MARKC": "Ref: QA5-C9C-12161649", "NOTE": "QA5-NOTE-12161649"}

![UJ-CHAT-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-0.png)

## Step 1 ✔ Settings › General › Default Modules › Ask User on under Chats

- ℹ Settings › General sections → ["GENERAL", "AI CONFIGURATIONS", "DEFAULT MODULES", "SEND TO CLOUD (CLOUD EXECUTOR)", "SECURITY SIGNAL EXCERPTS"]
- ✔ Settings › General has a Default Modules section with an Ask User row (Chats / Agents switches), as in the old app `[D23]` → "GENERAL\nP\nPrivate\nTeammates:\n1\nAI CONFIGURATIONS\nBasic\nOpenAI Template\nOpenAI-BaseURL:\nhttps://demo.elitea.ai/llm/v1\nServer URL:\nhttps://demo.elitea.ai/api/v2\nProject ID:\n19\nDEFAULT MODULES\nModule\nChats\nAgents\nImage creation\nEnable AI-powered image generation capabilities. Each i

![UJ-CHAT-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-1.png)

## Step 2 ✔ Reload Settings › General

- ✔ after a reload the Ask User (Chats) default is still on `[D23]` → "GENERAL\nP\nPrivate\nTeammates:\n1\nAI CONFIGURATIONS\nBasic\nOpenAI Template\nOpenAI-BaseURL:\nhttps://demo.elitea.ai/llm/v1\nServer URL:\nhttps://demo.elitea.ai/api/v2\nProject ID:\n19\nDEFAULT MODULES\nModule\nCha"

![UJ-CHAT-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-2.png)

## Step 3 ✘ New chat → + → Modules: Ask User state

- ✘ a new chat starts with Ask User on (inherited from the project default) `[D24]` → {"askUser": false}
- ✔ + → Modules → Ask User can be switched on for the chat → true

![UJ-CHAT-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-3.png)
![UJ-CHAT-009-3-modules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-3-modules.png)

## Step 4 ✘ Send the trip prompt

- ℹ chat → "241"
- ✘ the run pauses and a question card appears under the reply → {"cards": 0, "url": "https://demo.elitea.ai/app/chat/241"}

![UJ-CHAT-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-4.png)

## Step 5 ✘ Question 1 (required, single choice)

- ✘ the card shows "Question 1 of 3" → ""
- ✘ spec ran to the end (no exception) → "locator.innerText: Timeout 30000ms exceeded."
- error: locator.innerText: Timeout 30000ms exceeded.

![UJ-CHAT-009-5-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-5-error.png)

