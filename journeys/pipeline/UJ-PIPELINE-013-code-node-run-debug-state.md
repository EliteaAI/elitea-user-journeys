---
id: "UJ-PIPELINE-013"
title: "Run Python inside a pipeline and read and write state"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J13"
spec: "specs/pipeline/journeys/UJ-PIPELINE-013-code-node-run-debug-state.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1768-1770, 2009, 2446-2449, 5067-5072"
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
---

# UJ-PIPELINE-013 — Run Python inside a pipeline and read and write state

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Run Python inside a pipeline and read and write state |
| Old app path | Code node, debug bucket, state access |
| Old TMS / auto cases | ELITEA-1768-1770, 2009, 2446-2449, 5067-5072 |
| NG app equivalent | Code node (Language, Debug) |
| Spec | [`UJ-PIPELINE-013-code-node-run-debug-state.js`](../../specs/pipeline/journeys/UJ-PIPELINE-013-code-node-run-debug-state.js) · `./run.sh UJ-PIPELINE-013` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-013 evidence](../../evidence/pipeline/UJ-PIPELINE-013.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

#### J13 — TMS cases checked (dev = source of truth)
Cases in plan: 12 · Run: 2 · Same: 0 · Differs: 2 · Blocked: 0 · Not run: 12

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1768 | Code node debug:true saves a file in the code-debug bucket | TMS OUTDATED: file is `node_a__20261214_091635.py` (node id + timestamp), has the state preamble, but no `# --- user code below ---` marker: user code sits in `_elitea_debug_main()` (old/j13 file in evidence/j13-dev-1768-node_a.py.txt). Bucket checked over API, not in the Artifacts page | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-debug2.png). none: NG cannot run the node; NG Code panel has a Debug checkbox (dev has none, debug is set in YAML) | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-1769 | debug:false or no debug key: no artifact | WORKS | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-dbgfalse.png). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-1770 | Two code nodes with debug:true: two timestamped files per run | WORKS | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-debug2.png). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-5067 | Run details label the code step with the node name | TMS OUTDATED: Run details timeline shows `Transform_Data` and Completed, output right; chat thinking step reads `Python Sandbox: pyodide_sandbox (Transform_Data)` (node name in brackets). Canvas highlight not checked | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-5067.png). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-5068 | Several code nodes, each labelled with its own name | PARTLY RUN: steps 1-5 ran and match; canvas highlight (6) and reopening the first run (7) not checked | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-names2.png). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-5069 | Failed code node is labelled with the node name and shows the error | TMS OUTDATED: run status stays Completed; `Transform_Data` output `transform_out` holds the traceback with `Exception: boom-3513`; `Summarize_Result` still runs | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-5069.png). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-5070 | Run details show the new name after a code node is renamed | TMS OUTDATED: v1 strips the space: node id `CleanUp3513`; Run details and chat step show `CleanUp3513`; transition updated, run completes. Older run not reopened | DIFFERS | Rename to `Clean Up 3513` is refused in the NG name field: "Only letters, numbers and _ - . : are allowed — no spaces". Run part cannot run (Code node refused) | [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930), [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-2446 | Code node reads `elitea_state` variable | WORKS | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-2446.png). Dev: `Processed: John Smith`, step `Code1`; YAML step not opened (fixture built over API). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-2447 | Code node returns a dict that sets several state variables | WORKS | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-2447.png). Dev: summary ` [processed]`, count 0, tags [processed, automated] (summary starts empty). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-2448 | Code node uses `elitea_client` | WORKS | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-2448.png). Dev: dict with email, id, name, project id in `user_out`. | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-2449 | Input filtering: only listed variables visible in `elitea_state` | WORKS | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-2449.png). Dev: `Keys: ['var_a', 'var_b'], has_var_c: False`. | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-2009 | Configure Code node | WORKS | DIFFERS | Dev: panel has Name, Trigger, Input, Output, CODE Type + Value, Structured output; `result` must be added in State first; Type, Value, Input, Output persist after Save + reload ([j13-2009-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j13-2009-reload.png)). Panel and persistence of Type, Value, Input match. State name `result` (and `output`) is dropped without a message, so the TMS Output value `result` cannot be set (used `res_out`; saved and read back over API). NG adds Language and Debug controls, has no Trigger field in the panel | [#3791](https://github.com/elitea-ng/elitea-platform/issues/3791) |
| ELITEA-5071 | Run details label code nodes by name, all Completed (automated copy of 5067/5068) | WORKS | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-names2.png). Dev: same result as 5068 (copy). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |
| ELITEA-5072 | Failed code node labelled by name with error (automated copy of 5069) | TMS OUTDATED: same as 5069 (status Completed, traceback with `boom-3513` in the state) | NOT RUN: blocked, NG refuses every Code node run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)); needs an NG fix | NG refuses the run: "Request refused / Configuration type is not supported" (UNSUPPORTED_CAPABILITY), so the case cannot be compared further (evidence/j13-ng-5069.png). | [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780) |

#### J13 — Bugs and existing issues
- Filed from this journey: [#3780](https://github.com/elitea-ng/elitea-platform/issues/3780), [#3791](https://github.com/elitea-ng/elitea-platform/issues/3791).
- Closed issues still reproduced on 2026-12-14: [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930).
- 12 cases are NOT RUN on NG: any pipeline with a Code node is refused at run ([#3780](https://github.com/elitea-ng/elitea-platform/issues/3780)). It needs an NG fix; the dev half of each case ran and is recorded.

#### J13 — Extra features in NG and notes (not defects)
- Code panel: Language select and Debug checkbox; Aggregate, Map, Parallel, SplitOut node types in the Add node list (dev has 10 types, NG 14).

#### J13 — Minor differences from dev (not raised as bugs)
1. Minor difference 1: Code node panel has Language (Python) and Debug controls; v1 has neither (debug is set in YAML)
