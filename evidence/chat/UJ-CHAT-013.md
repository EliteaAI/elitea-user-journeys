# UJ-CHAT-013 — Copy a message in the format I need: latest run

**KNOWN** · run `12151308` · published 2026-12-15 13:16 UTC · factory · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-013](../../journeys/chat/UJ-CHAT-013-copy-formats.md) · spec: [UJ-CHAT-013-copy-formats.js](../../specs/chat/journeys/UJ-CHAT-013-copy-formats.js) · report: [2026-12-15-factory.md](../../reports/chat/2026-12-15-factory.md) · [history](../../history/chat/UJ-CHAT-013.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-013-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Setup: none (the chat is the journey)


![UJ-CHAT-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-0.png)

## Step 1 ✔ New chat; ask for a heading, two bullets and a Ref line

- ✔ the reply ends with its marker → "Sea\nTide\nFoam\n\nRef: QA5-C13A-12151308"

![UJ-CHAT-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-1.png)

## Step 2 ✘ My message offers Copy markdown and Copy text

- ✘ my message has a Copy markdown button `[D1]` → "copy buttons: md/any 1, text 0"
- ✘ my message has a Copy text button `[D1]` → "copy text buttons: 0"

![UJ-CHAT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-2.png)
![UJ-CHAT-013-2-actions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-2-actions.png)

## Step 3 ✘ Copy my message: a toast and my text on the clipboard

- ✔ the clipboard holds my message text → "Reply with a markdown heading \"## Sea\", then a bullet list with exactly two items, then a final line that is exactly: Ref: QA5-C13A-12151308"
- ✘ a "copied" toast is shown `[D2]` → "false"

![UJ-CHAT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-3.png)
![UJ-CHAT-013-3-toast.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-3-toast.png)

## Step 4 ✘ Reply: Copy markdown puts the markdown on the clipboard

- ✔ the clipboard holds the reply as markdown (heading, bullets, marker) → "## Sea\n\n- Tide\n- Foam\n\nRef: QA5-C13A-12151308"
- ✘ a "copied" toast is shown `[D2]` → "false"

![UJ-CHAT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-4.png)
![UJ-CHAT-013-4-copied.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-4-copied.png)

## Step 5 ✘ Reply: Copy text puts plain text on the clipboard

- ✘ the reply has a Copy text button `[D1]` → "copy text buttons: 0"
- ✘ the clipboard holds plain text: marker, no heading or bullet markup `[D1]` → ""

![UJ-CHAT-013-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-5.png)
![UJ-CHAT-013-5-copied.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-5-copied.png)

