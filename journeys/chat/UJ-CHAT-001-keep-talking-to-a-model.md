---
id: "UJ-CHAT-001"
title: "Ask a model and keep talking"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J1"
spec: "specs/chat/journeys/UJ-CHAT-001-keep-talking-to-a-model.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2090, ELITEA-2181; `test_chat_streaming_response`, `test_chat_private_project_new_conversation_default_llm`"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-001 — Ask a model and keep talking

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Ask a model and keep talking: start a chat, get a streamed answer from the default model, ask a follow-up that relies on the first answer, find the chat by its name in the list after a reload, reopen it with the whole history |
| Old app path | Chats → **New chat** → composer (Enter) → Today row |
| Old TMS / auto cases | ELITEA-2090, ELITEA-2181; `test_chat_streaming_response`, `test_chat_private_project_new_conversation_default_llm` |
| NG app equivalent | sidebar Chats **+** (`shell-chats-new`) → `/app/chat` → `chat-message-input`; row `[data-conversation-id]` |
| Spec | [`UJ-CHAT-001-keep-talking-to-a-model.js`](../../specs/chat/journeys/UJ-CHAT-001-keep-talking-to-a-model.js) · `./run.sh UJ-CHAT-001` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-001 evidence](../../evidence/chat/UJ-CHAT-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: read the project default model (reference only, no fixtures) | — | — | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-0.png) |
| 1 | Chats **+ / New chat** | blank chat "What can I do for you today?", model selector shows the default ([j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j1-1.png)) | empty composer, no messages, model chip = project default model | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-1.png) |
| 2 | Send a poem request with a run marker | answer streams (text grew 486→821 chars), "Thought for 2 secs" + model chip, ends `Ref: QA5-C1-OLD`; URL `/chat/1136` ([j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j1-2.png)) | Stop button while live, answer text grows, reply ends with `Ref: QA5-C1-<run>`, URL `/chat/<id>`, composer empty again | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-2.png), `j1-2-streaming.png`, `j1-2-reply.png` |
| 3 | Follow-up that needs turn 1 | "What was my code word?" → `QA5-LYNX-OLD` ([j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j1-3.png)) | reply names the lighthouse from the first reply (`LYNX<run>`); exactly my 2 messages in the transcript | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-3.png), `j1-3-reply.png` |
| 4 | Look at the Chats list | Today row renamed from the message (keyword rule, not a model): "Remember code word: QA5-LYNX-OLD. Write"; the same J1 prompt → "Write eight-line poem about lighthouse." ([d1-old-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-d1-old-row.png), [d1-old-same-prompt.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-d1-old-same-prompt.png)) | Today row exists; first named from the message (≤50 chars), then **renamed to a short title** once the first answer is in (NG contract 1.24 asks the default model; the old app uses a keyword rule — either way not left as the raw cut) | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-4.png), `j1-4-row.png`, `j1-4-row-titled.png` |
| 5 | Reload the page | same chat, both turns and marker ([j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j1-5.png)) | same URL; both of my messages; first reply with marker; follow-up reply | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-5.png) |
| 6 | New chat, then select the row | row reopens chat 1136 with full history ([j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j1-6.png)) | blank new chat; the row keeps its name; selecting it reopens the same chat with both replies | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-6.png) |

Docs vs observed: old docs don't describe auto-naming in detail; the old app retitles from the exchange (observed), the NG docs say "The conversation name is generated automatically from the message content" (`menus/chat.mdx:15`) and the code contract 1.24 retitles after the first answer.
⚠ new app adds documented behaviour the old app doesn't have: a run brief / goal check ("Goal · Done when: N checks", "Done · n of n checks · model-reviewed") on the answer, and it may start an automatic "Continued automatically" turn (`how-to-use-chat-functionality.mdx:77-95`).

Control run for J1: `specs/ctrl-autoname.js` — one plain message, no follow-up, watch the row 60 s and record the page's calls to `/conversation_name/` (separates "no retitle" from "a follow-up reset the name"). The same route called directly answers 200 and renames, so the route works and the client never calls it.
