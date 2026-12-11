# chat: user journeys

One file per journey (`UJ-CHAT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-CHAT-001](UJ-CHAT-001-keep-talking-to-a-model.md) | Ask a model and keep talking | 1 | WORKS | KNOWN | 2026-12-10 12:34 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-001-keep-talking-to-a-model.js) | [evidence](../../evidence/chat/UJ-CHAT-001.md) | [history](../../history/chat/UJ-CHAT-001.md) | — |
| [UJ-CHAT-003](UJ-CHAT-003-fix-a-reply.md) | Fix a reply I don't like | 1 | WORKS | Corresponds to Old app | 2026-12-11 10:25 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-003-fix-a-reply.js) | [evidence](../../evidence/chat/UJ-CHAT-003.md) | [history](../../history/chat/UJ-CHAT-003.md) | — |
| [UJ-CHAT-004](UJ-CHAT-004-control-a-running-reply.md) | Stay in control of a running reply | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-11 09:57 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-004-control-a-running-reply.js) | [evidence](../../evidence/chat/UJ-CHAT-004.md) | [history](../../history/chat/UJ-CHAT-004.md) | — |

## Why these journeys (round 2026-12-09, marara-h)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 19, 2026-12-09.

Business value of chat: *…one sentence from FEATURE.md §1…*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Ask a model and keep talking**: start a chat, get a streamed answer from the default model, ask a follow-up that relies on the first answer, find the chat by its name in the list after a reload, reopen it with the whole history | Chats → **New chat** → composer (Enter) → Today row | ELITEA-2090, ELITEA-2181; `test_chat_streaming_response`, `test_chat_private_project_new_conversation_default_llm` | sidebar Chats **+** (`shell-chats-new`) → `/app/chat` → `chat-message-input`; row `[data-conversation-id]` |
| J3 | **Fix a reply I don't like**: edit my last message and get a new answer, regenerate the last reply, copy it, delete it; NG only: fork from an older reply into a new chat and continue there | own message: Copy markdown / Copy text / **Edit the message and regenerate answer**; reply: Read out / Copy / **Regenerate** / **Delete** (last turn only) | chat-interface edit criticals, ELITEA-0418; `test_chat_regenerate_last_response_only`, `test_chat_regenerate_new_response` | message rows: user `message-fork` + Edit; reply Regenerate + `answer-more-actions` → `answer-delete` / `message-fork`; `chat-delete-confirm-dialog`; `chat-forked-from` |
| J4 | **Stay in control of a running reply**: keep typing while a reply runs, fix or drop what waits, stop the reply (button or Esc Esc), decide what happens to the waiting messages, and find the history intact | composer during a run → "Waiting messages – N" (interjection queue) → "sent while running" / "You interjected" chips; Stop in the composer | ELITEA-2182, 2875–2878; `test_chat_interjection_*` (4), `test_chat_stop_button_cancels_generation`, `test_chat_two_runs_stop_one` | **Queued** list at the top of the composer (`chat-queued-messages`, rows `chat-steering-item` with `queued-send-now` / `queued-edit` / `queued-remove`), **Stop generating**, Esc Esc (`useDoubleEscape`), offer `chat-steering-offer` (Send / Dismiss), + → `plus-menu-attachments` |

Selection rationale (why these 5, what was left out and why): …
