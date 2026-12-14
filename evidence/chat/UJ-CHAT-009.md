# UJ-CHAT-009 — Answer the model's clarifying questions: latest run

**KNOWN** · run `12141819` · published 2026-12-14 14:34 UTC · marara-h · round · demo.elitea.ai 19 · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-009](../../journeys/chat/UJ-CHAT-009-answer-clarifying-questions.md) · spec: [UJ-CHAT-009-answer-clarifying-questions.js](../../specs/chat/journeys/UJ-CHAT-009-answer-clarifying-questions.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-009.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-009-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D23** reproduced · **D24** reproduced · **D25** reproduced

## Step 0 ✔ Setup: none (nothing seeded); markers carry the run stamp

- ℹ markers → {"MARK": "Ref: QA5-C9-12141819", "MARKW": "Ref: QA5-C9W-12141819", "MARKC": "Ref: QA5-C9C-12141819", "NOTE": "QA5-NOTE-12141819"}

![UJ-CHAT-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-0.png)

## Step 1 ✘ Settings › General › Default Modules › Ask User on under Chats

- ℹ Settings › General sections → ["GENERAL", "AI CONFIGURATIONS", "AGENT & PIPELINE BUILDER", "SEND TO CLOUD (CLOUD EXECUTOR)"]
- ✘ Settings › General has a Default Modules section with an Ask User row (Chats / Agents switches), as in the old app `[D23]` → "GENERAL\nP\nPrivate\nTeammates:\n1\nAI CONFIGURATIONS\nBasic\nOpenAI Template\nOpenAI-BaseURL:\nhttps://demo.elitea.ai/llm/v1\nServer URL:\nhttps://demo.elitea.ai/api/v2\nProject ID:\n19\nAGENT & PIPELINE BUILDER\nAgent & Pipeline Builder\nCreate and update agents and pipelines directly from chat.\

![UJ-CHAT-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-1.png)

## Step 2 ✘ Reload Settings › General

- ✘ after a reload the Ask User (Chats) default is still on `[D23]` → "GENERAL\nP\nPrivate\nTeammates:\n1\nAI CONFIGURATIONS\nBasic\nOpenAI Template\nOpenAI-BaseURL:\nhttps://demo.elitea.ai/llm/v1\nServer URL:\nhttps://demo.elitea.ai/api/v2\nProject ID:\n19\nAGENT & PIPELINE BUILDER\nA"

![UJ-CHAT-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-2.png)

## Step 3 ✘ New chat → + → Modules: Ask User state

- ✘ a new chat starts with Ask User on (inherited from the project default) `[D24]` → {"askUser": false}
- ✔ + → Modules → Ask User can be switched on for the chat → true

![UJ-CHAT-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-3.png)
![UJ-CHAT-009-3-modules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-3-modules.png)

## Step 4 ✔ Send the trip prompt

- ℹ chat → "119"
- ✔ the run pauses and a question card appears under the reply → {"cards": 1, "url": "https://demo.elitea.ai/app/chat/119"}

![UJ-CHAT-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-4.png)
![UJ-CHAT-009-4-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-4-card.png)

## Step 5 ✔ Question 1 (required, single choice)

- ✔ the card shows "Question 1 of 3" → "Question 1 of 3"
- ✔ the options are Oslo / Tromso / Bergen → "city\n\nWhich city would you like to visit?\n\nOslo\nTromso\nBergen"
- ✔ no Back on the first question → "back hidden"
- ✔ Next is disabled until the required question is answered → "next disabled"
- ℹ a free-text "Type another answer…" field on question 1 (shown when the model sends allow_other) → false
- ℹ old app: Skip button and a "1/3" stepper with arrows; NG: no Skip (parity difference) → {"skip": 0}

![UJ-CHAT-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-5.png)

## Step 6 ✔ Pick Tromso, pick it again, then pick Bergen

- ✔ Tromso picked → Next enabled → {"picks": "010", "nextEnabled": true}
- ✔ a second click on Tromso clears it → Next disabled again → {"picks": "000", "nextDisabled": true}
- ✔ Bergen picked: only one option at a time, Next enabled → "001"
- ℹ old app: a pick moves straight to the next question; a second click does not clear it (parity difference) → "001"

![UJ-CHAT-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-6.png)

## Step 7 ✔ Next → question 2 (multiple choice): Food and Hiking

- ✔ the card shows "Question 2 of 3" → "Question 2 of 3"
- ✔ Food and Hiking end up ticked (multi-select keeps both, untick/tick works) → "101"

![UJ-CHAT-009-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-7.png)

## Step 8 ✔ Back → question 1, then Next

- ✔ Back keeps Bergen on question 1 → "001"
- ✔ Next keeps Food and Hiking on question 2 → "101"

![UJ-CHAT-009-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-8.png)
![UJ-CHAT-009-8-back.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-8-back.png)

## Step 9 ✔ Next → question 3 (optional free text): type the note

- ✔ the card shows "Question 3 of 3" → "Question 3 of 3"
- ✔ question 3 is marked "(optional)" → "optional"
- ✔ Send answer is offered only on the last step (no Next) → "submit visible"
- ✔ with the optional note empty, Send answer is enabled → "submit enabled"

![UJ-CHAT-009-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-9.png)

## Step 10 ✘ Send answer

- ✔ the card is gone after Send answer → 0
- ✘ the answers summary (each question with its answer) shows under the reply without a reload `[D25]` → ""
- ✔ the reply uses the exact answers (city=Bergen, topics=Food,Hiking, note) → "ASK-12141819 city=Bergen topics=Food,Hiking note=QA5-NOTE-12141819\nRef: QA5-C9-12141819"
- ✔ the reply ends with this run's marker → "ASK-12141819 city=Bergen topics=Food,Hiking note=QA5-NOTE-12141819\nRef: QA5-C9-12141819"

![UJ-CHAT-009-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-10.png)
![UJ-CHAT-009-10-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-10-reply.png)

## Step 11 ✔ Reload

- ✔ the answers summary is there after the reload → "1. Which city would you like to visit?\nBergen\n2. What would you like to focus on?\nFood, Hiking\n3. Any additional notes or preferences?\nQA5-NOTE-12141819"
- ✔ the card does not come back → 0
- ✔ the reply and its marker are kept → "ASK-12141819 city=Bergen topics=Food,Hiking note=QA5-NOTE-12141819\nRef: QA5-C9-12141819"

![UJ-CHAT-009-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-11.png)

## Step 12 ✔ Follow-up: "Repeat my city in one word"

- ✔ the follow-up is answered with Bergen (the chat still works after the resume) → "Bergen\nRef: QA5-C9F-12141819"
- ✔ no new question card → 0

![UJ-CHAT-009-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-12.png)

## Step 13 ✔ New chat, same prompt, leave it while it waits, come back and answer

- ✔ while it waits, the chat row shows the "needs you" mark → {"kind": "needs_you", "title": "Needs your input"}
- ℹ group caption → "1 needs you"
- ✔ on return the card can still be answered → 1
- ✔ answering produces the reply with the marker (city=Oslo) → "ASKW-12141819 city=Oslo topics=Museums note=\nRef: QA5-C9W-12141819"

![UJ-CHAT-009-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-13.png)
![UJ-CHAT-009-13-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-13-row.png)

## Step 14 ✔ Control: Ask User off → new chat → same prompt

- ✔ + → Modules shows Ask User off → false
- ✔ no question card without Ask User → "city (required, single choice): Oslo / Tromso / Bergen  \ntopics (multiple choice): Food / Museums / Hiking  \nnote (optional, free text): Any additional preferences or constraints?"
- ✔ the model answers in plain text and the chat does not hang → "city (required, single choice): Oslo / Tromso / Bergen  \ntopics (multiple choice): Food / Museums / Hiking  \nnote (optional, free text): Any additional preferences or constraints?"

![UJ-CHAT-009-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-14.png)
![UJ-CHAT-009-14-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-14-reply.png)

## Step 15 ✔ Clean-up: the project default back to its first state

- ℹ nothing to restore → {"chats": ["119", "120"]}

![UJ-CHAT-009-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-15.png)

