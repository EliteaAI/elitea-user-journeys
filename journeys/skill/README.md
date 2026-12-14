# skill: user journeys

One file per journey (`UJ-SKILL-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-SKILL-001](UJ-SKILL-001-author-prove.md) | Author & prove a skill | 1 | WORKS | KNOWN | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-001-author-prove.js) | [evidence](../../evidence/skill/UJ-SKILL-001.md) | [history](../../history/skill/UJ-SKILL-001.md) | — |
| [UJ-SKILL-002](UJ-SKILL-002-reuse-agents.md) | Reuse across agents, single source of truth | 1 | WORKS | Corresponds to Old app | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-002-reuse-agents.js) | [evidence](../../evidence/skill/UJ-SKILL-002.md) | [history](../../history/skill/UJ-SKILL-002.md) | — |
| [UJ-SKILL-003](UJ-SKILL-003-versions.md) | Evolve safely with versions | 1 | WORKS | KNOWN | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-003-versions.js) | [evidence](../../evidence/skill/UJ-SKILL-003.md) | [history](../../history/skill/UJ-SKILL-003.md) | — |
| [UJ-SKILL-004](UJ-SKILL-004-model-chat-skill.md) | Use a skill in chat without an agent | 1 | WORKS | Corresponds to Old app | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-004-model-chat-skill.js) | [evidence](../../evidence/skill/UJ-SKILL-004.md) | [history](../../history/skill/UJ-SKILL-004.md) | — |
| [UJ-SKILL-005](UJ-SKILL-005-share.md) | Share & distribute | 1 | WORKS | Corresponds to Old app | 2026-12-01 11:16 UTC · aliaksandr-valadzko · round | [spec](../../specs/skill/journeys/UJ-SKILL-005-share.js) | [evidence](../../evidence/skill/UJ-SKILL-005.md) | [history](../../history/skill/UJ-SKILL-005.md) | — |
| [UJ-SKILL-006](UJ-SKILL-006-catalog-run.md) | Run a Catalog skill and keep talking | 1 | WORKS | KNOWN | 2026-12-08 06:50 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-006-catalog-run.js) | [evidence](../../evidence/skill/UJ-SKILL-006.md) | [history](../../history/skill/UJ-SKILL-006.md) | — |
| [UJ-SKILL-007](UJ-SKILL-007-look-back.md) | Look back at what a skill did | 1 | WORKS | KNOWN | 2026-12-09 13:19 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-007-look-back.js) | [evidence](../../evidence/skill/UJ-SKILL-007.md) | [history](../../history/skill/UJ-SKILL-007.md) | — |
| [UJ-SKILL-008](UJ-SKILL-008-build-with-ai.md) | Build a skill with AI and improve it with Edit with AI | 1 | WORKS | KNOWN | 2026-12-11 11:01 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-008-build-with-ai.js) | [evidence](../../evidence/skill/UJ-SKILL-008.md) | [history](../../history/skill/UJ-SKILL-008.md) | [#3480](https://github.com/elitea-ng/elitea-platform/issues/3480 "[BUG] Skills: Create new in the agent Skills picker opens a blank form and does not attach the new skill") P2<br>[#3481](https://github.com/elitea-ng/elitea-platform/issues/3481 "[BUG] Skills: Generate with AI keeps the old error below a successful draft") P3 |
| [UJ-SKILL-010](UJ-SKILL-010-skill-files.md) | Give a skill supporting files and a script | 1 | WORKS | KNOWN | 2026-12-10 11:01 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-010-skill-files.js) | [evidence](../../evidence/skill/UJ-SKILL-010.md) | [history](../../history/skill/UJ-SKILL-010.md) | [#3477](https://github.com/elitea-ng/elitea-platform/issues/3477 "[BUG] Skills: demo has no skill packages, ZIP import is refused and there is no Files tab") P2 |
| [UJ-SKILL-011](UJ-SKILL-011-run-settings.md) | Tune how a skill runs | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-11 11:36 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-011-run-settings.js) | [evidence](../../evidence/skill/UJ-SKILL-011.md) | [history](../../history/skill/UJ-SKILL-011.md) | — |
| [UJ-SKILL-009](UJ-SKILL-009-organize-library.md) | Find and organize a growing skill library | 2 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-04 08:56 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-009-organize-library.js) | [evidence](../../evidence/skill/UJ-SKILL-009.md) | [history](../../history/skill/UJ-SKILL-009.md) | — |
| [UJ-SKILL-012](UJ-SKILL-012-invocation-keys.md) | Decide who may invoke a skill | 2 | WORKS | KNOWN | 2026-12-14 07:30 UTC · maryna-apanasik · round | [spec](../../specs/skill/journeys/UJ-SKILL-012-invocation-keys.js) | [evidence](../../evidence/skill/UJ-SKILL-012.md) | [history](../../history/skill/UJ-SKILL-012.md) | — |

## Why these journeys (round 2026-12-09, maryna-apanasik)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project passed as `RUN_PID`, 2026-12-09.
**This round documents one journey, J10 = UJ-SKILL-010.** It runs in parallel with the rounds for 007 (`skills-j5/`,
sessions demo/old) and 008 (`skills-j8/`, demo8/old8), so it uses its own browser sessions `demo10`/`old10`.
UJ-SKILL-001…006 and 009 are published. The gap analysis that picked this journey is `../skills-gap/GAP.md`.

Business value: *a user packs the knowledge a skill needs (reference files) and the work it can do (a Python script)
into the skill itself, so any agent that uses the skill follows those files and runs the script, and the package
travels whole: export, import and new versions keep every file.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J10 | **Give a skill supporting files and a script**: import a skill ZIP with a reference file and a Python script, see the files on the skill, have an agent's reply follow the file and run the script (output file in the chat), export the package, keep the files in a new version | Skills → **Add** → **Import from file** (ZIP) → skill page **Files – N** tab / Files card; agent with the skill → chat; ⋮ → **Export**; **Save As Version** | ELITEA-4922, 4923, 4894 (regression), 4916–4920 (skill-packages), 4889, 4890; `test_skill_zip_package`, `test_skill_files_in_chat` | Skills → side panel **Import** (`.md,.zip,.skill`) → **Import skill** dialog "Included package files: N"; skill editor tab **Files (N)** (`skill-editor-tab-files`, rows `skill-file-row`, **View <path>**); agent chat; **Export**; **New version** — all from elitea-platform PR #3212 |

Selection rationale: GAP.md ranks 010 priority 1. Skill packages (EliteaAI/elitea_issues#7185, r-2.0.9) are the newest
large skill capability: 4 critical regression cases and 2 automated UI tests, and no published journey touches them.
The journey crosses skills, import/export, agents and chat, the script runtime and versions. Left out: fork to another
project and `.agent.zip` export/import (ELITEA-4924; needs a second project), publish/Discover (4918), the invalid-ZIP
refusal and size limits (4916), file editing menus and SKILL.md links (4894 steps 4–8), `.sh` and network blocking (4923 steps 5–6).
