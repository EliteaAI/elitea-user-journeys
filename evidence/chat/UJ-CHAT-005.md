# UJ-CHAT-005 — Ground an answer in my files: latest run

**Corresponds to Old app** · run `12181840` · published 2026-12-18 14:45 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-CHAT-005](../../journeys/chat/UJ-CHAT-005-ground-answer-in-files.md) · spec: [UJ-CHAT-005-ground-answer-in-files.js](../../specs/chat/journeys/UJ-CHAT-005-ground-answer-in-files.js) · report: [2026-12-18-1445-marara-h-rerun.md](../../reports/chat/2026-12-18-1445-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-005.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-005-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D11** not reproduced · **D12** not reproduced

## Step 0 ✔ Setup: build the files in memory (PDF with this run's marker, small red PNG, .exe, 6 MB PNG)


![UJ-CHAT-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-0.png)

## Step 1 ✔ New chat, turn To completion off, then + → Attach Files

- ✔ To completion is off before the first message → "false"
- ✔ the + menu offers Attach Files with a file allowance → "Attach Files 10 left"
- ✔ Attach Files is enabled in a plain model chat → "false"

![UJ-CHAT-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-1.png)

## Step 2 ✔ Pick the PDF and the PNG: two chips in the composer

- ✔ two attachment chips are shown → "qa5-brief-12181840.pdf | qa5-red.png"
- ✔ the chips carry the PDF and the PNG names → "qa5-brief-12181840.pdf | qa5-red.png"

![UJ-CHAT-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-2.png)
![UJ-CHAT-005-2-chips.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-2-chips.png)

## Step 3 ✔ Refused files: an .exe and a 6 MB PNG are rejected with a reason

- ✔ the .exe is not attached → "qa5-brief-12181840.pdf | qa5-red.png"
- ✔ a message says the .exe is not a supported file type `[D11]` → "\"qa5-installer.exe\" is not a supported file type."
- ✔ the 6 MB image is not attached → "qa5-brief-12181840.pdf | qa5-red.png"
- ✔ a message says the image exceeds the size limit `[D11]` → "\"qa5-big.png\" exceeds the 5.0MB limit. | UJ-CHAT-005 · step 3: Refused files: an .exe and a 6 MB PNG are rejected with a reason"
- ✔ still exactly the two chips → "qa5-brief-12181840.pdf | qa5-red.png"

![UJ-CHAT-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-3.png)
![UJ-CHAT-005-3-big.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-3-big.png)
![UJ-CHAT-005-3-exe.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-3-exe.png)

## Step 4 ✔ Remove the PNG chip, then attach it again

- ✔ the PNG chip is gone, the PDF chip stays → "qa5-brief-12181840.pdf"
- ✔ the PNG chip is back next to the PDF → "qa5-brief-12181840.pdf | qa5-red.png"
- ✔ nothing was sent yet → "0"

![UJ-CHAT-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-4.png)
![UJ-CHAT-005-4-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-4-removed.png)

## Step 5 ✔ Send the question: the reply quotes the PDF marker and names the image colour

- ✔ my message shows the PDF attachment → "Mariam Hakobyan Quote the Ref line from the attached PDF exactly, and name the colour of the attached image in one word. qa5-brief-12181840.pdf ↓ qa5-red.png ↓ less than a minute ago"
- ✔ my message shows the image attachment → "img in message: 0"
- ✔ the reply quotes this run's marker from the PDF `[D12]` → "Ref: QA5-PDF-12181840\nred"
- ✔ the reply names the image colour (red) → "Ref: QA5-PDF-12181840\nred"
- ✔ the chat is saved: URL is /chat/<id> → "https://demo.elitea.ai/app/chat/313"

![UJ-CHAT-005-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-5.png)
![UJ-CHAT-005-5-question.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-5-question.png)
![UJ-CHAT-005-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-5-reply.png)

## Step 6 ✔ Follow-up without attachments: the answer still uses the PDF

- ✔ the follow-up reply names the city from the PDF `[D12]` → "Tromso"
- ✔ no attachment chips are left in the composer after sending → "0"

![UJ-CHAT-005-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-6.png)
![UJ-CHAT-005-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-6-reply.png)

## Step 7 ✔ Reload: the chat keeps both attachments and both replies

- ✔ URL still points at the same chat → "https://demo.elitea.ai/app/chat/313"
- ✔ my first message still shows the PDF → "Mariam Hakobyan Quote the Ref line from the attached PDF exactly, and name the colour of the attached image in one word. qa5-brief-12181840.pdf ↓ less than a minute ago"
- ✔ my first message still shows the image → "img: 1"
- ✔ both replies are shown (marker and city) `[D12]` → "Ref: QA5-PDF-12181840\nred | Tromso"

![UJ-CHAT-005-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-7.png)
![UJ-CHAT-005-7-question.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-7-question.png)

