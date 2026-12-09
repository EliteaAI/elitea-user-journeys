# skill: user journeys

One file per journey (`UJ-SKILL-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-SKILL-001](UJ-SKILL-001-author-prove.md) | Author & prove a skill | 1 | WORKS | KNOWN | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-001-author-prove.js) | [evidence](../../evidence/skill/UJ-SKILL-001.md) | [history](../../history/skill/UJ-SKILL-001.md) | — |
| [UJ-SKILL-002](UJ-SKILL-002-reuse-agents.md) | Reuse across agents, single source of truth | 1 | WORKS | Corresponds to Old app | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-002-reuse-agents.js) | [evidence](../../evidence/skill/UJ-SKILL-002.md) | [history](../../history/skill/UJ-SKILL-002.md) | — |
| [UJ-SKILL-003](UJ-SKILL-003-versions.md) | Evolve safely with versions | 1 | WORKS | KNOWN | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-003-versions.js) | [evidence](../../evidence/skill/UJ-SKILL-003.md) | [history](../../history/skill/UJ-SKILL-003.md) | — |
| [UJ-SKILL-004](UJ-SKILL-004-model-chat-skill.md) | Use a skill in chat without an agent | 1 | WORKS | Corresponds to Old app | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-004-model-chat-skill.js) | [evidence](../../evidence/skill/UJ-SKILL-004.md) | [history](../../history/skill/UJ-SKILL-004.md) | — |
| [UJ-SKILL-005](UJ-SKILL-005-share.md) | Share & distribute | 1 | WORKS | Corresponds to Old app | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-005-share.js) | [evidence](../../evidence/skill/UJ-SKILL-005.md) | [history](../../history/skill/UJ-SKILL-005.md) | — |
| [UJ-SKILL-006](UJ-SKILL-006-catalog-run.md) | Run a Catalog skill and keep talking | 1 | WORKS | KNOWN | 2026-12-08 06:50 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-006-catalog-run.js) | [evidence](../../evidence/skill/UJ-SKILL-006.md) | [history](../../history/skill/UJ-SKILL-006.md) | [#3397](https://github.com/elitea-ng/elitea-platform/issues/3397 "[BUG] Skills: own published skill shows the Untrusted badge in its Try chat") P2 |
| [UJ-SKILL-007](UJ-SKILL-007-look-back.md) | Look back at what a skill did | 1 | WORKS | KNOWN | 2026-12-09 13:19 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-007-look-back.js) | [evidence](../../evidence/skill/UJ-SKILL-007.md) | [history](../../history/skill/UJ-SKILL-007.md) | — |
| [UJ-SKILL-009](UJ-SKILL-009-organize-library.md) | Find and organize a growing skill library | 2 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-04 08:56 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-009-organize-library.js) | [evidence](../../evidence/skill/UJ-SKILL-009.md) | [history](../../history/skill/UJ-SKILL-009.md) | [#3399](https://github.com/elitea-ng/elitea-platform/issues/3399 "[BUG] Skills: the skill page has no Share or Copy link action") P3 |

## Why these journeys (round 2026-12-08, maryna-apanasik)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project passed as `RUN_PID` (33), 2026-12-08/09.
**Round scope: J7 = UJ-SKILL-007 only.** UJ-SKILL-001…006 and 009 are published; the gap analysis that picked this
journey is `../skills-gap/GAP.md`.

Business value: *a skill owner looks back at what a skill did: every run with its result, version and duration, reopens a
run's conversation and continues it, sees what a run cost, and compares skills by use and spend across the project.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J7 | **Look back at what a skill did**: list the runs, filter and sort them, restore one run's chat and continue it, open the run's analytics (Costs/Tokens/Health, Excel), see the skill in project Analytics | Test panel **view run history** → `/skills/all/:id/history` (Status/Version filters, 5 sortable columns) → row **Run actions** → Restore chat / Analytics / Share link / Delete; Settings → Analytics → **Skills** → Skill Details | ELITEA-4631, 4632, 4329–4348, 4408–4440, 4208–4217, 5401; `test_skill_run_history_restore_chat.py`, `test_skill_run_analytics_costs.py` | **No Run History or per-run analytics, by design**: a skill run is a `Try: <skill>` chat (ng issue #2110, ADR-0051 Amendment 1). Look-back = **Chats** list → reopen the Try chat → continue. Analytics has no **Skills** tab (no decision found) |

Selection rationale: 53 critical TMS cases in `skills/skill_executable` and two automated UI tests make this the heaviest
skills flow no published journey covers (006 runs a catalog skill but does not look back at it). Left out: deleting a run
from Run History and Share link of a run (C8). In the new app they would be NOT PRESENT for the same reason as step 1,
so they add no information. Also left out: auto-invocation by intent (017).
