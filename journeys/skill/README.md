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

## Why these journeys (round 2026-12-01, aliaksandr-valadzko)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 15, 2026-12-01.
Old app walked on dev.elitea.ai project 564 (build 2.0.8, headless PAT session), same markers as the new app.

Business value of skills: *write a focused instruction set once, version it, and reuse it across many agents and chats,
so one edit improves every consumer.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Author & prove a skill**: write it with valid name rules and prove it works before giving it to anyone | Skills → Add → New Skill; Test skill panel | ELITEA-2430, 4275, 4635; `test_skill_editor_test_button_execution.py` | `/skills/create`; **Test skill** → `Try:` chat |
| J2 | **Reuse across agents, single source of truth**: attach one skill to two agents, use it, edit once → both change | Agent → Skills `+ Skill`; Test Agent; `~` mention; skill editor Save | ELITEA-1735, 1736, 1791, 4155; `test_agent_instructions_tilde_mention.py` | Agent → Skills `+ Skill`; agent chat; `~` picker |
| J3 | **Evolve safely with versions**: make v2, compare, keep agent A on v2 while agent B stays on base | Save As Version; card `base ⌄` → Versions → v2 | ELITEA-3289–3352, 2437, 1789; `test_skill_agent_version_selector.py`, `test_skill_version_set_default.py` | version dropdown, New version, Compare, Set default; card version switch (promised by ng docs) |
| J4 | **Use a skill in chat without an agent** | Chat → `+` → Skills → participant chip (Switch Skill, version selector) | ELITEA-4263–4273; `test_chat_add_skill_participant_plus_menu.py`, `test_chat_tilde_mention_skill_without_agent.py` | model chat → pin skill / `~` picker |
| J5 | **Share & distribute**: export → import elsewhere; publish → Marketplace → attach in another agent → unpublish | ⋮ Export; Add → Import from file; ⋮ Publish | ELITEA-2438, 3749, 2602, 4194; `test_skill_export_import.py` | ⋮ Export; List tab Import; Publish → `/marketplace`; Fork |

Selection rationale: J1–J5 cover the value sentence (write → prove → reuse → version → distribute) and the heaviest
critical/high TMS areas (versions 17+, attach/limits 15, chat participant 6, run/test). Left out: Run History and per-run
analytics (no equivalent by design — new "Try" chat, FEATURE §6), Generate/Edit with AI (LLM-draft quality is hard to
assert; touched only as a control presence), folders + folder permissions and the Trusted Publishers admin setting
(need a second user / admin, shared settings), icons, chat templates.
