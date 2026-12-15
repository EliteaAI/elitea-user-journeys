---
id: "UJ-CHAT-013"
title: "Copy a message in the format I need"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J1"
spec: "specs/chat/journeys/UJ-CHAT-013-copy-formats.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4760; `test_agent_test_chat_*copy_icons`"
written: "2026-12-15 factory"
report: "reports/chat/2026-12-15-factory.md"
---

# UJ-CHAT-013 — Copy a message in the format I need

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Copy a message in the format I need — my message and the reply can be copied as markdown or as plain text, with a toast |
| Old app path | message row: Copy markdown · Copy text · Edit; reply row: Read out · Copy markdown · Copy text · Regenerate · Delete |
| Old TMS / auto cases | ELITEA-4760; `test_agent_test_chat_*copy_icons` |
| NG app equivalent | row buttons `Copy to clipboard` |
| Spec | [`UJ-CHAT-013-copy-formats.js`](../../specs/chat/journeys/UJ-CHAT-013-copy-formats.js) · `./run.sh UJ-CHAT-013` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-013 evidence](../../evidence/chat/UJ-CHAT-013.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: none (the chat is the journey) | — | — | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-0.png) |
| 1 | New chat; ask for a heading, two bullets and a `Ref: QA5-C13A-<run>` line | reply with the marker ([j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-1.png)) | reply carries the marker | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-1.png) |
| 2 | Look at the actions of my message | Copy markdown, Copy text, Edit (`old/j13-1.yml`) | my message offers **Copy markdown** and **Copy text** as two buttons | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-2.png) |
| 3 | Copy my message | toast "Markdown copied to clipboard." / "Text copied to clipboard." ([j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-2.png)) | a "copied" toast shows, and the clipboard holds my message text | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-3.png) |
| 4 | Reply: Copy markdown | toast "Markdown copied to clipboard." (`old/j13-4.yml`) | clipboard holds the reply as markdown (`## Sea`, `- ` bullets, marker) | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-4.png) |
| 5 | Reply: Copy text | toast "Text copied to clipboard." (`old/j13-3.yml`) | a **Copy text** button exists; the clipboard holds the plain text: marker, no `##`, no `- ` markup | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-013-5.png) |

Docs vs observed: none known. ⚠ the old clipboard could not be read (permission denied in the dev session), so the old content of each format is taken from the toast labels only.
Control for J1: copy the reply from a model chat started in another way (agent chat) — only if a step fails.
