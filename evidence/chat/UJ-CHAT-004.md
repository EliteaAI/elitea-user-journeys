# UJ-CHAT-004 — Stay in control of a running reply: latest run

**KNOWN** · run `12161633` · published 2026-12-16 13:15 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-CHAT-004](../../journeys/chat/UJ-CHAT-004-control-a-running-reply.md) · spec: [UJ-CHAT-004-control-a-running-reply.js](../../specs/chat/journeys/UJ-CHAT-004-control-a-running-reply.js) · report: [2026-12-16-1315-marara-h-rerun.md](../../reports/chat/2026-12-16-1315-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-004.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-004-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D8** reproduced

## Step 0 ✔ Setup: none (the chats are the journey, created in the UI)


![UJ-CHAT-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-0.png)

## Step 1 ✔ New chat, send a long request: Stop shows, the message box stays editable

- ✔ Stop generating is shown while the reply runs → "running=true"
- ✔ the message box stays editable during the run → ""

![UJ-CHAT-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-1.png)

## Step 2 ✔ While it runs, send Q1, Q2, Q3: a Queued list with Send now / Edit / Remove

- ℹ reply still running after queueing → true
- ✔ the Queued list holds Q1, Q2, Q3 in that order → ["QA5-Q1-12161633 also name one fish", "QA5-Q2-12161633 also name one bird", "QA5-Q3-12161633 also name one insect"]
- ✔ the list is captioned "Queued" → ""
- ✔ each row has Send now, Edit and Remove → ""
- ✔ the message box is empty again → ""
- ✔ nothing queued reached the transcript yet → ["Mariam Hakobyan Write a detailed 250-line poem about a river"]

![UJ-CHAT-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-2.png)
![UJ-CHAT-004-2-queue.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-2-queue.png)

## Step 3 ✔ Edit Q2 → change it to Q2E and send: list reads Q1, Q3, Q2E

- ✔ Edit puts Q2 back into the message box → "QA5-Q2-12161633 also name one bird"
- ✔ Q2 leaves the list → ["QA5-Q1-12161633 also name one fish", "QA5-Q3-12161633 also name one insect"]
- ✔ after the send the list reads Q1, Q3, Q2E → ["QA5-Q1-12161633 also name one fish", "QA5-Q3-12161633 also name one insect", "QA5-Q2E-12161633 also name one tree"]

![UJ-CHAT-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-3.png)

## Step 4 ✔ Remove Q3: list reads Q1, Q2E

- ✔ the list reads Q1, Q2E → ["QA5-Q1-12161633 also name one fish", "QA5-Q2E-12161633 also name one tree"]

![UJ-CHAT-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-4.png)

## Step 5 ✔ While it runs, open +: Attach Files is disabled

- ℹ first reply still running when + was opened → true
- ✔ Attach Files is disabled while the reply runs → "aria-disabled=true"

![UJ-CHAT-004-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-5.png)
![UJ-CHAT-004-5-plus.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-5-plus.png)

## Step 6 ✔ Let the reply finish: the queue is delivered in order, Q3 never appears

- ✔ the first reply ends with its marker → "rough the earth.  \nLet it be honored from source to sea.  \nAt dawn, it will open its silver eye.  \nAnd carry the world forward once again.\nRef: QA5-C4A-12161633"
- ✔ the Queued list is empty → []
- ✔ Q1 then Q2E reach the transcript, in that order → ["Mariam Hakobyan Write a detailed 250-line poem about a river, one short numbered line each, do not skip or shorten any line. Then end with a line that is exactly: Ref: QA5-C4A-12161633 1 minute ago", "Mariam Hakobyan QA5-Q1-12161633 also name one fish QA5-Q2E-12161633 also name one tree Sent while
- ✔ the removed Q3 and the edited-away Q2 text never appear → ""
- ℹ how the queue was delivered (user bubbles) → ["Mariam Hakobyan Write a detailed 250-line poem about a river, one short numbered", "Mariam Hakobyan QA5-Q1-12161633 also name one fish QA5-Q2E-12161633 also name on"]
- ✔ the delivered messages get an answer → "QA5-Q1-12161633: Trout\nQA5-Q2E-12161633: Willow"

![UJ-CHAT-004-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-6.png)
![UJ-CHAT-004-6-transcript.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-6-transcript.png)

## Step 7 ✔ New long request, queue S1 and S2, click Stop: the app asks before sending them

- ✔ the reply runs → ""
- ✔ Stop ends the reply (Stop generating gone) → ""
- ✔ the app asks before sending the waiting messages → "The turn ended before it read these messages. Send them as the next message? QA5-S1-12161633 name one peak QA5-S2-12161633 name one valley Dismiss Send"
- ✔ the offer lists S1 and S2 → "The turn ended before it read these messages. Send them as the next message? QA5-S1-12161633 name one peak QA5-S2-12161633 name one valley Dismiss Send"
- ✔ nothing was sent by itself → ["Mariam Hakobyan Write a detailed 250-line poem about mountains, one short numbered line each, do not skip or shorten any line. Then end with a line that is exactly: Ref: QA5-C4S-12161633 less than a minute ago"]
- ℹ partial reply kept after Stop (chars) → 153

![UJ-CHAT-004-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-7.png)
![UJ-CHAT-004-7-offer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-7-offer.png)

## Step 8 ✔ Send in the offer: S1 and S2 go as the next message and get an answer

- ✔ S1 then S2 are in the transcript after the stopped reply → ["Mariam Hakobyan Write a detailed 250-line poem about mountai", "Mariam Hakobyan QA5-S1-12161633 name one peak QA5-S2-1216163"]
- ✔ the offer is gone → ""
- ✔ they get an answer → "QA5-S1-12161633: Mount Everest\nQA5-S2-12161633: Yosemite Valley"

![UJ-CHAT-004-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-8.png)

## Step 9 ✘ New long request, press Esc twice: the reply stops

- ✔ the reply runs → ""
- ✔ still on the same chat (Esc Esc did not navigate) → "https://demo.elitea.ai/app/chat/232"
- ✘ Esc Esc ends the reply (Stop generating gone) `[D8]` → ""
- ✘ the reply stops growing `[D8]` → "ear learns the sound of absence.  \nThe heart learns its own smallness.  \nAt dawn, colors return without applause.  \nPink"

![UJ-CHAT-004-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-9.png)

## Step 10 ✔ New long request, queue N1, Send now: the reply stops and N1 is sent next

- ✔ the reply runs → ""
- ✔ N1 is sent as the next message → ["Mariam Hakobyan Write a detailed 250-line poem about the oce", "Mariam Hakobyan QA5-N1-12161633 answer only: N1 done less th"]
- ✔ the ocean reply was cut short (its marker only in the prompt, not in a reply before N1) → " channels.  \nSandpipers chase retreating lace.\nRun stopped\n\nExecution was cancelled.\n\nCANCELLED\n\nDetails for support\nless than a minute ago\nMariam Hakobyan\nQA5-"
- ✔ N1 gets an answer → "N1 done"
- ✔ the queue is empty → []

![UJ-CHAT-004-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-10.png)

## Step 11 ✔ Reload the first chat: its history is intact

- ✔ C4A, Q1, Q2E are there in order after reload → ["Mariam Hakobyan Write a detailed 250-line poem about a river", "Mariam Hakobyan QA5-Q1-12161633 also name one fish QA5-Q2E-1"]
- ✔ each typed message appears once (user messages) → ["Mariam Hakobyan Write a detailed 250-line poem about a river", "Mariam Hakobyan QA5-Q1-12161633 also name one fish QA5-Q2E-1"]
- ✔ Q3 and the original Q2 are absent → ""

![UJ-CHAT-004-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-11.png)

