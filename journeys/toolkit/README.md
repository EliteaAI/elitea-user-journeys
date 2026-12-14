# toolkit: user journeys

One file per journey (`UJ-TOOLKIT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-TOOLKIT-001](UJ-TOOLKIT-001-connect-once.md) | Connect a system once: a GitHub toolkit with its credential, tools, save, reopen | 1 | WORKS | Corresponds to Old app | 2026-12-14 07:11 UTC · SamvelSimonyan · round | [spec](../../specs/toolkit/journeys/UJ-TOOLKIT-001-connect-once.js) | [evidence](../../evidence/toolkit/UJ-TOOLKIT-001.md) | [history](../../history/toolkit/UJ-TOOLKIT-001.md) | — |
| [UJ-TOOLKIT-002](UJ-TOOLKIT-002-prove-tool.md) | Prove a tool works before anyone relies on it: test a read tool, copy the result, find the run in history | 1 | WORKS | KNOWN | 2026-12-14 07:33 UTC · SamvelSimonyan · round | [spec](../../specs/toolkit/journeys/UJ-TOOLKIT-002-prove-tool.js) | [evidence](../../evidence/toolkit/UJ-TOOLKIT-002.md) | [history](../../history/toolkit/UJ-TOOLKIT-002.md) | — |
| [UJ-TOOLKIT-003](UJ-TOOLKIT-003-agent-chat.md) | Give an agent the toolkit and get real data in chat | 1 | WORKS | KNOWN | 2026-12-14 07:56 UTC · SamvelSimonyan · round | [spec](../../specs/toolkit/journeys/UJ-TOOLKIT-003-agent-chat.js) | [evidence](../../evidence/toolkit/UJ-TOOLKIT-003.md) | [history](../../history/toolkit/UJ-TOOLKIT-003.md) | — |
| [UJ-TOOLKIT-006](UJ-TOOLKIT-006-sensitive-writes.md) | Write tools ask before they change a real system | 1 | WORKS | KNOWN | 2026-12-14 09:21 UTC · SamvelSimonyan · round | [spec](../../specs/toolkit/journeys/UJ-TOOLKIT-006-sensitive-writes.js) | [evidence](../../evidence/toolkit/UJ-TOOLKIT-006.md) | [history](../../history/toolkit/UJ-TOOLKIT-006.md) | — |

## Why these journeys (round 2026-12-11, SamvelSimonyan)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 16, 2026-12-11.

Business value of toolkits: *a toolkit connects agents, pipelines and chats to an external system once (credential, parameters, chosen tools); the user proves it works, then gives it to whoever needs it, with only the tools needed, and can turn its data into a searchable index.*

Plan, ranking and the full list of 10: `JOURNEYS-PLAN-TOP10.md` (rev 3, approved by SamvelSimonyan 2026-12-14). Journeys are documented here one by one as they are tested.

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Connect a system once**: create a GitHub toolkit, make its credential from inside the form, pick tools, save, reopen, prove it reads the repo | Toolkits → + → GitHub; credential menu → New private github credentials (new tab) | toolkits-UI (16 crit), `test_toolkit_parameterized.py`, `test_credential_required_fields_validation.py` | `/app/toolkits/all` → **+ New toolkit** → GitHub |
| J2 | **Prove a tool works before anyone relies on it**: run a read tool from the toolkit's Test page, copy the result, find the run in Run History with its parameters and output | toolkit → Test toolkit → tool → Run Test; result copy icons; Run history (`/history`, row → run detail) | ELITEA-4758 (copy icons, auto), ELITEA-3981, ELITEA-3984 (formatted summary in toolkit Run History, crit), `test_toolkit_test_result_copy_icons.py` | toolkit page → Test settings pane → RUN TOOL; Run history (clock icon) |
| J3 | **Give an agent the toolkit and get real data in chat**: attach an existing toolkit from the agent's Tools, chat, see the tool call; create a new one with Create new and get back to the agent with it attached | agent → TOOLS → + Toolkit (search, Create new); Test Agent chat | `test_agent_with_github_toolkit.py`, `test_agent_with_toolkit_chat.py`, GH06/GH03 | agent editor `agent-add-toolkit-button` → menu; Chat with agent |
| J6 | **Write tools ask before they change a real system**: a non-sensitive write runs, the sensitive deletes (Confluence, GitHub, Artifact) stop at a card, and only what the user authorizes changes | agent chat with Confluence + GitHub + Artifact toolkits; sensitive-action card; toolkit Test pane | sensitive-tool-calling (ELITEA-1004/1010/1012–1015/1740/3796/3797), ART11, CF07/CF10, GH06 | `sensitive-action-panel` and its buttons; Test settings pane |

Selection rationale (why these 10, what was left out and why): `JOURNEYS-PLAN-TOP10.md` §Why these and §Round 2 backlog.
