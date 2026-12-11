---
id: "UJ-CHAT-004"
title: "Stay in control of a running reply"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J4"
spec: "specs/chat/journeys/UJ-CHAT-004-control-a-running-reply.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2182, 2875–2878; `test_chat_interjection_*` (4), `test_chat_stop_button_cancels_generation`, `test_chat_two_runs_stop_one`"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-004 — Stay in control of a running reply

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Stay in control of a running reply: keep typing while a reply runs, fix or drop what waits, stop the reply (button or Esc Esc), decide what happens to the waiting messages, and find the history intact |
| Old app path | composer during a run → "Waiting messages – N" (interjection queue) → "sent while running" / "You interjected" chips; Stop in the composer |
| Old TMS / auto cases | ELITEA-2182, 2875–2878; `test_chat_interjection_*` (4), `test_chat_stop_button_cancels_generation`, `test_chat_two_runs_stop_one` |
| NG app equivalent | **Queued** list at the top of the composer (`chat-queued-messages`, rows `chat-steering-item` with `queued-send-now` / `queued-edit` / `queued-remove`), **Stop generating**, Esc Esc (`useDoubleEscape`), offer `chat-steering-offer` (Send / Dismiss), + → `plus-menu-attachments` |
| Spec | [`UJ-CHAT-004-control-a-running-reply.js`](../../specs/chat/journeys/UJ-CHAT-004-control-a-running-reply.js) · `./run.sh UJ-CHAT-004` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-004 evidence](../../evidence/chat/UJ-CHAT-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: none (the chat is the journey, created in the UI); markers carry the run stamp | — | — | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-0.png) |
| 1 | New chat, send a long request (250-line poem, `Ref: QA5-C4A-<run>`) | the reply runs; a second message box appears for interjections ([j4-1-running.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j4-1-running.png)) | **Stop generating** shows while the reply runs; the message box stays editable | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-1.png) |
| 2 | While it runs, send Q1, Q2, Q3 | "Waiting messages – 1"; the model reads the first ones mid-turn ("You interjected: …") ([j4-2-queued.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j4-2-queued.png)) | a **Queued** list shows Q1, Q2, Q3 in that order; each row has **Send now**, **Edit**, **Remove**; the message box is empty again; nothing is added to the transcript yet | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-2.png) |
| 3 | **Edit** Q2, change it to Q2E, send | — no Edit on a waiting row | Q2 leaves the list and its text is in the message box; after the send the list reads Q1, Q3, Q2E | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-3.png) |
| 4 | **Remove** Q3 | — no Remove on a waiting row | the list reads Q1, Q2E | [j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-4.png) |
| 5 | While it runs, open **+** | not observed (no attach control found in the walk) | **Attach Files** is disabled (`aria-disabled`) while the reply runs (NG e2e ELITEA-2867) | [j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-5.png) |
| 6 | Let the reply finish | waiting messages delivered after the reply, in order ([j4-3-drained.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j4-3-drained.png)) | the first reply ends with `Ref: QA5-C4A-<run>`; the list empties; Q1 and Q2E reach the transcript as one follow-up message, in that order, and it gets an answer (NG e2e: steered messages are delivered as one follow-up); Q3 never appears | [j4-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-6.png) |
| 7 | New long request (`QA5-C4S`), queue S1 and S2, click **Stop** | Stop ends the turn; the waiting message is delivered at once as an interjection; no question ([j4-8-after-stop.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j4-8-after-stop.png)) | the reply stops (Stop gone); the app **asks** "The turn ended before it read these messages. Send them as the next message?" with S1 and S2, and sends nothing by itself | [j4-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-7.png) |
| 8 | **Send** in that offer | — | S1 and S2 go as the next message (one message, in order) and get an answer; the offer is gone | [j4-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-8.png) |
| 9 | New long request (`QA5-C4X`), press **Esc** twice | not observed | the reply stops (Stop gone, the reply stops growing) | [j4-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-9.png) |
| 10 | New long request (`QA5-C4N`), queue N1, click **Send now** on it | — no Send now | the running reply stops and N1 is sent as the next message; it gets an answer | [j4-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-10.png) |
| 11 | Reload | (not walked) | every typed message is still there once, in order (C4A, Q1, Q2E, C4S, S1, S2, C4X, C4N, N1); Q3 and the original Q2 text are absent | [j4-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-004-11.png) |

Docs vs observed: NG docs `menus/chat.mdx:168-170` describe this journey exactly (Queued list with Send now / Edit / Remove, Stop or Esc twice, "After a Stop, the app asks before it sends the messages the agent had not read yet"). Old TMS ELITEA-2182 says Stop restores the prompt into the message box; the old app with mid-turn input on leaves it empty and delivers the waiting messages. NG's ask-after-Stop is a documented redesign (parity difference), not a defect.
⚠ Old walk: the J2 skill `qa5-haiku-old` is still pinned in project 6, so the old replies were haikus; the queue/stop behaviour observed is unaffected.

Control for J4: the same Stop and queue in an **agent** chat (`specs/ctrl-agent-stop.js`, only if a step fails); for a Stop that seems ignored, the Esc Esc path (step 9) and Send now (step 10) are each other's control.
