# chat: user journeys

One file per journey (`UJ-CHAT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-CHAT-001](UJ-CHAT-001-keep-talking-to-a-model.md) | Ask a model and keep talking | 1 | WORKS | KNOWN | 2026-12-10 12:34 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-001-keep-talking-to-a-model.js) | [evidence](../../evidence/chat/UJ-CHAT-001.md) | [history](../../history/chat/UJ-CHAT-001.md) | — |
| [UJ-CHAT-002](UJ-CHAT-002-team-of-participants.md) | Bring a team of AI participants into one chat | 1 | WORKS | FAIL | 2026-12-11 10:11 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-002-team-of-participants.js) | [evidence](../../evidence/chat/UJ-CHAT-002.md) | [history](../../history/chat/UJ-CHAT-002.md) | — |
| [UJ-CHAT-003](UJ-CHAT-003-fix-a-reply.md) | Fix a reply I don't like | 1 | WORKS | Corresponds to Old app | 2026-12-11 10:25 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-003-fix-a-reply.js) | [evidence](../../evidence/chat/UJ-CHAT-003.md) | [history](../../history/chat/UJ-CHAT-003.md) | — |
| [UJ-CHAT-004](UJ-CHAT-004-control-a-running-reply.md) | Stay in control of a running reply | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-11 09:57 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-004-control-a-running-reply.js) | [evidence](../../evidence/chat/UJ-CHAT-004.md) | [history](../../history/chat/UJ-CHAT-004.md) | — |
| [UJ-CHAT-005](UJ-CHAT-005-ground-answer-in-files.md) | Ground an answer in my files | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-11 11:54 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-005-ground-answer-in-files.js) | [evidence](../../evidence/chat/UJ-CHAT-005.md) | [history](../../history/chat/UJ-CHAT-005.md) | — |
| [UJ-CHAT-006](UJ-CHAT-006-choose-who-answers.md) | Choose who answers and how | 1 | WORKS | KNOWN | 2026-12-14 10:44 UTC · marara-h · round | [spec](../../specs/chat/journeys/UJ-CHAT-006-choose-who-answers.js) | [evidence](../../evidence/chat/UJ-CHAT-006.md) | [history](../../history/chat/UJ-CHAT-006.md) | — |

## Why these journeys (round 2026-12-09, marara-h)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 19, 2026-12-09.

Business value of chat: *…one sentence from FEATURE.md §1…*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J6 | **Choose who answers and how**: build an agent with two versions (Create, Save As Version), pick the model and its Reasoning in a chat and keep them after a reload, add the unpublished agent, switch its version and change its LLM settings with no false error | Agents → Create → Save As Version; chat model chip + gear; + → Agents; version selector; agent settings (inline editor) | ELITEA-0387, ELITEA-0386; `chat.modelSelector`, `chat.versionSwitch` e2e | `shell-create-agents`, Save As Version; `model-selector-name` + model settings menu; `version selector menu`; `chat-agent-editor-llm-settings-button` |

Selection rationale (why these 5, what was left out and why): …
