# chat: user journeys

One file per journey (`UJ-CHAT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-CHAT-001](UJ-CHAT-001-keep-talking-to-a-model.md) | Ask a model and keep talking | 1 | WORKS | KNOWN | 2026-12-10 12:34 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-001-keep-talking-to-a-model.js) | [evidence](../../evidence/chat/UJ-CHAT-001.md) | [history](../../history/chat/UJ-CHAT-001.md) | — |
| [UJ-CHAT-002](UJ-CHAT-002-team-of-participants.md) | Bring a team of AI participants into one chat | 1 | WORKS | FAIL | 2026-12-11 10:11 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-002-team-of-participants.js) | [evidence](../../evidence/chat/UJ-CHAT-002.md) | [history](../../history/chat/UJ-CHAT-002.md) | [#3539](https://github.com/elitea-ng/elitea-platform/issues/3539 "[BUG] Chat: + → Skills applies the skill to one message only; it does not add the skill to the chat as in v1") |
| [UJ-CHAT-003](UJ-CHAT-003-fix-a-reply.md) | Fix a reply I don't like | 1 | WORKS | Corresponds to Old app | 2026-12-11 10:25 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-003-fix-a-reply.js) | [evidence](../../evidence/chat/UJ-CHAT-003.md) | [history](../../history/chat/UJ-CHAT-003.md) | — |
| [UJ-CHAT-004](UJ-CHAT-004-control-a-running-reply.md) | Stay in control of a running reply | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-11 09:57 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-004-control-a-running-reply.js) | [evidence](../../evidence/chat/UJ-CHAT-004.md) | [history](../../history/chat/UJ-CHAT-004.md) | — |
| [UJ-CHAT-005](UJ-CHAT-005-ground-answer-in-files.md) | Ground an answer in my files | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-11 11:54 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-005-ground-answer-in-files.js) | [evidence](../../evidence/chat/UJ-CHAT-005.md) | [history](../../history/chat/UJ-CHAT-005.md) | — |

## Why these journeys (round 2026-12-09, marara-h)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 19, 2026-12-09.

Business value of chat: *…one sentence from FEATURE.md §1…*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Ask a model and keep talking**: start a chat, get a streamed answer from the default model, ask a follow-up that relies on the first answer, find the chat by its name in the list after a reload, reopen it with the whole history | Chats → **New chat** → composer (Enter) → Today row | ELITEA-2090, ELITEA-2181; `test_chat_streaming_response`, `test_chat_private_project_new_conversation_default_llm` | sidebar Chats **+** (`shell-chats-new`) → `/app/chat` → `chat-message-input`; row `[data-conversation-id]` |
| J2 | **Bring a team of AI participants into one chat**: add two agents, a pipeline, a toolkit and an MCP to one chat; make one agent answer, address another with `#`, run the pipeline, call a toolkit tool with `/toolkit/tool`, and have a lead agent hand a natural-language task to a sub-agent | + menu → Agents/Pipelines/Toolkits/MCPs (searchable submenus) → PARTICIPANTS panel; `#` Search results; `/` "Mention Toolkit or MCP" | ELITEA-0384, ELITEA-0385; `test_new_conversation_add_participants`, `test_agent_with_toolkit_chat` | + menu (`plus-menu-agents/-pipelines/-toolkits/-mcps` → `plus-submenu-item`), side panel Conversation tab (`participants-container`), composer chip, `#` `chat-agent-mention-list`, `/` `toolkit-mention-list`, **To:** `chat-floor-target` |
| J3 | | | | |
| J4 | **Stay in control of a running reply**: keep typing while a reply runs, fix or drop what waits, stop the reply (button or Esc Esc), decide what happens to the waiting messages, and find the history intact | composer during a run → "Waiting messages – N" (interjection queue) → "sent while running" / "You interjected" chips; Stop in the composer | ELITEA-2182, 2875–2878; `test_chat_interjection_*` (4), `test_chat_stop_button_cancels_generation`, `test_chat_two_runs_stop_one` | **Queued** list at the top of the composer (`chat-queued-messages`, rows `chat-steering-item` with `queued-send-now` / `queued-edit` / `queued-remove`), **Stop generating**, Esc Esc (`useDoubleEscape`), offer `chat-steering-offer` (Send / Dismiss), + → `plus-menu-attachments` |
| J5 | | | | |

Selection rationale (why these 5, what was left out and why): …
