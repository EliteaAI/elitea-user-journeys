> Published 2026-12-04 by maryna-apanasik. `old/…` below are the round's local files; the old-app screenshots are in the
> Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill) as `old-UJ-SKILL-009-*.png`.
> The latest run is in [`evidence/skill/UJ-SKILL-009.md`](../../evidence/skill/UJ-SKILL-009.md) (screenshots inline); `evidence/j4-…` below are its local names.

# skills — user journey UJ-SKILL-009 on dev.elitea.ai and demo.elitea.ai (2026-12-04)

Scope: one journey, **UJ-SKILL-009 Find and organize a growing skill library** (round J4). It documents what the old
ELITEA app (dev.elitea.ai, build 2.0.8) does from the user's point of view, and gives a spec that replays the same
journey in Elitea NG (demo.elitea.ai) in any QA's project (`RUN_PID`). UJ-SKILL-001…005 are from round 2026-12-01.
Journey and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.

QA: maryna-apanasik · started 2026-12-04 · old app walked 2026-12-04 (personal dev project, headless PAT session) ·
spec run 2026-12-04 on demo.elitea.ai (QA's own project, `RUN_PID`) · Build: not exposed (the new app shows no version) · Filed: nothing

## Verdicts

| # | Journey | Old app | NG verdict | Run |
|---|---|---|---|---|
| J4 | Find and organize a growing skill library (UJ-SKILL-009) | **DIFFERS** (works end to end; search needs Enter, Remove from folder is not where the docs say) | **PARTIAL**: search, tags (AND), folders, Pinned group and table view work; only **Share / Copy link** is missing (D6, Low) | `KNOWN` · run `12041235` · `evidence/j4-KNOWN.webm` |

## Old app walk (dev.elitea.ai)

Fixtures: skills `qa5-lib-1…4` (1 = oldest; tags 1 `qa5red`, 2 `qa5blue`, 3 both, 4 none), folder `qa5-folder-0412`.

- Step 1: typing `qa5-lib-2` in **Search skills** changes nothing; **Enter** narrows the list to it; **Clear search** (✕) lists all 4 (`old/j4-1.png`, `old/j4-1-cleared.png`).
- Step 2: **Show filters** → Tags: `qa5red` → skills 1, 3; + `qa5blue` → skill 3 (AND); deselecting both → 4 (`old/j4-2-red.png`, `old/j4-2.png`).
- Step 3: Folders → **Create folder** → "Folder Name" → **Save**; the card's folder icon (**Move to folder**) opens Create Folder + the folder list; the folder count turns (1); opening it lists only skill 1, address `?folder=<id>`, a **Close folder** button (`old/j4-3-menu.png`, `old/j4-3.png`).
- Step 4: **Remove from folder** is in the same folder-icon menu; the folder view is blank (no empty-state text), the folder stays as (0); **Close folder** → 4 (`old/j4-4.png`).
- Step 5: **Pin to top** on the last card moves it to the **top**, the button reads **Unpin from top**; no Pinned group (`old/j4-5.png`).
- Step 6: **Table view**: Name & Description, Authors, Created, Actions; 4 rows; no Folder column (`old/j4-6.png`).
- Step 7: the skill page's ⋮ has **Share** twice, under VERSION and under SKILL; SKILL → **Share** → toast "The link has been copied to the clipboard." (`old/j4-7-menu.png`, `old/j4-7.png`).

## New app run (demo.elitea.ai)

Spec `specs/skill/journeys/UJ-SKILL-009-organize-library.js` (`./run.sh UJ-SKILL-009` from `specs/skill/`), run `12041235` → **KNOWN**
(22 checks, only the D6-tagged one failed; no server errors), video `evidence/j4-KNOWN.webm`, result `evidence/j4.json`. Attempts: 1.

- Step 0: 4 skills seeded over the API, all 4 listed (`evidence/j4-0.png`).
- Step 1: the list narrows to `qa5-lib-2-…` **as you type**, no Enter (`evidence/j4-1.png`). Old app: only after Enter. Better, not a defect.
- Step 2: red → skills 1, 3; red + blue → skill 3 (AND); cleared → 4 (`evidence/j4-2-red.png`, `evidence/j4-2.png`). Same as the old app.
- Step 3: **New folder** → "Folder name" → **Create**; card **Move to folder** → the folder; the folder shows only skill 1; address `?entity_folder=…` (`evidence/j4-3.png`). Old app: `?folder=<id>` and **Close folder**.
- Step 4: **Remove from folder** in the same menu → the folder view says "No skills yet"; **All** → 4; the empty folder stays (`evidence/j4-4.png`). Old app: blank view.
- Step 5: **Pin** → the card shows **Unpin**; the **Pinned** group lists only skill 1; in All the card **stays last** (4 of 4) (`evidence/j4-5.png`). Old app: the card moved to the top, no Pinned group.
- Step 6: **Table view**: Name & Description, Authors, Created, **Folder**, Actions; 4 rows (`evidence/j4-6.png`). Old app: no Folder column.
- Step 7: the skill page header has New version, Discard, Save, Test skill, Publish, Export, Delete, Edit with AI, Icon, and **no Share / Copy link** (`evidence/j4-7.png`) → **known D6: reproduced**. Old app: SKILL ⋮ → Share → "The link has been copied to the clipboard." (`old/j4-7.png`).
- Control for D6: the spec opens the skill by its page address in step 7, so the link a user would share works. Toolkits ship **Copy link** (`apps/elitea-web/src/pages/toolkits/lib/useToolkitHeaderActions.ts:80`); the skill editor header has no equivalent. The gap is the skill editor, not the platform.
- Cleanup: the run's 4 skills and its folder were deleted at the end of the run.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D6 | Low | **A skill has no Share / Copy link action.** 1/1 runs. Control: the skill's page address opens it; toolkits have Copy link. Old app: SKILL ⋮ → Share with a "copied" toast; TMS ELITEA-2439, 4331; auto `test_skill_copy_link.py`. Neither the new skill docs nor the header mention it. Impact: to hand a skill to someone the user copies the address bar by hand (workaround). | `./run.sh UJ-SKILL-009` (step 7, check tagged D6); `evidence/j4-7.png`, `evidence/j4-KNOWN.webm`; old `old/j4-7.png` |

## Parity differences (by design / new docs, not defects; confirmed by the run)

- Search filters **as you type** (old: after Enter).
- **Pin** adds the skill to a private **Pinned** group and leaves the card where it is (old: the card moves to the top); new docs `how-tos/entity-management/organizing-entities.mdx`.
- The table view has a new **Folder** column.
- The open folder is kept as `?entity_folder=` and **All** closes it (old: `?folder=` and **Close folder**); an emptied folder says "No skills yet" (old: blank).

## Docs vs old app (observed)

- Old docs: "⋮ → Remove from Folder"; old app: **Remove from folder** in the card's folder-icon menu.
- Old docs: "click X to close the folder view"; old app: a **Close folder** button.
- Old TMS ELITEA-3751 does not say when search applies; old app: only after Enter.

## Repro

| ID | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| UJ-SKILL-009 | `specs/skill/journeys/UJ-SKILL-009-organize-library.js` | 0–7 | a team or personal project (skills + folders), English UI | D6 (step 7) | `12041235` `KNOWN` |

## Test data left

- Old app (dev.elitea.ai, the QA's personal project): skills `qa5-lib-1…4` (skill 1 pinned), folders `qa5-folder-0412` and `qa5-folder-old` (both empty).
- New app: none from this run (the spec deleted its 4 skills and its folder). Earlier leftovers in the QA's demo project: skills `qa5-lib-*-12031350` and empty folders `qa5-folder-12031350`, `qa5-folder-12031347`, `qa5-folder-diag` (2026-12-03 session).

## Skill feedback

| # | Skill / step | What happened | Type | Change → file | Status |
|---|---|---|---|---|---|
| F1 | journeys §2 | The dev PAT was in `~/.claude/settings.json` (`ANTHROPIC_AUTH_TOKEN`), not in `~/.elitea_dev_token`; `OLD_PID` was unset; `GET /api/v2/auth/user/` returns `personal_project_id` | fact | old-app-exploration.md §Tools | open |
| F2 | journeys §3 | Old Skills search applies only on Enter; Ctrl+A + Backspace does not clear it, use **Clear search**; the skill ⋮ is `skill-controls-menu-button` (no accessible name) | gotcha | old-app-exploration.md §Old UI facts | open |
| F3 | publish | `publish.py` rebuilds the whole `specs/<area>/` from the round folder, so adding one journey to an area with others' journeys would delete their specs; the files were added by hand | tool | publish.py | open |
| F4 | verify §2 | On Windows (Git Bash) `run.sh` passes a `/c/…` path to node, which writes step PNGs outside `evidence/` ; fixed in the round's `run.sh` (`OUT` via `pwd -W`) before this run, not yet in `specs/skill/run.sh` | tool | `_shared/harness/run.sh`, `specs/skill/run.sh` | open |
| F5 | verify §2 | The run left a second video `evidence/j4-1.webm` next to `j4-KNOWN.webm`; not published | tool | `run.sh` (video naming) | open |
