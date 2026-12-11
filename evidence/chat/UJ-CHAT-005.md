# UJ-CHAT-005 — Ground an answer in my files: latest run

**KNOWN** · run `12111523` · published 2026-12-11 11:54 UTC · marara-h · round · demo.elitea.ai 19 · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-CHAT-005](../../journeys/chat/UJ-CHAT-005-ground-answer-in-files.md) · spec: [UJ-CHAT-005-ground-answer-in-files.js](../../specs/chat/journeys/UJ-CHAT-005-ground-answer-in-files.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-005.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-005-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **[D11 #3561](https://github.com/elitea-ng/elitea-platform/issues/3561)** reproduced · **[D12 #3560](https://github.com/elitea-ng/elitea-platform/issues/3560)** reproduced

NG bugs (elitea-ng/elitea-platform): [#3560](https://github.com/elitea-ng/elitea-platform/issues/3560) [BUG] Chat: a PDF attached before an image is never read; the model answers "I can't access the PDF text" · [#3561](https://github.com/elitea-ng/elitea-platform/issues/3561) [BUG] Chat: a refused attachment (wrong type or too large) shows no message

## Step 0 ✔ Setup: build the files in memory (PDF with this run's marker, small red PNG, .exe, 6 MB PNG)


![UJ-CHAT-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-0.png)

## Step 1 ✔ New chat, then + → Attach Files

- ✔ the + menu offers Attach Files with a file allowance → "Attach Files 10 left"
- ✔ Attach Files is enabled in a plain model chat → "false"

![UJ-CHAT-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-1.png)

## Step 2 ✔ Pick the PDF and the PNG: two chips in the composer

- ✔ two attachment chips are shown → "qa5-brief-12111523.pdf | qa5-red.png"
- ✔ the chips carry the PDF and the PNG names → "qa5-brief-12111523.pdf | qa5-red.png"

![UJ-CHAT-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-2.png)
![UJ-CHAT-005-2-chips.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-2-chips.png)

## Step 3 ✘ Refused files: an .exe and a 6 MB PNG are rejected with a reason

- ✔ the .exe is not attached → "qa5-brief-12111523.pdf | qa5-red.png"
- ✘ a message says the .exe is not a supported file type `[D11]` → "(no message)"
- ✔ the 6 MB image is not attached → "qa5-brief-12111523.pdf | qa5-red.png"
- ✘ a message says the image exceeds the size limit `[D11]` → "J5 · step 3: Refused files: an .exe and a 6 MB PNG are rejected with a reason"
- ✔ still exactly the two chips → "qa5-brief-12111523.pdf | qa5-red.png"

![UJ-CHAT-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-3.png)
![UJ-CHAT-005-3-big.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-3-big.png)
![UJ-CHAT-005-3-exe.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-3-exe.png)

## Step 4 ✔ Remove the PNG chip, then attach it again

- ✔ the PNG chip is gone, the PDF chip stays → "qa5-brief-12111523.pdf"
- ✔ the PNG chip is back next to the PDF → "qa5-brief-12111523.pdf | qa5-red.png"
- ✔ nothing was sent yet → "0"

![UJ-CHAT-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-4.png)
![UJ-CHAT-005-4-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-4-removed.png)

## Step 5 ✘ Send the question: the reply quotes the PDF marker and names the image colour

- ✔ my message shows the PDF attachment → "Mariam Hakobyan Quote the Ref line from the attached PDF exactly, and name the colour of the attached image in one word. qa5-brief-12111523.pdf qa5-red.png less than a minute ago"
- ✔ my message shows the image attachment → "img in message: 0"
- ✘ the reply quotes this run's marker from the PDF `[D12]` → "I can identify the image colour as red. The PDF’s text content was not provided, so I can’t quote its Ref line exactly."
- ✔ the reply names the image colour (red) → "I can identify the image colour as red. The PDF’s text content was not provided, so I can’t quote its Ref line exactly."
- ✔ the chat is saved: URL is /chat/<id> → "https://demo.elitea.ai/app/chat/84"

![UJ-CHAT-005-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-5.png)
![UJ-CHAT-005-5-question.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-5-question.png)
![UJ-CHAT-005-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-5-reply.png)

## Step 6 ✘ Follow-up without attachments: the answer still uses the PDF

- ✘ the follow-up reply names the city from the PDF `[D12]` → "Unknown"
- ✔ no attachment chips are left in the composer after sending → "0"

![UJ-CHAT-005-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-6.png)
![UJ-CHAT-005-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-6-reply.png)

## Step 7 ✘ Reload: the chat keeps both attachments and both replies

- ✔ URL still points at the same chat → "https://demo.elitea.ai/app/chat/84"
- ✔ my first message still shows the PDF → "Mariam Hakobyan Quote the Ref line from the attached PDF exactly, and name the colour of the attached image in one word. qa5-brief-12111523.pdf less than a minute ago"
- ✔ my first message still shows the image → "img: 1"
- ✘ both replies are shown (marker and city) `[D12]` → " The PDF’s text content was not provided, so I can’t quote its Ref line exactly. | don’t have readable content from the PDF, so I can’t quote its Ref line exactly. | s contents were not made available to me, so I can’t quote the Ref line exactly. | Unknown | I can’t determine it."

![UJ-CHAT-005-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-7.png)
![UJ-CHAT-005-7-question.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-7-question.png)

## Step 8 ✔ Artifacts: the chat-attachments bucket lists the files

- ✔ the chat-attachments bucket lists the PDF → "chat-attachments | 17f69be7-bab2-4b36-b161-ea46fe54f2df | 366b2e90-f905-4021-acc5-c6df4fd34d23 | 5924a6e1-fddb-4515-8d30-7303e42611d4 | 5e08ab08-90ca-4219-8323-7cc6b07e580a | qa5-brief-12111523.pdf"
- ✔ the chat-attachments bucket lists the PNG → "folder 5e08ab08…"
- ℹ bucket name: NG docs vs app → {"docs": "attachments", "app": "chat-attachments"}

![UJ-CHAT-005-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-8.png)
![UJ-CHAT-005-8-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-8-bucket.png)

