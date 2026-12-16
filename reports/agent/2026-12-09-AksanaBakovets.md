> Published 2026-12-09 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-018, 019, 020 and 021 on demo.elitea.ai (2026-12-15)

Scope: can a team ship and fork a multi-agent team (UJ-AGENT-018), switch built-in modules per version and let the Builder module change an agent safely (UJ-AGENT-019), publish exactly the validated version of an agent with skills and a sub-pipeline (UJ-AGENT-020), and let AI draft the Project Context within the limit (UJ-AGENT-021) on the new platform (https://demo.elitea.ai, project 18)? Plan: `JOURNEYS-PLAN-R4.md`. Fixtures over the API; every verdict observed in the UI from a recorded run of the journey's spec.

QA: AksanaBakovets · 2026-12-15 · Build: Version 7.10.0 · Server 7.10 (J19), otherwise not exposed
Old app: walked 2026-12-11 to 2026-12-15 on dev.elitea.ai project 761 and team project 406. Old-app frames, control frames and videos are not published.

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J18 | UJ-AGENT-018 · Ship a multi-agent team: publish it with its sub-agent's skill, read it in Agent Hub, fork it more than once | **PASS with defects** | **Yes, with one gap.** Validation covers the team and its sub-agent (WARN only: no conversation starters); publishing works once the admin block is off; forking into another project twice makes two independent copies, each with its sub-agent, and renaming one leaves the other unchanged; a fork delegates to its sub-agent. But **a multi-line welcome message is shown with its line breaks collapsed**, so a 13-line welcome fits in 5 lines, is never clamped and never offers Show more (D21, Low; the old app clamps it, TMS 4120). A long single paragraph does get Show more (control). Also: the Fork dialog never offers the agent's own project and has no nested-agent / "Include skill" choice (parity differences). | `12151456` `KNOWN` |
| J19 | UJ-AGENT-019 · Built-in modules per version, seen working in the test chat, and the Builder module changing the agent safely | **PARTIAL** | **Mostly.** The 10 modules switch on and off, survive a reload and are kept per version; the Builder module appends a line to the instructions and loses nothing; the delete-version modal behaves as expected. Gaps: the Python sandbox switch can be saved although the deployment has no sandbox, so the run drops the tool (J19-D1, #3751); the stale-hash refusal (TMS 3104) is not proved by the UI. J19-D2 (#3752, Save stays disabled after an instructions-only edit) did not reproduce in the final run. | `12151303` KNOWN |
| J20 | UJ-AGENT-020 · Publish exactly what was checked: an agent with skills and a sub-pipeline reaches the catalog clean | **PARTIAL** | See the J20 section at the end of this report (its own verdict and defects D22-D26). | `12151500` KNOWN |
| J21 | UJ-AGENT-021 · Let AI draft the project brief within the limit, then rely on it everywhere | **PASS with defects** | **Mostly.** Build with AI drafts a brief with the given code phrase, within 2 500 characters. The saved brief reaches an existing chat, a new chat, an existing agent and a new agent, and a changed phrase replaces the old one in the same chat. A pipeline runs with the brief ON and OFF. The team project (admin) keeps its text, and a viewer sees no Build with AI or Save. Pasting 10 K characters stops at 2 500 without an error. **Build with AI on existing text ignores it**: a second request starts from scratch and loses the code phrase (D2, #3738). | `12151412` `KNOWN` |

## Evidence per journey

### J18 — UJ-AGENT-018 · Ship a multi-agent team: publish, read in Agent Hub, fork it more than once (verdict PASS with defects, 2026-12-11)

Spec `specs/j18-publish-team-refork.js`, run `12151456` (re-run 2026-12-15, clipped frames; earlier run `12112105`) → `KNOWN` (D21 reproduced; every untagged check passed) · result `evidence/j18.json` · control `specs/ctrl-j18-long-welcome.js` run `12112028` `PASS` · delegation control `specs/ctrl-j18-delegate.js`. Browser session `demo18` (a copy of the `demo` login state). Attempts: 9 runs; the retry cap was lifted by the user (FORCE=1) after fixture and expectation fixes (see Corrected along the way).
Fixtures (last run): sub-agent , forks in project 23 (Bugs & Features): 52 and 55, each with its own copy of the sub-agent.
Old app: walked 2026-12-11 ((old-app frame not published), DIFFERS: the sub-agent's skill never loads there).

- Step 0 → team, sub-agent and skill seeded on the Shared model GPT-5.6-Luna; the team shows its sub-agent under Tools (`evidence/j18-0.png`).
- Step 1 → ⋮ → Publish → Preparation → Continue → Validation: **WARN**, no critical issue, no model finding; the only warning is "no conversation starters" (`evidence/j18-1.png`, `evidence/j18-1-report.png`). The old validation labelled sub-agent findings with `[sub-agent: …]`; the new report has none, because there was nothing to find.
- Step 2 → Publish → the dialog closes and the version is listed (`evidence/j18-2.png`). Until the admin setting "Block Agent Publishing" was switched off (someone else did it between runs `12111852` and `12111906`) every run got "publishing is blocked on this deployment" and steps 3–4 were NOT RUN.
- Step 3 → Agent Hub listing of `QA5-team`: the 13-line welcome is shown **in full, as one paragraph with no Show more** (`evidence/j18-3.png`). Old app: clamped with Show more ((old-app frame not published)). **D21.**
- Step 4 → there is no Show more to press, so the expand/collapse cycle can't be tried on this welcome. The control (a 30-sentence single-paragraph welcome) does get Show more → the full text ending `CTRL-WELCOME-END-…` → Show less ((control frame not published), `…-2-expanded.png`).
- Step 5 → ⋮ → Fork opens "Fork parameters": PROJECT (Bugs & Features, QA TEAM), MAIN ENTITY, Type (`evidence/j18-5-dialog.png`). **Parity:** the agent's own project is never offered (`useForkTargetProjects.ts:20-23`, #954) and there are no nested-agent / "Include skill" options (old: both, (old-app frame not published)).
- Step 6 → fork into "Bugs & Features" twice: "A copy was created in the chosen project." both times; the second project lists two `QA5-team-…` agents and each has its own `QA5-team-child-…` (`evidence/j18-6.png`, `j18-6-fork1.png`, `j18-6-fork2.png`).
- Step 7 → the first fork renamed to `QA5-team-fork1-…`; the second keeps its name; asked "Who are you? Ask your sub-agent and report what it says." the reply carries a sub-agent marker and `Ref: TEAM-…` (`evidence/j18-7.png`). Which of `TCHILD` / `TSKILL` shows up varies between runs, so the spec accepts either; the old app never showed `TSKILL`.
- Control (delegation): the ORIGINAL team and the latest fork both list the sub-agent under Tools. The first control run answered without the sub-agent marker even in the original, so that was my fixture's soft wording ("delegate when asked"), not the fork. With J2's "orchestrator: delegate every question" wording the team delegates ((control frame not published), `…-2.png`).


### J19 — UJ-AGENT-019 · Built-in modules per version, and the Builder module changing the agent safely (verdict PARTIAL, 2026-12-15)

Spec `specs/j19-modules-builder.js`, run `12151303` -> `KNOWN` (J19-D1 reproduced, J19-D2 not reproduced; every untagged check passed) · result `evidence/j19.json`.
Earlier runs: 9 FAIL or KNOWN (shared browser session, spec fixes, a model-service outage); runs 4 to 10 used FORCE=1 (user, 2026-12-15). The earlier KNOWN run 12142207 is in `evidence/attempts/`.
Old app: walked 2026-12-14 ((old-app frame not published), DIFFERS). Decision 2 (user): the INTERNAL TOOLS grid in place of the Modules dropdown is a parity difference.
Build: Version 7.10.0 · Server 7.10. Frames use `cleanShots()` (no sidebar, name or other chats).

- Steps 0-2 -> 10 modules listed once; the Builder module is labelled "Elitea MCP Tools" (known: #3746); Skills Builder and Project Context Builder are extra; + Toolkit and + Agent open their lists (`evidence/j19-1.png`, `j19-2.png`).
- Steps 3-5 -> Save and Cancel become active; both modules stay on after Save and reload; Cancel then Discard leaves the editor for the Agents list, so the spec reopens the agent (`evidence/j19-3.png` to `j19-5.png`).
- Steps 6-7 -> Save As Version `mod-v2` keeps its own switch states; base keeps its own (`evidence/j19-6.png`, `j19-7.png`).
- Step 8 -> **J19-D1** (#3751): the Python sandbox switch is on and saved, but the reply says "Built-in capability pyodide ... is not available on this worker yet, so it was turned off"; no sandbox call. Control: Planner calls its tools in the same chat (`evidence/j19-8.png`, `j19-8-ctrl-planner.png`).
- Step 9 -> a toast appears after the copy click. One "Copy to clipboard" button replaces Copy markdown and Copy text (parity difference).
- Step 10 -> the Builder appends `Ref: MOD-2`: instructions read `Ref: MOD-1` + `Ref: MOD-2`. Needs the application and version ids in the prompt; without them the model refuses (`evidence/j19-10.png`).
- Step 11 -> **J19-D2** (#3752): Save stays disabled after an instructions-only edit in a second tab; intermittent (disabled in runs 12142207 and 12151115, enabled in 12150012 and 12151303). The reply reports the missing read as a conflict; TMS 3104 (a stale hash) is not proved by the UI and stays an API check (`evidence/j19-11.png`).
- Step 12 -> the delete modal asks for the version name; a click inside keeps it open, the overlay closes it; the default version cannot be deleted (`evidence/j19-12.png`).

Parity differences: grid instead of the Modules dropdown (TMS 4778, 4780-4782, 4786); one Copy button (4749); Discard leaves the page; delete asks for the typed name.
Defect numbering: this round already uses D1 and D2 for J2 (#3423, #3424). J19 keeps `D1` and `D2` as spec tags: read them as J19-D1 and J19-D2.
Test data left (project 18): QA5-mod-*, QA5-mod-diag-*, QA5-mod-ctl-* agents.


## J20 — UJ-AGENT-020: Publish exactly what was checked: an agent with skills and a sub-pipeline reaches the catalog clean (verdict PARTIAL, 2026-12-15)

Spec `specs/j20-publish-tree.js`, run `12151500` (re-run 2026-12-15, clipped frames; earlier run `12151116`) -> `KNOWN` (D22, D23, D24, D25, D26 reproduced; every untagged check passed) · result `evidence/j20.json`.
Earlier runs: 4 FAIL (the first was killed for low memory); the 5th ran with FORCE=1 (user, 2026-12-15) after the defects were tagged.
Controls: `specs/ctrl-j20-skills-only.js` run `12142205` FAIL, `specs/ctrl-j20-skills-split.js` run `12142222` FAIL (they isolate D26; they are not published).
Old app: walked 2026-12-14 ((old-app frame not published), DIFFERS). 0158 is not observable there (GPT-6-Luna is shared on dev).
Fixtures (run 12151116): main 471, sub-agent 470, sub-pipeline 473, toolkit 174, skills 49/50/51, no-notes agent 472, fork 102 (project 23, deleted by step 10). Both published copies unpublished.

- Step 0 -> the tree seeds; the agent shows the sub-agent, the sub-pipeline, 2 skills and the notes `NOTES-SHIP-20` (`evidence/j20-0.png`). All 4 models of demo 18 are shared, so the project-only model is set over the API (fixture edit).
- Step 1 -> private model on the main agent: Publish refused, "model is not shared and cannot be used in published agents"; no model name (`evidence/j20-1-report.png`). **D22** (#3755).
- Step 2 -> private model on the sub-agent: refused with the same text and no sub-agent name; the validator's own answer has `sub-agent: QA5-ship-child-...` (`evidence/j20-2-report.png`). **D22**.
- Step 3 -> clean tree: WARN; nothing names the sub-pipeline or its TODO (0165) (`evidence/j20-3-report.png`).
- Step 4 -> skill C attached in a second tab; the stale Publish closes the dialog with no refusal and the agent is in the catalog (`evidence/j20-4-answer.png`). Old: "Agent was modified since validation" ((old-app frame not published)). **D23** (#3753); cause `publish_validation_token.go:125-150`.
- Step 5 -> the catalog lists the agent and no skill items (3801). The catalog chat answers without any skill token; the editor chat control fails ("incomplete or invalid response"). **D26** (#3757); controls isolate the skills.
- Step 6 -> export has no pipeline and no `FAKE-SECRET-20` (5008); no editor notes (`evidence/j20-6.png`). **D24** (#3754) — but the old app also exports no notes ((old-app frame not published), old bug): see the user call below.
- Step 7 -> Fork parameters show no Editor notes section (`evidence/j20-7-dialog.png`); old shows an EDITOR NOTES section (empty). **D25** (#3756).
- Step 8 -> the fork keeps the notes, no secret on the copied toolkit (3762, 5008-6). Step 9 -> an agent without notes exports with no error (3759). Step 10 -> catalog clean.

User call: D24 (#3754) matches the old app (no notes in the public export); the issue text says the old app was not walked, which is now wrong. Decide: keep, correct the text, or close.


### J21 — UJ-AGENT-021 · AI-drafted Project Context (verdict KNOWN, 2026-12-15)

Spec `specs/j21-project-context-ai.js` · result `evidence/j21.json` · repro `./run.sh 21`. Run `12151412`. Frames are clipped to the page area. Old app: walked 2026-12-14 on dev.elitea.ai 761 and team project 406, and 2026-12-15 for step 8.
Fixtures (run `12151412`): agents `QA5-pc-old-12151412`, `QA5-pc-new-12151412`, pipeline `QA5-pc-pipe-12151412`, one chat created before the brief.

- Step 1 → the draft has `amber falcon` and fits the limit; after Apply the editor holds it (`evidence/j21-1.png`, `j21-1-draft.png`).
- Step 2 → a request for a very long brief gives a draft of at most 2 500 characters, or an error naming the limit; the saved text stays unchanged (`evidence/j21-2.png`). The old app shortens silently too.
- Step 3 → **D2** (#3738): the second request returns a draft without `amber falcon`; the dialog offers Replace and Append, but the draft never uses the saved text (`evidence/j21-3.png`, `j21-3-result.png`).
- Step 4 → three Editor ↔ Preview switches keep the text; it survives Save and reload, switch ON (`evidence/j21-4.png`).
- Steps 5–6 → the earlier chat, a new chat, the existing agent and a new agent all reply `amber falcon` (`evidence/j21-5.png`, `j21-6.png`).
- Step 7 → after the change to `cobalt otter` the same chat replies `cobalt otter`, no `amber falcon` (`evidence/j21-7.png`).
- Step 8 → the Project Context Builder module is offered; asked from chat it answers with text, and the stored Project Context stays unchanged, as in the old app (`evidence/j21-8.png`).
- Step 9 → the pipeline runs with the brief ON and OFF and keeps the capitals of its marker (`evidence/j21-9.png`).
- Step 10 → team project 23 (admin) keeps its text after reload; viewer project 21 shows "Still no Project Context", no Build with AI, no Save (`evidence/j21-10.png`, `j21-10-viewer.png`).
- Step 11 → a 10 K paste stops at 2 500 characters, no error (`evidence/j21-11.png`). Step 12 → the Project Context of projects 18 and 23 is restored.
- Control (TMS 3235): not run as a separate spec; step 7 types the new phrase by hand and it reaches the chat, as the AI draft of step 1 does.
Corrected along the way: step 2 expected the TMS 3244 error, but the old app shortens silently, so the check accepts an error or a draft of at most 2 500. Step 8 first demanded that the Builder saves; the old app saves nothing in this flow. Step 10 used project 25, which the account cannot open on demo (user decision 2026-12-14: team project 23 and viewer project 21).
Test data left (project 18): `QA5-pc-*` agents and pipelines for runs 12141859–12151412, and their chats.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D21 | **Low** | **A multi-line welcome message is shown in the Agent Hub with its line breaks collapsed, so it is never clamped and never offers "Show more".** A 13-line welcome (12 short lines + a closing line) renders as one 5-line paragraph. The old app clamps it at 8 lines and shows Show more (TMS 4120, (old-app frame not published)); a long single-paragraph welcome does get Show more here (control run `12112028`). Cause: the clamped text has no `white-space: pre-wrap` (`AgentWelcomeMessage.tsx`, `styles.text`; only `textExpanded` has it), so the clamp counts wrapped lines, not newlines; once expanded the lines come back and the text jumps. Repro 6/6 (`12111954`, `12112002`, `12112031`, `12112037`, `12112045`, `12112105`). Not filed. | `evidence/j18-3-listing.png`, `evidence/j18-3.png`; control (control frame not published) |
| D22–D26 | see the J20 section above | Publish validation and export/fork gaps of UJ-AGENT-020 (#3753–#3757). | `evidence/j20.json` |
| J19-D1, J19-D2 | see the J19 section above | Python sandbox switch saved without a sandbox (#3751); Save disabled after an instructions-only edit (#3752). | `evidence/j19.json` |
| D2 | **Medium** · [#3738](https://github.com/elitea-ng/elitea-platform/issues/3738) | **Build with AI on existing text drafts from scratch.** The dialog sends only `user_description` (`GenerateProjectContextModal.tsx:110`); the server can refine saved text through `current_project_background` (`drafts.go:536-541`), but the web app never sends it. Reproduced in every run of this round. | `evidence/j21-3.png`, `j21-3-result.png`, `j21.json` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh <N>` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|
| 18 | `specs/j18-publish-team-refork.js` | a shared model, a second project to fork into | D21 | `12151456` KNOWN |
| 19 | `specs/j19-modules-builder.js` | a chat model, edit rights on agents | J19-D1 | `12151303` KNOWN |
| 20 | `specs/j20-publish-tree.js` | shared and project-only models, a second project | D22, D23, D24, D25, D26 | `12151500` KNOWN |
| 21 | `specs/j21-project-context-ai.js` | a chat model, Project Context rights in the project and a team project, a Viewer project | D2 | `12151412` KNOWN |

## Open user call

- D24 (#3754): the export without editor notes matches the old app; the issue text says the old app was not walked, which is now wrong. Decide: keep, correct the text, or close.

## Test data left on https://demo.elitea.ai project 18

`QA5-team-*`, `QA5-mod-*`, `QA5-ship-*` and `QA5-pc-*` agents, pipelines and skills of the runs of this report, and their chats (forks in project 23).
