> Published 2026-12-09 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-010 on demo.elitea.ai (2026-12-09)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 33, agent default model) deliver the business value of the
old ELITEA skills feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry unique marker lines (`-- FILES-RULE-1010 --`, `CALC-1010 SUM=<n>`) so the UI reply proves which file and script the product used.

QA: maryna-apanasik · started 2026-12-09 · Build: demo.elitea.ai as of 2026-12-09 (web bundle `index-C1X9R6tQ.js`; predates elitea-platform `e18cf81e` / PR #3212) · round scope: **J10 = UJ-SKILL-010 only**, run in parallel with rounds 007 (`skills-j5/`) and 008 (`skills-j8/`) on separate browser sessions `demo10`/`old10`
Filed: not yet

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J10 | Give a skill supporting files and a script (UJ-SKILL-010) | **FAIL** | No: the deployed build has no skill packages at all. Import refuses the ZIP ("Only .md files can be imported."), the skill page has no Files tab, and the files API is missing, so a skill can't carry a reference file or a script (D1). The code is on elitea-platform main (PR #3212) but not deployed | `12091737` `KNOWN` · `evidence/j10-KNOWN.webm` |

Old status: WORKS (dev.elitea.ai 2.0.8, `old/j10-*.png`).

## Evidence per journey

**J10. Give a skill supporting files and a script.** Spec `specs/j10-skill-files.js`, run `12091737` → `KNOWN` (D1 reproduced), video `evidence/j10-KNOWN.webm`, result `evidence/j10.json`
- Step 0 → agent `QA5-Files-Agent-12091737` (id 3) over the API; ZIP `qa5-files-12091737.zip` (1179 bytes: `SKILL.md`, `references/rules.md`, `scripts/calc.py`) built in the spec (`evidence/j10-0.png`).
- Step 1 → Skills → side panel **Import** → the ZIP: no dialog. The panel shows **"Only .md files can be imported."** (`evidence/j10-1.png`) → D1.
- Steps 2–8 (Files (2), open `rules.md`, attach to the agent, chat reply with `CALC-1010 SUM=5` + `-- FILES-RULE-1010 --`, `result.txt`, Export `.zip`, v2 with Files (2)) → not reachable without the imported skill. They are asserted as the correct result, tagged D1 (`evidence/j10-2.png` … `evidence/j10-8.png`), and will run for real once D1 is fixed. Their locators come from origin/main code (`skill-editor-tab-files`, `skill-file-row`, **View <path>**, `skill-version-name-input`) and have not been seen in a deployed UI yet.
- Control `ctrl-d1-md-import` (run 12091737) → **PASS**: (a) the same Import control with a `.md` skill opens the import dialog with its name (`evidence/ctrl-d1-md-import-0.png`), so Import works and only ZIP support is missing; (b) root-cause data: `GET /skill_files/…` of an existing skill → `404 {"error":"not found"}`, the same as an unknown route (`evidence/ctrl-d1-md-import.json`), so the backend has no package-file routes either.
- Attempts: 2. Try 1 (12091730) was KNOWN with the same result, but its step PNGs went to a stray `C:\c\…` folder (stale `run.sh`, F1). It is archived in `evidence/attempts/`. Try 2 (12091737) is KNOWN with every artifact.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **demo.elitea.ai has no skill packages: the ZIP import is refused with "Only .md files can be imported.", there is no Files tab, and there is no files API.** It reproduced 2/2 runs (2 fresh ZIPs) and in 1 interactive probe. Control: a `.md` import with the same button works (PASS), and `GET /skill_files/…` answers like an unknown route. Root cause: the deployed web build is older than elitea-platform `e18cf81e` (PR #3212, 2026-12-03, "add package files, ZIP/plugin import-export"). Before it, `apps/elitea-web/src/features/skills/ui/SkillImportButton.tsx:30` (`e18cf81e^`) rejected every non-`.md` file. On main (027bc175) the same file accepts `.md, .zip, .skill` (`:23`) and shows "Included package files: N" (`:107`), and `services/elitea-main/internal/api/router.go:4766` registers `/skill_files/…`. So this is a deployment gap, not broken code: **demo needs a redeploy from main**. Impact: none of the old app's skill-package flows (ELITEA-4916–4924: files, scripts in chat, ZIP round trip, files in versions/forks, `.agent.zip`) can be used or tested on demo. | `./run.sh 10` (step 1, check tagged D1; steps 2–8 tagged D1); `evidence/j10-1.png`, `evidence/j10-KNOWN.webm`; control `./run.sh ctrl-d1-md-import` → `evidence/ctrl-d1-md-import-0.png`, `evidence/ctrl-d1-md-import-PASS.webm`; old app `old/j10-1-preview.png`, `old/j10-4-reply.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 10 | `specs/j10-skill-files.js` | 0–8 | a default agent model; skill packages deployed (PR #3212) | D1 (step 1; steps 2–8 unreachable, tagged D1) | `12091737` `KNOWN` |
| ctrl | `specs/ctrl-d1-md-import.js` | 0–1 | nothing | — | `12091737` `PASS` |

## Parity differences (by design / docs, not defects)

- New docs drift: `menus/skills.mdx` (main 027bc175) says nothing about package files, ZIP import or scripts, though the code on main has them. The old docs/TMS (r-2.0.9, elitea_issues#7185) cover them.
- New runner contract differs from the old one, by design: the old runner writes to `./output` and reads `./inputs`; the new one uses `ELITEA_OUTPUT_DIR`/`ELITEA_INPUT_DIR` (`services/elitea-code-runner/src/skill_script_exec.rs`). A package written for the old runner's relative `output/` must check the variable. The journey's `calc.py` handles both.
- Old app, for the record: a skill added straight to a chat (plus menu → Skills, no agent) can't read its files or run its scripts ("I can't access the skill files…"). Through an agent it works. Not a new-app finding.

## Corrected along the way

- Old walk: the first chat put the skill straight into the chat and got no file tools. The journey now uses an agent with the skill attached, as TMS 4923 does.

## Test data left on https://demo.elitea.ai project 33

- None: agents `QA5-Files-Agent-12091730` (2) and `QA5-Files-Agent-12091737` (3) deleted. No skill was created (import refused; the control cancels its dialog).
- Old app (dev.elitea.ai project 824): skill `qa5-files-12091202` (9, versions base 10 + v2 12), agent `qa5-files-agent-12091202` (2), two chats. Left as the walk's evidence.

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | verify §2 / harness `run.sh` | Under Git Bash `OUT="$PWD"` is a `/c/…` path. The Windows browser wrote the step PNGs under `C:\c\…`, so the run had a video and JSON but no PNGs. The shared harness was fixed meanwhile (`pwd -W`, by the parallel round), but this round's copy was made before the fix | 3 calls + 1 re-run | tool | `_shared/harness/run.sh` already fixed (uncommitted). Re-run `init.sh` (or copy `run.sh`) in rounds started earlier the same day | applied |
| F2 | investigate §0 / `init.sh` | A second round of the same feature in parallel can't be scaffolded: `init.sh` always writes `demo-elitea/<feature>-j5/` with sessions `demo`/`old`, which the running round 007 owns. Workaround: `ELITEA_ROOT=<tmp>` with a pre-made `round.env` (`PW_SESSION=demo10`, `OLD_SESSION=old10`) + a copied `SOURCES.md`, then move the folder to `skills-j10/` (round 008 did the same by hand) | 4 calls | tool | `init.sh <feature> [pid] [base] --round <suffix>`: folder `<feature>-<suffix>`, sessions `demo<suffix>`/`old<suffix>` | open |
| F3 | journeys §3 (old walk) | In the old app, a skill added straight to a chat (plus menu → Skills) has no file or script tools. It answers "I can't access the skill files…". Skill packages work only through an agent with the skill attached | 6 calls (agent seeded + second chat) | fact | `_shared/references/old-app-exploration.md` gotchas | applied |
| F4 | journeys §3 (old walk) | Old chat plus menu: the submenu items (Agents/Skills…) have no names and their refs go stale after the menu is reopened. Snapshot right after opening, take the ref of `paragraph: Skills`, then click; the submenu has `Search skills...` and named menuitems | 4 calls | gotcha | `_shared/references/old-app-exploration.md` gotchas | applied |
| F5 | verify §1 | The journey's feature (PR #3212, 6 days on main) was not deployed on demo. It cost a probe series before the cause was clear. Cheap check: the new route answers `404 {"error":"not found"}`, exactly like a made-up route (a missing entity gives e.g. `{"error":"skill not found"}`), plus a UI string from before the PR | 5 calls | gotcha | `_shared/references/ng-api.md` (§Finding a new payload) | applied |
| F6 | verify §4 / `feedback.py collect` | The ROUNDS row key (feature, date, QA) and the FEEDBACK round key (`<feature> <date>`) are the same for parallel rounds of one feature started on the same day by one QA (008 `skills-j8/` and 010 `skills-j10/`). Each `collect` would have deleted the other round's rows | 3 calls; data loss avoided | tool | `_shared/scripts/feedback.py`: the folder now joins the key (`rnd` gets ` (<folder>)` when it isn't `<feature>-j5`; ROUNDS rows match on the Folder column too) | applied |
