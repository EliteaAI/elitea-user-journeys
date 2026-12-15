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
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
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

#### J14 — TMS cases checked (dev = source of truth)
Cases in plan: 9 · Run: 9 · Same: 4 · Differs: 4 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2011 | Pipeline Run History: view executions | WORKS | DIFFERS | NG "Run history" lists runs by saved version and a click shows only a trace (SUCCEEDED, thinking_step), no input message or response, no table or filters (evidence/j14-ng-2-history.png, [j14-hist-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j14-hist-row.png)) | [#3786](https://github.com/elitea-ng/elitea-platform/issues/3786) |
| ELITEA-2070 | Pipeline: Run History panel | WORKS | DIFFERS | Same as 2011: dev shows a table with date, status, duration and a conversation view; NG shows a trace list. Closing the NG panel also collapses the chat and clears the test conversation (evidence/j14-ng-2-reexpand.png) | [#3786](https://github.com/elitea-ng/elitea-platform/issues/3786) |
| ELITEA-2450 | Run Details: open panel after execution | WORKS | SAME | none (NG needs the chat panel expanded for the chip, user-call row 28) | none |
| ELITEA-2451 | Run Details: timeline steps display | WORKS | SAME | Prep, Bump, Answer with green dots, times and order match (dot spacing by time, user-call row 30) | none |
| ELITEA-2452 | Run Details: state Before/After per node | WORKS | DIFFERS | NG names the last-step column "Final state", and the Final state boxes are empty for a one-node pipeline and for MESSAGES (evidence/j14-ng-ui-details.png, j14-ng-multi-Answer-2.png) | [#3543](https://github.com/elitea-ng/elitea-platform/issues/3543) (closed, reproduced) · |
| ELITEA-2453 | Run Details: multiple state variables of different types | WORKS | DIFFERS | NG blocks the pipeline: json state type ("type must be one of str, int, float, bool, list or dict") and an LLM node with 3 outputs needs Structured output. With the json variable removed and Structured output on, the run works but every Final state box is empty (evidence/j14-ng-types2so-Fill.png) | [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549) (closed, reproduced) · [#3792](https://github.com/elitea-ng/elitea-platform/issues/3792) · [#3543](https://github.com/elitea-ng/elitea-platform/issues/3543) |
| ELITEA-2454 | Run Details: delete run from history | WORKS | SAME | Run 2 deleted from the chip list, Run 1 stays, no in-page confirm on either (browser dialogs were auto-accepted) (evidence/j14-ng-del-3-after.png, [j14-del-2-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j14-del-2-after.png)) | none |
| ELITEA-0856 | Pipeline execution: message flow and history | WORKS | SAME | Empty panel, 2 and then 5 runs answered, history chip counts Run 3 after 3 sends, return to the page and send works on both (evidence/j14-ng-856-return.png, [j14-856-return.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j14-856-return.png)) | none |
| ELITEA-0830 | Run chipset: status icons and state reset across sequential runs | TMS OUTDATED: step 8: a Code node that raises ends the run Completed with a green check and the traceback in the reply, not a red icon ([j14-err-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j14-err-chip.png)); steps 1-7 work | PARTLY RUN: steps 1-7 | Steps 1-7 same: spinner, green check, orange stop, spinner again, green check (evidence/j14-ng-chip-*.png vs old/j14-chip-*.png). Step 8 not comparable: NG refuses every Code node run ("Configuration type is not supported"), so no error chip | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |

#### J14 — Bugs and existing issues
- Filed from this journey: [#3786](https://github.com/elitea-ng/elitea-platform/issues/3786), [#3792](https://github.com/elitea-ng/elitea-platform/issues/3792), [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780).
- Closed issues still reproduced on 2026-12-14: [#3543](https://github.com/elitea-ng/elitea-platform/issues/3543), [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549).

#### J14 — Extra features in NG and notes (not defects)
- Chat panel must be expanded in NG before the "Run N details" chip shows; v1 shows chip after Test Pipeline opens. NG also has a clock icon (run list popup) beside the chip, v1 has the same History icon (user-call 26)
