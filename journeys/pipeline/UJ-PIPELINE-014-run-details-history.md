---
id: "UJ-PIPELINE-014"
title: "See what each run did and look up earlier runs"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J14"
spec: "specs/pipeline/journeys/UJ-PIPELINE-014-run-details-history.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0830, 0856, 2011, 2070, 2450-2454"
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
---

# UJ-PIPELINE-014 — See what each run did and look up earlier runs

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | See what each run did and look up earlier runs |
| Old app path | Run N details chip, run details timeline, Run History page |
| Old TMS / auto cases | ELITEA-0830, 0856, 2011, 2070, 2450-2454 |
| NG app equivalent | chat panel run chip, run details, Run history panel |
| Spec | [`UJ-PIPELINE-014-run-details-history.js`](../../specs/pipeline/journeys/UJ-PIPELINE-014-run-details-history.js) · `./run.sh UJ-PIPELINE-014` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-014 evidence](../../evidence/pipeline/UJ-PIPELINE-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

Known (tagged in the spec): D1 #3543 reproduces · D2 #3786 input/response now shown (FIXED) · D3 #3549 FIXED · D4 #3792 reproduces · D5 #3941 (open) filters missing · D6 #3780 Code node refused (no code sandbox).
Fixtures: NG `QA5-j14-R-run/multi/types/slow-12181326` (ids 1360-1363 area, a private project); dev QA5-J14-R-run/multi/typesso/slow/err (223-227).

#### J14 — TMS cases checked (dev = source of truth)
Cases in plan: 9 · Run: 9 · Same: 4 · Differs: 4 · Blocked: 1 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2011 | Pipeline Run History: view executions | Panel opens, 2-3 entries, a click shows input message and response | WORKS | DIFFERS | NG panel opens, lists 3 runs and a click now shows input + response (fixed). Still no filters; dev has Event/Status/Version/Date filters on a /history page ([j14-2011-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2011-selected.png), [j14-r-hist.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-j14-r-hist.png)) | [#3786](https://github.com/elitea-ng/elitea-platform/issues/3786) FIXED (messages) · filters: #3786 → follow-up [#3941](https://github.com/elitea-ng/elitea-platform/issues/3941) (open) |
| ELITEA-2070 | Pipeline: Run History panel | Timestamps, status, input and response, panel closes | WORKS | DIFFERS | Timestamps, status, close: same. Input and response shown on NG (MANUAL: the spec check expected "Hello" in the first row, wrong after sorting, [j14-manual-2070-input-response.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-manual-2070-input-response.png)). Same filter gap as 2011 | #3786 FIXED · follow-up #3941 (open) |
| ELITEA-2450 | Run Details: open panel after execution | Header, Completed badge, trash, TIMELINE STEP + STATES | WORKS | SAME | none | none |
| ELITEA-2451 | Run Details: timeline steps display | Prep, Bump, Answer in order with HH:MM:SS | WORKS | SAME | none | none |
| ELITEA-2452 | Run Details: state Before/After per node | Before/After per node, changed var differs | WORKS | DIFFERS | Prep and Bump values match dev (counter 1 to 2 checked MANUAL after the spec's 5 runs, [j14-manual-2452-counter.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-manual-2452-counter.png)). Still: last column reads "Final state" (dev "After"); MESSAGES shows the notice "The conversation messages are not recorded in the run state" (dev Before "" / After []) ([j14-2452-answer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2452-answer.png), [j14-multi-step2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-j14-multi-step2.png)) | [#3543](https://github.com/elitea-ng/elitea-platform/issues/3543) STILL REPRODUCES (closed) |
| ELITEA-2453 | Run Details: several state variable types | All variables listed, expandable, typed values | WORKS | DIFFERS | json state variable now saves and runs (fixed). Typed variables listed, After boxes empty on dev as well ([j14-r-types.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-j14-r-types.png)) so values match; column still "Final state". An LLM node with 3 outputs and no Structured output is still refused (dev not re-walked for this variant: earlier walk accepted it) ([j14-2453-3out.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2453-3out.png)) | [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549) FIXED · [#3543](https://github.com/elitea-ng/elitea-platform/issues/3543) STILL REPRODUCES (label) · [#3792](https://github.com/elitea-ng/elitea-platform/issues/3792) STILL REPRODUCES (closed) |
| ELITEA-2454 | Run Details: delete run from history | Run removed, others stay | WORKS | SAME | none | none |
| ELITEA-0856 | Pipeline execution: message flow and history | Empty panel, 5 answered runs, return and send works | WORKS | SAME | none (Run 5 chip, send after return works) | none |
| ELITEA-0830 | Run chipset: status icons and state reset across sequential runs | Steps 1-7 spinner, green check, orange stop, no stale state; step 8 red icon (TMS OUTDATED: dev shows green check and traceback, [j14-err-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j14-err-chip.png), [j14-r-err-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-j14-r-err-chip.png)) | WORKS | BLOCKED #3880 | Steps 1-7 same (evidence/j14-0830-*.png). Step 8: NG refuses to create the Code-node pipeline: 422 "this deployment has no code sandbox"; dev runs it | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) (closed, fixed by #3848) · env: [#3880](https://github.com/elitea-ng/elitea-platform/issues/3880) (open), existing draft BUG-rr3-1 |

#### J14 — Notes
- NG 7.14: the test panel opens with "Test Pipeline" (no "Expand the chat panel"). Run history is a panel inside the editor; dev has a /history page with filters.
