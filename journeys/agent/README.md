# agent: user journeys

One file per journey (`UJ-AGENT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-AGENT-001](UJ-AGENT-001-build-prove-version.md) | Build an agent, prove it, evolve it safely | 1 | WORKS | KNOWN | 2026-12-08 13:23 UTC · dzianisslava · rerun | [spec](../../specs/agent/journeys/UJ-AGENT-001-build-prove-version.js) | [evidence](../../evidence/agent/UJ-AGENT-001.md) | [history](../../history/agent/UJ-AGENT-001.md) | — |
| [UJ-AGENT-005](UJ-AGENT-005-sensitive-approval.md) | Stay in control: authorize or block sensitive actions, including two parallel sub-agents | 1 | WORKS. Minor deviations from TMS | Corresponds to Old app | 2026-12-09 21:05 UTC · AksanaBakovets · round | [spec](../../specs/agent/journeys/UJ-AGENT-005-sensitive-approval.js) | [evidence](../../evidence/agent/UJ-AGENT-005.md) | [history](../../history/agent/UJ-AGENT-005.md) | — |

## Why these journeys (round 2026-12-09, AksanaBakovets)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 18, 2026-12-09.
Old walk: dev.elitea.ai project 761 (owner) and 282 (Viewer), 2026-12-09, build 2.0.8.
This publish holds **UJ-AGENT-005** only (selection: `JOURNEYS-PLAN-TOP5.md` §Ranking, 10 critical TMS cases on human approval of sensitive tools).

Business value of agents: *an agent packages instructions, a model and tools into a reusable assistant that a user can
make act through other agents, pipelines and toolkits, and whose quality they can measure before reusing it.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J5 | **Stay in control: authorize or block sensitive actions, incl. two parallel sub-agents** | chat with an agent whose tool is sensitive (server policy) → card **Authorize / Block / Block with Comment** | ELITEA-1727, 1728, 1720, 1721, 1729, 3134, 3135 | `ChatHitlActions` "⚠️ Sensitive Action Authorization Required" |
