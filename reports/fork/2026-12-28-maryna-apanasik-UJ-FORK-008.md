# UJ-FORK-008 — What travels with a fork: round report 2026-12-28 (maryna-apanasik)

Journey: [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) · env: demo.elitea.ai (project `<RUN_PID>`, the QA's private project; the account has no second project) · old app: dev.elitea.ai 2.0.8 (private project and "Bugs & Features" as fork target) · build: not exposed in the UI · code read at elitea-platform main 948ad1b8c.

## Verdict

**NG: NOT RUN as a verdict.** The spec used its three runs (1 + 2 retries) on harness and spec setup problems before any product check ran:
run 1 and 2 crashed on a native file chooser that blocks playwright-cli (Avatar upload), run 3 on a "leave page?" dialog left by my own
interactive probe. `run.sh` refuses a fourth run; lifting the cap needs the user's `FORCE=1`. The spec is fixed (hidden-input upload, dialog accept) and
`RUN_PID=<RUN_PID> ./run.sh UJ-FORK-008` needs one run. The table is what I saw with interactive `./pw` on fresh fixtures (not a verdict).

| Step | Result by hand on NG | Dev |
|---|---|---|
| 1 source: starters, notes, avatar upload | 8 starters, notes, avatar saved. No Auto-discovery switch (D1) | 4/4 starters, notes, switch OFF |
| 2 Fork dialog | name, type, editor notes | same plus details |
| 3 Fork | notice "A copy was created…", stays on the source (D2) | "Fork Complete", Got it opens the fork |
| 4 starters/notes/welcome on the fork | all kept, in order | all kept |
| 5 model | fork keeps the missing model name (API read); the editor displays the project default | first model of the list |
| 6 Auto-discovery | no switch on source or fork (D1) | OFF kept |
| 7 avatar | Still travelled | not applicable (icon only) |
| 8 fork answers | NOT RUN: project usage budget used up (NG), composer covered (old) | NOT RUN |
| 9 notes A → B → C | C carries B's notes, A unchanged. Fork dialog right after Save shows A's notes (D3) | kept |

## Defects (seen by hand, not filed)

| ID | Severity | What | Evidence |
|---|---|---|---|
| D1 | Medium | The agent editor has no Auto-discovery switch and the fork data has no `discovery_off`; old shows an OFF switch under General that survives the fork (TMS 5721) | `fork-j8/notes/man-4-fork-top.png`, old `old/j8-1-source.png`, `old/j8-8-chat-C.png` |
| D2 | Low | After Fork the app stays on the source; NG docs and the old app open the copy | `fork-j8/notes/man-3-after-fork.png`, old `old/j8-4-fork-opened.png` |
| D3 | Low | The Fork dialog's Editor notes preview shows the notes as loaded, not as just saved, until reload (TMS 3767 step 21). Control: after a reload it shows the saved notes; the fork itself is right | `fork-j8/notes/man-7-dialogB.png`, `man-8-dialogB-fresh.png` |
| ? | Medium (unverified) | A fork of an agent on a missing model keeps the missing model name (only `model_project_id` changes), the NG docs promise a fallback; the editor hides it by showing the default. The run could not show the consequence (budget) | API read of both versions |

## Not covered / not run

- Model missing in the target: arranged with a model name that no project lists; a real second project with another model list needs admin rights.
- Starters above the limit: the old limit (4) cannot be exceeded without an admin; Save As Version, Public fork, restore of the limit not run.
- Fork answers (step 8) blocked by the usage budget on both apps. Avatar on old: not applicable.
- Seen once on a probe fork: a "Forked from <unrelated QA5 listing>" banner and "Listing withdrawn / version yanked" notices on a fork of a never-published agent (`origin_listing_*` in meta, version id 96); not repeated on later forks (version ids > 100), probably an id collision.

## Test data

Created and deleted by id: NG project `<RUN_PID>`: five `qa5-fk8-*` agents (source, forks, leftovers of the crashed runs); old: source in the private project and two forks. Nothing left.

## Skill feedback

| Phase / step | Friction | Change → file | Status |
|---|---|---|---|
| verify | A hidden-input file upload whose Upload button opens a native chooser crashed the spec twice (modal state "File chooser" blocks every later `./pw` call; `page.once('filechooser')` did not help). Working recipe: in the page replace `HTMLInputElement.prototype.click` for `type=file`, click the app's Upload button (it sets the slot), then `setInputFiles({name,mimeType,buffer})` on the hidden input | `ui-gotchas.md` (file chooser) | open |
| verify | A dirty editor page left by an interactive `./pw` probe turns the spec's first `goto` into a `beforeunload` modal that crashes the run: add `page.on('dialog', d => d.accept())` to specs with editors, and leave the page clean after probes | `harness/templates/spec.js`, `ui-gotchas.md` | open |
| verify | Every crash counts toward the 3-run cap, including crashes before any step ran; a crash with no step results could be a separate counter | `verdict-rules.md`, `run.sh` | open |
| journeys | Old limit of conversation starters is 4 here (400 on create and save), TMS 4846 assumes 3 and an over-limit source; over-limit needs an admin to lower the limit after creation | `old-app-exploration.md` | open |
| journeys | Old fork list excludes the own project; NG fork dialog preselects it. A spec without a second project must say so; `SPEC_VARS` carries `TARGET` / `TARGET_PID` | `ng-api.md` | open |
| journeys | Old API response bodies contain the author's e-mail: never copy a response into text | `old-app-exploration.md` | open |
| verify | Demo/dev usage budget exhausted (NG "usage budget used up", old 91 % banner): chat steps cannot run; plan a NOT RUN with a reason | `verdict-rules.md` | open |
