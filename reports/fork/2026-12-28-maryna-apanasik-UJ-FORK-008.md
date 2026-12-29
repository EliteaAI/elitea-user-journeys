# UJ-FORK-008 — What travels with a fork: round report 2026-12-28 (maryna-apanasik)

Journey: [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) · env: demo.elitea.ai (project `<RUN_PID>`, the QA's private project; the account has no second project) · old app: dev.elitea.ai 2.0.8 (private project and "Bugs & Features" as fork target) · build: not exposed in the UI · code read at elitea-platform main 948ad1b8c.

Filed: 2026-12-29: D1 [#4955](https://github.com/elitea-ng/elitea-platform/issues/4955) (open) · D3 [#4956](https://github.com/elitea-ng/elitea-platform/issues/4956) (open) · D2 is [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) (filed from UJ-FORK-001) · the model finding is not filed (unverified)

## Summary

- **Status:** Partial
- **Completion:** 9 of 10 steps executed (90 %) · 1 of 10 not run (10 %: step 8, fork answers, usage budget used up) · 5 of 10 steps passed with no defect or as info (50 %), steps 1, 3, 6, 9 hit defects (run `12281049`, `FORCE=1` after three harness/setup crashes)
- **Defects found:**
  - [Major] D1: the agent editor has no Auto-discovery switch and the fork data has no `discovery_off`. Old app: an OFF switch under General that survives the fork (TMS 5721). Steps 1 and 6. Evidence: `fork-j8/notes/man-4-fork-top.png`, old `old/j8-1-source.png`, `old/j8-8-chat-C.png`. Filed as [#4955](https://github.com/elitea-ng/elitea-platform/issues/4955) (open).
  - [Major] (unverified): a fork of an agent on a missing model keeps the missing model name (only `model_project_id` changes), while the NG docs promise a fallback; the editor hides this by showing the default. Step 5. Evidence: API read of both versions. The consequence was not shown (budget).
  - [Minor] D2: after Fork the app stays on the source; NG docs and the old app open the copy. Step 3. Evidence: `fork-j8/notes/man-3-after-fork.png`, old `old/j8-4-fork-opened.png`. Same as [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951).
  - [Minor] D3: the Fork dialog's Editor notes preview shows the notes as loaded, not as just saved, until a reload (TMS 3767 step 21). The fork itself is right. Step 9. Evidence: `fork-j8/notes/man-7-dialogB.png`, `man-8-dialogB-fresh.png`. Filed as [#4956](https://github.com/elitea-ng/elitea-platform/issues/4956) (open).
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** Medium. D1–D3 are seen in the UI. But the missing-model case was set up with a model name that no project lists (not a real second project with another model list), the model finding is from the API only, and the fork's answers (step 8) were not seen.
- **Reason for Partial:** starters, welcome message, Editor notes, avatar and the A → B → C notes chain all travel with the fork, so it is not a Fail. It is not a Pass because Auto-discovery is missing (D1), the user is not taken to the copy (D2), the dialog preview is stale (D3), the model fallback is unproven, and step 8 was blocked.

## Verdict

| # | Journey | Verdict | Run | Notes |
|---|---|---|---|---|
| J8 | What travels with a fork (UJ-FORK-008) | **PARTIAL** · run KNOWN (D1, D2, D3 reproduce; step 8 not run) | `12281049` | old app WORKS |

**NG run: KNOWN** (run `12281049`, project `<RUN_PID>`): steps 0, 2, 4, 5, 7 pass or are info, step 8 not run (usage budget); D1 (steps 1, 6), D2 (step 3) and D3 (step 9) reproduce. Journey verdict **PARTIAL**.
The first three runs of the spec crashed on harness and setup problems before any product check ran (two on the native file chooser behind the
Avatar upload, one on a leave-page dialog left by my own probe); the fourth is a `FORCE=1` run the user approved.

| Step | NG (run 12281049) | Dev |
|---|---|---|
| 1 source: starters, notes, avatar upload | 8 starters, notes, avatar "Own file" saved; no Auto-discovery switch (D1) | 4/4 starters, notes, switch OFF |
| 2 Fork dialog | name, type, editor notes | same plus details |
| 3 Fork | notice "A copy was created…", stays on the source (D2) | "Fork Complete", Got it opens the fork |
| 4 starters/notes/welcome | all kept, in order, no wrong banner | all kept |
| 5 model | editor shows the project default (GPT-5.6-Terra); stored name stays the missing model (API read, info) | first model of the list |
| 6 Auto-discovery | no switch on the fork (D1) | OFF kept |
| 7 avatar | Still travelled ("Own file") | not applicable |
| 8 fork answers | NOT RUN: usage budget used up | NOT RUN |
| 9 notes A → B → C | C carries B's notes, A unchanged; dialog right after Save shows A's notes (D3) | kept |

## Defects

| ID | Severity | What | Evidence |
|---|---|---|---|
| D1 | Medium | The agent editor has no Auto-discovery switch and the fork data has no `discovery_off`; old shows an OFF switch under General that survives the fork (TMS 5721) | `fork-j8/notes/man-4-fork-top.png`, old `old/j8-1-source.png`, `old/j8-8-chat-C.png` · [#4955](https://github.com/elitea-ng/elitea-platform/issues/4955) (open) |
| D2 | Low | After Fork the app stays on the source; NG docs and the old app open the copy | `fork-j8/notes/man-3-after-fork.png`, old `old/j8-4-fork-opened.png` · [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| D3 | Low | The Fork dialog's Editor notes preview shows the notes as loaded, not as just saved, until reload (TMS 3767 step 21). Control: after a reload it shows the saved notes; the fork itself is right | `fork-j8/notes/man-7-dialogB.png`, `man-8-dialogB-fresh.png` · [#4956](https://github.com/elitea-ng/elitea-platform/issues/4956) (open) |
| ? | Medium (unverified) | A fork of an agent on a missing model keeps the missing model name (only `model_project_id` changes), the NG docs promise a fallback; the editor hides it by showing the default. The run could not show the consequence (budget) | API read of both versions |

## Not covered / not run

- Model missing in the target: arranged with a model name that no project lists; a real second project with another model list needs admin rights.
- Starters above the limit: the old limit (4) cannot be exceeded without an admin; Save As Version, Public fork, restore of the limit not run.
- Fork answers (step 8) blocked by the usage budget on both apps. Avatar on old: not applicable.
- Seen once on a probe fork: a "Forked from <unrelated QA5 listing>" banner and "Listing withdrawn / version yanked" notices on a fork of a never-published agent (`origin_listing_*` in meta, version id 96); not repeated on later forks (version ids > 100), probably an id collision.

## Test data

Created and deleted by id: NG project `<RUN_PID>`: eight `qa5-fk8-*` agents over the round (sources, forks, leftovers of the crashed runs; the last run's three: source and two forks); old: source in the private project and two forks. Nothing left.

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
