> Published 2026-12-09 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-003 on demo.elitea.ai (2026-12-09)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 18, model GPT-5.6-Terra) let a user
evaluate an agent against a dataset and read the run's cost and quality figures (UJ-AGENT-003), as the old ELITEA app
(dev.elitea.ai) does? Journey and sources: `JOURNEYS-PLAN.md` J3, `FEATURE.md`, `SOURCES.md`. Fixtures were created over the
API; **every verdict below was observed in the UI** and comes from a recorded run of `specs/j3-evaluate-analytics.js`
(video, a screenshot per step, JSON in `evidence/`). The agent answers with a run-unique marker line (`Ref: EVL-OK-<run>`).

QA: AksanaBakovets · 2026-12-09 · Build: not exposed (code read at elitea-platform@027bc175b, 2026-12-08)
Old app: **not walked** for this journey; expectations come from the old docs and TMS 3642–3649, cited per step.
Filed: elitea-ng/elitea-platform #3422 (D5); evidence + Video added 2026-12-09 (run 12091927); labels pending (reporter has read access)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J3 | UJ-AGENT-003 · Prove quality: evaluate the agent and read the run's analytics | **PASS with defects** | **Yes.** A run against a 3-case dataset finishes, the scorecard shows the overall and per-case scores, the Consumption and Efficiency cards show run-scoped figures (827 tokens, 6 calls; latency p50/p95), and a control run with one wrong expectation drops to 66.67 and is compared with the first run (-33.3). A "This agent only" dimension is offered but refused at run start (D5, workaround: use a project-library dimension). No Analytics page with tabs (parity difference). | `12092219` `KNOWN` · `evidence/j3-KNOWN.webm` |

## Evidence per journey

**UJ-AGENT-003** — spec `specs/j3-evaluate-analytics.js`, run `12092219` → `KNOWN` (D5 only), video `evidence/j3-KNOWN.webm`, result `evidence/j3.json` (2nd re-test 2026-12-09; earlier verdict runs `12091535` and `12091927`, same result)
- Step 0 → agent 188 (version 200, always answers `Ref: EVL-OK-12092219`), dataset 8 with cases 20–22, AI pass/fail dimension 13 (project library) and its agent-only twin 14 (`evidence/j3-0.png`).
- Step 1 → Evaluation tab → Datasets lists `qa5-eval-ds-12092219`, "3 case(s)" (`evidence/j3-1.png`).
- Step 2 → the agent-only dimension is offered under "Score against", but **Run evaluation** answers "dimension 14 is not in this project's library" (D5, `evidence/j3-2-agentonly.png`). With the project dimension the run starts and its row shows status and "… of 3 case(s)" (`evidence/j3-2.png`, `j3-2-form.png`).
- Step 3 → "finished · 3 of 3 case(s) · Score 100" (`evidence/j3-3.png`).
- Step 4 → **Scorecard**: "Overall 100 / 100", three results "100 / 100" with the judge's reason "The agent's answer exactly matches the expected output text." (`evidence/j3-4.png`). The scorecard says "Scored by running the agent's instructions as a single model turn. Tools and toolkits were not used." and "Not served by this release: platform validations are code-engine bindings, and there is no code sandbox in elitea-main".
- Step 5 → **Consumption** (Agent / Judge / Total rows; "not priced") and **Efficiency** (Latency p50 / p95, Timeouts, Tokens per case, Cost per case) cards (`evidence/j3-5.png`). The old Analytics page with Costs / Tokens / Tools / Health tabs doesn't exist (parity difference).
- Step 6 → Total "827 tokens · 6 call(s)", Agent "170 tokens · 3 call(s)": 3 agent calls + 3 judge calls, so the figures are this run's, not the project's (`evidence/j3-6.png`, `j3-6-consumption.png`).
- Step 7 → control: case 3 now expects `Ref: EVL-NOPE-9` → the new run finishes at "Score 66.67", 2 cases "100 / 100" and 1 "0 / 100", so the judge reads the reply. **Compared with the previous run**: "Against run 9 (one call per case, version 200, 2026-12-09)", Overall score **-33.3**, Latency p50 -243 ms, `qa5-marker-12092219: -33.3` (`evidence/j3-7.png`, `j3-7-comparison.png`).
- Attempts: 3 (2 archived in `evidence/attempts/`): try 1 the agent-only dimension was refused at run start (→ D5; the journey now uses a project dimension and checks the agent-only one separately); try 2 step 7 read the earlier run's row because the run list loaded after the form (spec waits for the existing rows; the product was right: run 2 scored 66.67). Re-test (user request, 2026-12-09): `12091828` FAIL at step 7 only: the spec read the comparison card when its title showed, before its 3 async queries filled it (`RunInsights.tsx:46-48`); the spec now waits for `run-comparison-headline` / `-none`. `FORCE=1` (user) runs `12091912` ENV and `12091914` FAIL were broken by a parallel J2 run on the same browser session `demo` (its banner is on `j3-2-error.png`; D5 still reproduced, dimension 10); the final run `12091927` used its own session `RUN_SESSION=demo-j3` → `KNOWN`. 2nd re-test (user request, for publishing): `12092219` on `demo-j3` with `FORCE=1` → `KNOWN`.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D5 | **Medium** · [#3422](https://github.com/elitea-ng/elitea-platform/issues/3422) | **A "This agent only" evaluation dimension can't be used in a run.** It's created and offered under "Score against" in the agent's Runs view, but **Run evaluation** answers "dimension N is not in this project's library" and no run starts. 7/7 runs (dimensions 2, 4, 6, 8, 10, 12, 14). Root cause: the run start freezes its dimensions from `dimensions.List(ctx, projectID, ListFilter{IncludePlatform: true})` without the agent (`services/elitea-main/internal/api/v2/evaluation/run_handler.go:181`), and the list only includes `agent_adhoc` rows when `application_id` matches the filter (`internal/infra/db/repos/eval_dimensions.go:114`), so every agent-only dimension is "unknown" (`run_handler.go:199-205`). Docs/old app: rubrics scoped to one agent are scored like project ones [docs agent-evaluation.mdx:265-335]. Workaround: create the dimension in the project library. | `./run.sh 3` step 2 (D5); `evidence/j3-2-agentonly.png`, `evidence/j3-KNOWN.webm` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 3` from this folder (log in to the browser session first; another env or session: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 3 | `specs/j3-evaluate-analytics.js` | 0–7 (step 7 = control run) | a default chat model (agent turn and AI judge) | D5 (step 2) | `12092219` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Run analytics** (C14): the old Results History → row menu → **Analytics** page with **Costs / Tokens / Tools / Health**
  tabs (tms 3642–3649) is replaced by insight cards on the run's **Scorecard**: Consumption (agent vs judge tokens and
  cost), Efficiency (latency p50/p95, timeouts, tokens and cost per case) and Compared with the previous run. User
  decision 2026-12-09: a parity difference. There's no per-tool breakdown and no Health tab in a one-model-call run.
- **Evaluation entry and runs** (C9/C12): an **Evaluation tab** on the agent (Library / Datasets / Runs) instead of ⋮ →
  AGENT → Evaluate; a run starts from a dataset plus dimensions, with no mandatory suite. The default "How a case runs" is
  one model call with no tools ("Tools and toolkits were not used" on the scorecard).
- **Code dimensions aren't scored**: the scorecard says "Not served by this release: … there is no code sandbox in
  elitea-main" (`orchestrator.go:759-770`). The old app ran code validations. Stated by the product, so it's not a hidden defect.

## Corrected along the way

- J3 step 0: the planned scorer was a **code** dimension (`'EVL-OK-1' in output`) → an **AI pass/fail** judge, because the
  server skips the code engine. The control (step 7) proves the judge isn't passing everything.
- J3 steps 0/2: the planned dimension was agent-scoped → a project-library dimension, after D5; the agent-only case is kept as the D5 check.
- J3 step 3: "3/3 cases passed; the verdict is shown" → the row's "Score 100" and the scorecard's per-case "100 / 100": the
  new app shows scores, not a pass/fail verdict per case.

## Test data left on https://demo.elitea.ai project 18

- J3 (runs 12091508, 12091528, 12091535): agents 75 (`QA5-evalbot-probe`, the payload probe), 78, 85, 94 (`QA5-evalbot-*`); eval datasets 1–4 (`qa5-eval-ds-*`), dimensions 1–6 (`qa5-marker*`), 4 eval runs (try 1 started none). Exact ids per run in `evidence/j3.json` and `evidence/attempts/j3-try*.json`.
- J3 re-tests (runs 12091828, 12091914, 12091927, 12092219): per run a `QA5-evalbot-<run>` agent, a `qa5-eval-ds-<run>` dataset and two `qa5-marker*-<run>` dimensions (last run: agent 188, dataset 8, dimensions 13/14).

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F13 | verify §1 J3 | eval fixture payloads confirmed by probe (201): dataset `{name, application_id, is_shared}`; case `POST eval_dataset_cases/…/{datasetId}` `{input, expected_output}`, edit `PUT eval_dataset_case/…/{datasetId}/{caseId}`; dimension needs `polarity`, `scale_min<scale_max`, `allowed_engines:['ai']` | 2 calls | payload | `ng-api.md` | open |
| F14 | plan J3 | the plan's code dimension can't score: the server skips the code engine (no sandbox); found only in `orchestrator.go`, the new docs don't say it | 2 calls | gotcha | `ng-api.md` / `sources-map.md`: "eval: AI or human engines only on demo" | open |
| F15 | verify §2 J3 | the Runs list loads after the run form, so "new row = id not seen before" picked an old row; wait for the existing rows first | 1 retry | gotcha | `ui-gotchas.md` | open |
| F-J3a | verify re-test J3 | the comparison card renders its title before its data; waiting for the testid alone read an empty card | 1 retry | gotcha | `ui-gotchas.md`: "eval scorecard: wait for `run-comparison-headline`/`-none`, not `run-comparison`" | open |
| F-J3b | verify re-test J3 | two Claude sessions ran J2 and J3 at once on the same playwright session `demo` and navigated each other's page (2 broken runs) | 2 runs | rule | `verify-ng-application` / harness: one browser session per concurrent runner (`RUN_SESSION`), or a lock in `run.sh` | open |
