# agent: user journeys

One file per journey (`UJ-AGENT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-AGENT-001](UJ-AGENT-001-build-prove-version.md) | Build an agent, prove it, evolve it safely | 1 | WORKS | KNOWN | 2026-12-08 12:23 UTC · aliaksandr-valadzko · round | [spec](../../specs/agent/journeys/UJ-AGENT-001-build-prove-version.js) | [evidence](../../evidence/agent/UJ-AGENT-001.md) | [history](../../history/agent/UJ-AGENT-001.md) | — |

## Why these journeys (round 2026-12-08, aliaksandr-valadzko)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 15, 2026-12-08.
Scope: **1 journey** (user asked for the top 1, critical priority, Agent area). Old walk: dev.elitea.ai project 564.

Business value of agents: *an agent packages instructions, a model and tools into a reusable assistant that a user can
build, prove in a live test chat, and evolve safely through named versions without breaking the version others rely on.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Build an agent, prove it, evolve it safely** — "I create an assistant from instructions, see in chat that it follows them, then change it as a new version while the original version keeps working" | Agents → `/agents/create` → Save → **Test Agent** panel → edit Instructions → **Save As Version** → `VERSION:` dropdown | ELITEA-0145, 0065, 1872, 1874, 1888, 0098, 3259–3262 · auto `test_agent_save_as_version.py`, `test_agent_embedded_chat_send_message.py`, `test_agent_version_selector_order.py` | **New agent** (`/app/agents/create`) → `agent-save-button` → permanent `agent-test-chat` → **Save As Version** → `version-selector-trigger` |

Selection rationale: create + save, test chat and versioning are the three capabilities with the most critical TMS
cases (≈40 of the 118 critical in `elitea-platform/agents`, incl. version selector 3259–3262, save-new-version 0098,
save button 0065), each has old automated tests on the `lcritical`/`l2` tier, and every other agent feature (tools,
skills, schedules, webhooks, publishing, sub-agents) builds on an agent that exists, answers and has versions. The
version step is what makes it a *business* journey: safe change without breaking the default.
Left out (for a full round): attach toolkit/MCP/sub-agent (needs credentials), publish/hub, export/import/fork,
Build/Edit with AI, schedules/webhooks, evaluation.
