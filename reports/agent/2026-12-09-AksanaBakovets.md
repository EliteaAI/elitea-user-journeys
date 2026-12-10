> Published 2026-12-09 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-002 and UJ-AGENT-003 on demo.elitea.ai (2026-12-09)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 18, model GPT-5.6-Terra) let a user
make one agent delegate work to a sub-agent and a sub-pipeline (UJ-AGENT-002), and evaluate an agent against a dataset and
read the run's cost and quality figures (UJ-AGENT-003), as the old ELITEA app (dev.elitea.ai) does?
Journey and sources: `JOURNEYS-PLAN.md` J2, `FEATURE.md`, `SOURCES.md`. Fixtures were created over the API; **every
verdict below was observed in the UI** and comes from a recorded run of `specs/j2-delegate-subagent.js` or `specs/j3-evaluate-analytics.js` (video, a
screenshot per step, JSON in `evidence/`). Fixtures carry a run-unique marker line (`Ref: DLG-PLAN-<run>`,
`Ref: DLG-PIPE-<run>`, `Ref: EVL-OK-<run>`), so a reply proves which entity produced it.

QA: AksanaBakovets · 2026-12-09 · Build: not exposed (code read at elitea-platform@fe5146ee0, 2026-12-07)
Old app: **not walked** for this journey; expectations come from the old docs, TMS and the old automation digest
(`elitea-testing-public/test-specs/agents/_surface.md`), cited per step.
Filed: elitea-ng/elitea-platform #3422 (D5), #3423 (D1), #3424 (D2), #3425 (D3), #3426 (D4)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J2 | UJ-AGENT-002 · Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline | **PASS with defects** | **Yes.** Attaching both and delegating to a **sub-agent** works end to end (with the new approval window). Delegating to a **sub-pipeline** also works (D2 re-test, run `12091442`); it fails only for a pipeline that pauses for a user reply, with a generic error and no reason (D2, Low). `/` mentions don't open (D1). Swarm Mode is blocked only after the click (D3). | `12092324` `KNOWN` (retest 2026-12-09; earlier `12091932`, `12091747`, `12091151`) · `evidence/j2-KNOWN.webm`; D2 re-test `12091442` · `evidence/ctrl-d2-llm-pipeline-3.png` |
| J3 | UJ-AGENT-003 · Prove quality: evaluate the agent and read the run's analytics | **PASS with defects** | **Yes.** A run against a 3-case dataset finishes, the scorecard shows the overall and per-case scores, the Consumption and Efficiency cards show run-scoped figures (830 tokens, 6 calls; latency p50/p95), and a control run with one wrong expectation drops to 66.67 and is compared with the first run (-33.3). A "This agent only" dimension is offered but refused at run start (D5, workaround: use a project-library dimension). No Analytics page with tabs (parity difference). | `12091535` `KNOWN` · `evidence/j3-KNOWN.webm` |

## Evidence per journey

**UJ-AGENT-002** — spec `specs/j2-delegate-subagent.js`; **retest run `12092324` → `KNOWN`** (D1, D2, D3 reproduced again, every other check passed; this is the published run). Earlier runs: `12091151`, `12091747`, `12091932` → `KNOWN`. Before `12092324`, try `12092303` failed at step 0 because the spec read only the first 50 toolkits and project 18 now holds 74; the spec now filters by `type=github`, video `evidence/j2-KNOWN.webm`, result `evidence/j2.json`
- Step 0 → planner agent (+1 GitHub toolkit), summarizer pipeline (printer node), parent agent, Swarm Mode agent created (`evidence/j2-0.png`).
- Step 1 → the Tools section shows **Toolkit / MCP / Agent / Pipeline** quick-add buttons, all enabled on the saved agent; same as the old app [tms 0046, auto 4793] (`evidence/j2-1.png`, `j2-1-tools.png`).
- Step 2 → **Agent** → search → the planner is listed; picking it opens the approval window "What … will be able to use"; **Approve and attach** → card shown, row "Delegation approved" (`evidence/j2-2-menu.png`, `j2-2-dialog.png`, `j2-2.png`).
- Step 2b → **Pipeline** → search → pick → the summarizer card is shown. The dropdown stays open after the pick (Low, D4) (`evidence/j2-2b.png`).
- Step 3 → typing `/` in Instructions opens **no list** (D1, 3/3 runs) (`evidence/j2-3.png`).
- Step 4 → instruction line typed by name (workaround for D1), Save → after reload the line and both cards remain (`evidence/j2-4.png`).
- Step 5 → test chat "Plan a 3-step product launch. Use the planner." → a 3-step plan ending with `Ref: DLG-PLAN-12091151`, the marker only the sub-agent's instructions hold (`evidence/j2-5.png`, `j2-5-reply.png`).
- Step 6 → no sub-agent transcript pill appears; the expanded "Thought for …" section names the planner call (`evidence/j2-6.png`, `j2-6-thoughts.png`). The "no chat_history" rule (tms 0069) can't be checked in the UI without the transcript: see Corrected along the way.
- Step 7 → "Summarize this text with the summarizer: …" → reply **"agent.unavailable: the nested agent execution failed"** after ~3 min (D2, 4/4 runs) (`evidence/j2-7.png`). The J2 summarizer uses a **printer** node, and a printer node always pauses for a user reply (`nodeFieldInfo.constants.ts:246`: "The pipeline pauses until the user replies"), which an agent caller can't give.
- Step 8 → **Agent** → search → the Swarm Mode agent is listed as a **normal, selectable row** (no disabled state, no tooltip); clicking it shows the inline message *"… has Swarm Mode enabled and cannot be added as a tool. Swarm agents are only supported in direct chat."* and nothing is attached (D3) (`evidence/j2-8.png`, `j2-8-attached.png`).
- Control for D2: the **same** summarizer YAML run on its own in the pipeline's test chat prints `Ref: DLG-PIPE-12091123` → `PASS` (`specs/ctrl-pipeline-direct.js`, `evidence/ctrl-pipeline-direct-1.png`, `ctrl-pipeline-direct-PASS.webm`). This control was not enough: the run prints the marker and then waits for a reply. **D2 re-test** (`specs/ctrl-d2-llm-pipeline.js`, run `12091442`, `evidence/ctrl-d2-llm-pipeline-FAIL.webm`): a summarizer with one **LLM** node, attached with "+ Pipeline", answers through the parent: `Ref: DLG-PIPE-12091442` (`evidence/ctrl-d2-llm-pipeline-3.png`). Its step 1 (the same pipeline in its own chat) gave an empty reply: the pipeline chat showed "Run 1 details" but no message (`evidence/ctrl-d2-llm-pipeline-1.png`), so that control check is a spec/locator gap, not a finding.
- Attempts: 8 (7 archived in `evidence/attempts/`): try 1–2 spec bugs (Windows evidence path in `run.sh`, CodeMirror locator); try 3 dropdown left open blocked the next click (→ D4, spec closes it); a "leave page?" dialog from an unsaved try blocked the browser (spec now accepts it); then the D1/D2/D3 tags and a load-timing wait on step 1. `FORCE=1` was used after try 3, as the user said to continue. Retest (user request): try 9 `12091732` FAIL from three early reads (dropdown row, delegation status, editor after reload; the product was right on the screenshots) → the spec now waits for them; try 10 `12091747` `KNOWN`.

**UJ-AGENT-003** — spec `specs/j3-evaluate-analytics.js`, run `12091535` → `KNOWN` (D5 only), video `evidence/j3-KNOWN.webm`, result `evidence/j3.json`
- Step 0 → agent 94 (always answers `Ref: EVL-OK-12091535`), dataset 4 with 3 cases, AI pass/fail dimension 5 (project library) and its agent-only twin 6 (`evidence/j3-0.png`).
- Step 1 → Evaluation tab → Datasets lists `qa5-eval-ds-12091535`, "3 case(s)" (`evidence/j3-1.png`).
- Step 2 → the agent-only dimension is offered under "Score against", but **Run evaluation** answers "dimension 6 is not in this project's library" (D5, `evidence/j3-2-agentonly.png`). With the project dimension the run starts and its row shows status and "… of 3 case(s)" (`evidence/j3-2.png`, `j3-2-form.png`).
- Step 3 → "finished · 3 of 3 case(s) · Score 100" (`evidence/j3-3.png`).
- Step 4 → **Scorecard**: "Overall 100 / 100", three results "100 / 100" with the judge's reason "The agent's answer exactly matches the expected output text." (`evidence/j3-4.png`). The scorecard says "Scored by running the agent's instructions as a single model turn. Tools and toolkits were not used." and "Not served by this release: platform validations are code-engine bindings, and there is no code sandbox in elitea-main".
- Step 5 → **Consumption** (Agent / Judge / Total rows; "not priced") and **Efficiency** (Latency p50 / p95, Timeouts, Tokens per case, Cost per case) cards (`evidence/j3-5.png`). The old Analytics page with Costs / Tokens / Tools / Health tabs doesn't exist (parity difference).
- Step 6 → Total "830 tokens · 6 call(s)", Agent "173 tokens · 3 call(s)": 3 agent calls + 3 judge calls, so the figures are this run's, not the project's (`evidence/j3-6.png`, `j3-6-consumption.png`).
- Step 7 → control: case 3 now expects `Ref: EVL-NOPE-9` → the new run finishes at "Score 66.67", 2 cases "100 / 100" and 1 "0 / 100", so the judge reads the reply. **Compared with the previous run**: "Against run 3 (one call per case, version 101, 2026-12-09)", Overall score **-33.3**, Latency p50 +328 ms (`evidence/j3-7.png`, `j3-7-comparison.png`).
- Attempts: 3 (2 archived in `evidence/attempts/`): try 1 the agent-only dimension was refused at run start (→ D5; the journey now uses a project dimension and checks the agent-only one separately); try 2 step 7 read the earlier run's row because the run list loaded after the form (spec waits for the existing rows; the product was right: run 2 scored 66.67).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D5 | **Medium** | **A "This agent only" evaluation dimension can't be used in a run.** It's created and offered under "Score against" in the agent's Runs view, but **Run evaluation** answers "dimension N is not in this project's library" and no run starts. 3/3 runs (dimensions 2, 4, 6). Root cause: the run start freezes its dimensions from `dimensions.List(ctx, projectID, ListFilter{IncludePlatform: true})` without the agent (`services/elitea-main/internal/api/v2/evaluation/run_handler.go:181`), and the list only includes `agent_adhoc` rows when `application_id` matches the filter (`internal/infra/db/repos/eval_dimensions.go:114`), so every agent-only dimension is "unknown" (`run_handler.go:199-205`). Docs/old app: rubrics scoped to one agent are scored like project ones [docs agent-evaluation.mdx:265-335]. Workaround: create the dimension in the project library. | `./run.sh 3` step 2 (D5); `evidence/j3-2-agentonly.png`, `evidence/j3-KNOWN.webm` |
| D1 | **Low** (was Medium; changed by QA 2026-12-09) | **Typing `/` in an agent's Instructions opens no mention list.** 3/3 runs, with an agent and a pipeline attached and saved. Root cause: the only caller, `apps/elitea-web/src/features/agents/ui/CreateAgentForm.tsx:341`, renders `<InstructionsInput>` without `tools`/`versionId`, so the list has nothing to show; the gap is already written down in `InstructionsInput.tsx:66-72` ("`CreateAgentForm.tsx` needs `tools={versionDetails?.tools} versionId={versionDetails?.id}`"). Docs promise it [ng docs menus/agents.mdx:50], old app has it [tms 0080–0089]. Workaround: type the entity name by hand (worked for the sub-agent in step 5). | `./run.sh 2` step 3 (D1); `evidence/j2-3.png` |
| D2 | **Low** (was High; re-scoped after the re-test) | **An agent calling an attached pipeline that pauses for a user reply (printer node) fails with "agent.unavailable: the nested agent execution failed" and no reason.** 4/4 runs. A pipeline that doesn't pause (one LLM node) is called fine (re-test `12091442`). The defect is the error: the user isn't told that the sub-pipeline waited for input an agent can't give. The worker turns any internal child failure into this one generic error (`services/elitea-worker-rust/src/agents/application_tools.rs:5578-5593` → `child_execution_error()` at `:6928`), and for a pipeline child it skips the readable failure report (`child_failure_report` returns `None` when `pipeline_node`, `:5749`), so the user gets no reason. The real cause needs the worker log (`event = "nested_application_failed"`, `error_code`). Docs promise: "Choose Agent (or Pipeline) and pick the specialist" [ng docs attach-a-specialist-agent.mdx:13]; old app: attached pipelines are called as tools [docs menus/agents.mdx:421, tms 0066/0069]. Impact: sub-pipelines with printer/HITL-style pauses fail with an unreadable error; normal sub-pipelines work. | `./run.sh 2` step 7 (D2); `evidence/j2-7.png`, `evidence/j2-KNOWN.webm`; control `evidence/ctrl-pipeline-direct-1.png`; re-test `./run.sh ctrl-d2-llm-pipeline`, `evidence/ctrl-d2-llm-pipeline-3.png` |
| D3 | **Low** | **A Swarm Mode agent is offered as a normal, selectable row in the Agent dropdown; it's refused only after the click, with an inline message.** The old app lists it **disabled, with a tooltip** giving the reason [docs menus/agents.mdx:420]. The block itself works (nothing attached). The code says the client guard reads a field the API doesn't return (`features/agents/api/useAgentPipelineAssociation.tsx:48-60`), so the server is what refuses it. | `./run.sh 2` step 8 (D3); `evidence/j2-8.png`, `evidence/j2-8-attached.png` |
| D4 | **Low** | **The Pipeline dropdown stays open after a pipeline is attached** (the Agent dropdown closes). It covers the form until Esc, and blocked the next click in try 3. 4/4 runs (`dropdown still open after attach → true` in step 2b). | `evidence/j2-2b.png`; `evidence/attempts/j2-try3-FAIL.json` |
| I1 | Info | **No sub-agent transcript pill** in the agent's test chat after a delegation (`chat-subagent-open-transcript-pill` not rendered); the call is visible only inside "Thought for …". So the user can't see what input the sub-agent received (tms 0069). | `evidence/j2-6-thoughts.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 2` / `./run.sh 3` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
How to re-run and read the result: `specs/README.md`. Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 2 | `specs/j2-delegate-subagent.js` | 0–8 (+2b) | a default chat model; one GitHub toolkit | D1 (step 3), D2 (step 7), D3 (step 8) | `12091747` `KNOWN` |
| 3 | `specs/j3-evaluate-analytics.js` | 0–7 (step 7 = control run) | a default chat model (agent turn and AI judge) | D5 (step 2) | `12091535` `KNOWN` |
| ctrl | `specs/ctrl-pipeline-direct.js` | 0–1 | — | — | `12091123` `PASS` |
| ctrl | `specs/ctrl-d2-llm-pipeline.js` | 0–3 | a default chat model | D2 (step 3, not reproduced) | `12091442` `FAIL` (step 1 own-chat check reads an empty reply: spec gap; step 3 passed) |

## Parity differences (by design / docs, not defects)

- **Delegation approval window** (new): attaching an agent that brings a toolkit opens "What … will be able to use" with
  **Approve and attach**; the row then reads "Delegation approved". The old app attached at once. Documented in
  [ng docs attach-a-specialist-agent.mdx:10-50]. Attaching the pipeline opened no window.
- The Agent and Pipeline quick-add buttons have **no `data-testid`** (Toolkit/MCP have `agent-add-toolkit-button` /
  `agent-add-mcp-button`; the old app had `agent-add-agent-button` / `agent-add-pipeline-button`). Not user-visible; it matters for automation.

- **Run analytics** (C14): the old Results History → row menu → **Analytics** page with **Costs / Tokens / Tools / Health**
  tabs (tms 3642–3649) is replaced by insight cards on the run's **Scorecard**: Consumption (agent vs judge tokens and
  cost), Efficiency (latency p50/p95, timeouts, tokens and cost per case) and Compared with the previous run. User
  decision 2026-12-09: a parity difference. There's no per-tool breakdown and no Health tab in a one-model-call run.
- **Evaluation entry and runs** (C9/C12): an **Evaluation tab** on the agent (Library / Datasets / Runs) instead of ⋮ →
  AGENT → Evaluate; a run starts from a dataset plus dimensions, with no mandatory suite. The default "How a case runs" is
  one model call with no tools ("Tools and toolkits were not used" on the scorecard).
- **Code dimensions aren't scored**: the scorecard says "Not served by this release: … there is no code sandbox in
  elitea-main" (`orchestrator.go:759-770`). The old app ran code validations. Stated by the product, so it's not a hidden defect.
- **Cost shows "not priced"** on demo (the model has no catalogue rate), so money figures couldn't be checked.

## Corrected along the way

- Step 6: "open the sub-agent transcript and check it has no chat_history" → "the expanded thoughts name the planner
  call", because the new test chat renders no transcript pill (I1). The no-chat_history rule (tms 0069) stays unverified in the UI.
- Step 2: "card shown" → plus "row says Delegation approved" (user decision 2026-12-09: go through the approval window).
- Step 8 added (user decision 2026-12-09). Expected "listed but not selectable"; the "click refused, nothing attached" checks pass.
- J3 step 0: the planned scorer was a **code** dimension (`'EVL-OK-1' in output`) → an **AI pass/fail** judge, because the
  server skips the code engine. The control (step 7) proves the judge isn't passing everything.
- J3 steps 0/2: the planned dimension was agent-scoped → a project-library dimension, after D5; the agent-only case is kept as the D5 check.
- J3 step 3: "3/3 cases passed; the verdict is shown" → the row's "Score 100" and the scorecard's per-case "100 / 100": the
  new app shows scores, not a pass/fail verdict per case.

## Test data left on https://demo.elitea.ai project 18

- 33 entities from this round, ids 16–48: `QA5-planner-*`, `QA5-orch-*`, `QA5-swarm-*` agents and `qa5-summarizer-*` /
  `qa5-ctrl-summarizer-*` pipelines (run stamps 12091048–12091151). The last run's set: 45 planner, 46 summarizer, 47 orch, 48 swarm. D2 re-test (run 12091442): 66 `qa5-llm-summarizer-12091442` (pipeline), 67 `QA5-orch-d2-12091442` (agent). Ids 49–65 were not created by this report's runs.
- J3 (runs 12091508, 12091528, 12091535): agents 75 (`QA5-evalbot-probe`, the payload probe), 78, 85, 94 (`QA5-evalbot-*`); eval datasets 1–4 (`qa5-eval-ds-*`), dimensions 1–6 (`qa5-marker*`), 4 eval runs (try 1 started none). Exact ids per run in `evidence/j3.json` and `evidence/attempts/j3-try*.json`.
- The planner agents are linked to the existing GitHub toolkit `December_ab` (id 10). Nothing else in the project was changed.

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §3 | `elitea-testing-public` has no `test_*.py` for agent evaluation, and `sources.py` doesn't list `test-specs/<area>/_surface.md`, which held the most precise old UI facts (attach endpoint, chip vs accordion) | 3 calls | mapping | `sources.py` FEATURES agents → also print `test-specs/agents/_surface.md` | open |
| F2 | investigate §5 | fixture payloads for eval datasets/cases/dimensions found only by reading generated zod models (no browser session, no probe) | 5 calls | payload | `ng-api.md` eval rows after the first successful probe | open |
| F3 | investigate §4 | the new docs replace the old run Analytics page (Costs/Tokens/Tools/Health) with insight cards; the parity manifest has no item for it, so a todo/waived check can't catch it | 2 calls | gotcha | `sources-map.md` §Parity manifest: "absence of an item ≠ parity" | open |
| F4 | verify §2 | `run.sh` passed a POSIX-style path as `OUT` on Windows Git Bash, so screenshots were silently not saved (`*-error.png` missing) | 2 calls, 1 retry | tool | `_shared/harness/run.sh` OUT = `pwd -W` (fixed in the round and in the shared harness) | applied |
| F5 | verify §2 | the agent Instructions editor is CodeMirror: `getByRole('textbox', {name:'Instructions'})` times out; use `.cm-content[aria-label="Instructions"]` | 1 retry | gotcha | `ui-gotchas.md` | open |
| F6 | verify §2 | a failed run left unsaved edits; the next run hung on a `beforeunload` dialog until the browser was restarted | 1 hung run, user had to stop it | gotcha | `ui-gotchas.md` + `_shared/harness/lib/_helpers.js`: accept dialogs by default | open |
| F7 | verify §2 | `run.sh` keeps no raw `run-code` output, so a parse error showed only a code fragment | 2 calls | tool | `run.sh`: copy raw output to `notes/last-run-out.txt` (done in the round only) | open |
| F8 | verify §5 | pipeline fixture payload found by probe: `type:'pipeline'`, version `agent_type:'pipeline'`, `instructions` = YAML with one printer node | 1 call | payload | `ng-api.md` | open |
| F9 | journeys §2 | Fixture seeding from Python: `subprocess.run(["bash","./old-api.sh",…])` on Windows ran **WSL** bash ("no installed distributions"), not Git Bash; nothing was created | 1 call | env | `old-app-exploration.md` Tools: on Windows call the API from Python with urllib (or `$SHELL`), never bare `bash` | applied |
| F10 | journeys §3 J4 | Old **publish validation** fails from the PAT-header session: `publish_validate` → 400 `ai_validation_failed: User token not found` (UI and API), so publish can't be walked headless | 4 calls | env | `old-app-exploration.md` Old UI facts: publishing needs a UI-logged-in session (`HEADED=1 ./old-open.sh` + sign in) | applied |
| F11 | journeys §3 | Old UI facts not in the reference: Publish / Compare versions / Fork / Export sit in the agent **⋮ menu** (VERSION group), not the action bar; Import is **Add → Import from file**; Escape closes the whole Compare dialog; "Tips Advent" toast blocks the Block button in the test panel | 5 calls | ui | `old-app-exploration.md` Old UI facts | applied |
| F12 | journeys §1 | TMS vs old app: 1721 (tools wait for all decisions) vs observed (authorized tool runs at once, = 3134/3135); 0203 misses the Category condition; 0205 "Publish button in action bar" vs ⋮ menu; 3323 button names | – | tms | TMS cases 1721, 0203, 0205, 3323 — tell the TMS owners | open |
| F13 | verify §1 J3 | eval fixture payloads confirmed by probe (201): dataset `{name, application_id, is_shared}`; case `POST eval_dataset_cases/…/{datasetId}` `{input, expected_output}`, edit `PUT eval_dataset_case/…/{datasetId}/{caseId}`; dimension needs `polarity`, `scale_min<scale_max`, `allowed_engines:['ai']` | 2 calls | payload | `ng-api.md` | open |
| F14 | plan J3 | the plan's code dimension can't score: the server skips the code engine (no sandbox); found only in `orchestrator.go`, the new docs don't say it | 2 calls | gotcha | `ng-api.md` / `sources-map.md`: "eval: AI or human engines only on demo" | open |
| F15 | verify §2 J3 | the Runs list loads after the run form, so "new row = id not seen before" picked an old row; wait for the existing rows first | 1 retry | gotcha | `ui-gotchas.md` | open |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> AksanaBakovets)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
