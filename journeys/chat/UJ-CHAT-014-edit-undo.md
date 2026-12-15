---
id: "UJ-CHAT-014"
title: "Change my mind while editing a sent message"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J2"
spec: "specs/chat/journeys/UJ-CHAT-014-edit-undo.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2180, ELITEA-2184/2185"
written: "2026-12-15 factory"
report: "reports/chat/2026-12-15-factory.md"
---

# UJ-CHAT-014 — Change my mind while editing a sent message

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Change my mind while editing a sent message — Cancel restores the text, Save and apply replaces the question and its reply, the edit survives a reload |
| Old app path | Edit → textbox + Save and apply / Cancel |
| Old TMS / auto cases | ELITEA-2180, ELITEA-2184/2185 |
| NG app equivalent | `Edit the message and regenerate answer` → Save and apply / Cancel |
| Spec | [`UJ-CHAT-014-edit-undo.js`](../../specs/chat/journeys/UJ-CHAT-014-edit-undo.js) · `./run.sh UJ-CHAT-014` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-014 evidence](../../evidence/chat/UJ-CHAT-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: none | — | — | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-0.png) |
| 1 | New chat; turn 1 with `Ref: QA5-C14A-<run>` and reply | reply with the marker ([j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j13-1.png)) | reply carries the marker | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-1.png) |
| 2 | Edit → type other text → **Cancel** | original text back, no new reply ([j14-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-2.png)) | the original question is shown, 1 turn, no new reply | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-2.png) |
| 3 | Edit → clear the text | **Save and apply** disabled ([j14-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-4.png)) | Save and apply is disabled for empty text | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-3.png) |
| 4 | Edit → stars question with `Ref: QA5-C14E-<run>` → **Save and apply** | question replaced, new answer ends `QA5-C14E-OLD` ([j14-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-6.png)) | edited text replaces the question; new reply with C14E; the first poem is gone; 1 turn | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-4.png) |
| 5 | Reload the chat | still the edited question and its reply ([j14-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-7.png)) | after reload: 1 turn, the C14E question and reply | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-5.png) |

Docs vs observed: none.
Control for J2: edit in an agent chat (`specs/ctrl-agent-actions.js`) — only if a step fails.
