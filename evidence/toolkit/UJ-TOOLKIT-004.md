# UJ-TOOLKIT-004 — Use a toolkit in chat without an agent: latest run

**Corresponds to Old app** · run `12211056` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D5)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-004](../../journeys/toolkit/UJ-TOOLKIT-004-chat-toolkit.md) · spec: [UJ-TOOLKIT-004-chat-toolkit.js](../../specs/toolkit/journeys/UJ-TOOLKIT-004-chat-toolkit.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-004.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-004-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D5** not reproduced

## Step 0 ✔ Seed (API): a GitHub credential from the project secret

- ✔ credential exists → 201

![UJ-TOOLKIT-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-0.png)

## Step 1 ✔ New chat to + to Toolkits: the menu offers Create Toolkit

- ✔ Create Toolkit is offered under + to Toolkits → "Create Toolkit"

![UJ-TOOLKIT-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-1.png)
![UJ-TOOLKIT-004-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-1-menu.png)

## Step 2 ✔ Create Toolkit to GitHub to name, credential, repository, Read file to Create (side editor)

- ✔ a "New Toolkit" side editor opens and the page stays on the chat → "/app/chat"
- ℹ credential-like texts → ["Github Configuration *"]
- ✔ the side editor offers the GitHub credential field (the full-page form and the old chat editor have it) `[D5]` → "shown"
- ℹ after Create: POSTs, editor open, visible errors → {"posts": [201], "stillOpen": false, "errs": []}
- ✔ Create saves the toolkit (old app: created and added to the chat) `[D5]` → "POSTs [201]; editor open false; errors []"
- ℹ Create saved the toolkit, no API workaround needed → true

![UJ-TOOLKIT-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-2.png)
![UJ-TOOLKIT-004-2-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-2-created.png)
![UJ-TOOLKIT-004-2-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-2-editor.png)
![UJ-TOOLKIT-004-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-2-form.png)

## Step 3 ✔ Switch the toolkit on from + to Toolkits: it becomes a participant of the chat

- ℹ + menu closed → true
- ✔ the chat lists the toolkit as a participant → "P Project: Private Chats Today New Chat Finished New Chat Finished GitHub Marker File Query Finished New Chat Finished Read QA5 Marker File Finished New Chat Finished New Chat Finished New Chat Finish"

![UJ-TOOLKIT-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-3.png)
![UJ-TOOLKIT-004-3-participants.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-3-participants.png)
![UJ-TOOLKIT-004-3-switch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-3-switch.png)

## Step 4 ✔ Ask in the chat: the reply reads the file through the toolkit

- ✔ the reply has the marker → "Marker: QA5-TK-4101"
- ✔ the run shows the toolkit tool call (read_file) → "Elitea Worked for 8s Thought for <1s · GPT-5.6-Terra Toolkit call: qa5-tk-j4-12211056 · read_file tool.invalid_input: tool execution rejected invalid input Thought for <1s · GPT-5.6-Terra Toolkit call: qa5-tk-j4-12211056 · read_file Marker: QA5-TK-4101 less than a minute ago"

![UJ-TOOLKIT-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-4.png)
![UJ-TOOLKIT-004-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-4-reply.png)

## Step 5 ✔ Reload: the toolkit is still a participant of the conversation

- ℹ a "leave page?" dialog came up on reload after Create → false
- ✔ after reload the chat still lists the toolkit → "/app/chat/338"
- ℹ fixtures kept (test data, per the QA) → {"credential": "37"}

![UJ-TOOLKIT-004-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-5.png)
![UJ-TOOLKIT-004-5-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-5-reload.png)

