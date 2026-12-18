---
id: "UJ-PIPELINE-005"
title: "Call a sub-agent or sub-pipeline (Agent node)"
priority: "1"
area: "pipeline"
feature: "pipelines"
round_journey: "J5"
spec: "specs/pipeline/journeys/UJ-PIPELINE-005-agent-node.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0802, 4828-4833"
written: "2026-12-18 bhargavipatel22"
report: "reports/pipeline/2026-12-18-bhargavipatel22.md"
---

# UJ-PIPELINE-005 — Call a sub-agent or sub-pipeline (Agent node)

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Call a sub-agent or sub-pipeline from an Agent node |
| Old app path | Agent node > Agents & Pipelines picker |
| Old TMS / auto cases | ELITEA-0802, 4828-4833 |
| NG app equivalent | Agent node picker and Tools section |
| Spec | [`UJ-PIPELINE-005-agent-node.js`](../../specs/pipeline/journeys/UJ-PIPELINE-005-agent-node.js) · `./run.sh UJ-PIPELINE-005` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-005 evidence](../../evidence/pipeline/UJ-PIPELINE-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

Env note: NG ran in the QA user's Private project (id 20) because the account gets 403 on a private project. Model Claude Haiku 5.5 on both envs.
How the spec works: the Agent node's picker on NG only offers tools already attached under TOOLS (known gap, covered in another journey; recorded as D1). So the spec attaches under TOOLS first (`+ Agent` / `+ Pipeline`) and carries on, so D1 does not block the other checks. TMS cases are unchanged.

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed sub-agent, sub-pipeline, Swarm agent, 4-tier chain T1→T2→T3→T4 and two parent pipelines (API) | same over the old API | fixtures exist | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-0.png) |
| 1 | Parent A, AskAgent node: open the picker with nothing attached, attach the sub-agent under TOOLS, open the picker again | picker lists all project agents at once; a pick binds it ([j5-a-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j5-a-4.png), `j5-a-9.png`) | picker lists the sub-agent without attaching it first **[D1]**; after attaching it is listed, no validation error | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-1.png), `j5-1-picker-before.png`, `j5-1-picker-after.png` |
| 2 | Chat with parent A: "say hello code <CODE>", expand the thinking steps | `Ref: QA5-<RUN>-AGENT` + code; child step with its model call ([j5-think-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j5-think-2.png)) | same marker and code; thinking steps name the sub-agent step; no `chat_history` passed | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-2.png), `j5-2-thinking.png` |
| 3 | Parent B, AskPipe node: attach the sub-pipeline under TOOLS, open the picker | Pipelines group; binds at once ([j5-b-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j5-b-2.png), `b-3`) | listed under TOOLS and in the picker; node valid | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-3.png), `j5-3-picker.png` |
| 4 | Chat with parent B, expand the thinking steps | `Ref: QA5-<RUN>-PIPE` + code ([j5-b-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j5-b-5.png)) | same marker and code; thinking steps name the sub-pipeline step | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-4.png), `j5-4-thinking.png` |
| 5 | Attach the Swarm agent under TOOLS; open the picker | listed but greyed, exact tooltip, click selects nothing ([j5-swarm-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j5-swarm-5.png), `swarm-6`) | an alert says Swarm agents cannot be added as a tool; the picker does not offer it | [j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5.png), `j5-5-swarm-alert.png`, `j5-5-picker.png` |
| 6 | Attach the 3-tier agent T2 and the 4-tier agent T1; open the picker, hover T1 | T1 greyed with the nesting tooltip; T2 selectable ([j5-nest-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j5-nest-2.png), `j5-nest-3.png`) | T1 greyed with the exact tooltip **[D2]** | [j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6.png), `j5-6-attach-t1.png`, `j5-6-picker.png`, `j5-6-editor.png` |
| 7 | Open a pipeline whose Agent node has `chat_history` in `input_mapping` | not flagged; node only says "Agent not found" while the tool is unbound ([j5-chathist-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j5-chathist-1.png)) | info: NG editor reports it | [j5-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-7.png) |

Control for J5: `specs/ctrl-j5-tools-list.js` → PASS: the TOOLS "+ Agent" menu on the same pipeline lists the same agent ([ctrl-j5-tools-list-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/ctrl-j5-tools-list-1.png)), so the data exists and only the node picker is empty.
Corrected along the way: my first draft rewrote the step 5 expectation to match NG. That was wrong; the TMS and old-app expectation was restored. Not an expectation change.
Docs vs observed: EliteaSkills shows `chat_history: {type: fixed, value: []}` on an `agent` node. NG flags it ("chat_history is not an allowed child variable name") and blocks Save; the old app did not flag it (not saved or run there). Open question, see REPORT P2.

#### J5 — TMS cases checked (dev = source of truth)
Re-run 2026-12-17/18 (counts and rows from this re-run, see reports/pipeline/2026-12-18-bhargavipatel22.md).
Cases in plan: 11 · Run: 10 · Same: 2 · Differs: 7 · Blocked: 0 · Not run: 1

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0802 | Agent node runs a sub-agent / sub-pipeline | child runs, marker + task come back, thinking steps show it | WORKS | DIFFERS | Dev: parent A returns `Ref: QA5-12091959-AGENT` + code, thinking steps name the child ([rr5-run-a.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr5-run-a.png)). NG: node picker lists and binds the child at once, but Save fails ("Failed to add agent/pipeline ... Invalid project, application, or version identifier for application relation"), tools stay empty. With the relation made by API the run is refused: "This agent turn requires the current execution path." Details for support: Message ID 33c7c60d-...-error is the 0805 chain; parent A/B runs j5-2, j5-4 show the same text | #3541 FIXED (picker); #2020 STILL REPRODUCES (closed); BUG-rr5-1-agent-node-picker-save-fails.md |
| ELITEA-4831 | Normal agent selectable, saved, runs | picker lists it, selecting saves, runs | WORKS | DIFFERS | Selectable and shown under TOOLS ("Used by AskAgent") but Save is refused (D5), nothing persists, run refused as above | BUG-rr5-1-agent-node-picker-save-fails.md |
| ELITEA-4828 | Swarm agent listed disabled with tooltip | greyed row, exact tooltip | WORKS | SAME | Swarm row greyed with the exact "Swarm Mode ... only supported in direct chat" tooltip (j5-5, D3 not reproduced) | #3541 FIXED |
| ELITEA-4829 | Search finds the disabled Swarm agent, stays disabled | `sw` filters, row greyed, clearing restores list | WORKS | SAME | Dev: full name finds the greyed Swarm row with tooltip (today), `sw` lists the Swarm agents ([rr5-sw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr5-sw.png); greyed + tooltip verified 12-10 and for the full name today). NG: `sw` still shows the Swarm agent greyed (not "No agents found"), clearing restores the full list with the row still greyed (run 16 checks, [j5-5-search-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5-search-cleared.png)) | #3541 FIXED |
| ELITEA-4830 | 4-tier disabled with tooltip; 3-tier selectable | T1 greyed with tooltip, T2 selectable | WORKS | DIFFERS | T2 selectable (SAME). T1 (4 tiers) is a normal row, no tooltip. Owner (#3542, 12-11): limit is 6 tiers since #3213, TMS 4830 assumes 3. Dev still shows the 3-tier tooltip. Save + reload not run (D5) | #3542 (closed, by design: accepted by QA) |
| ELITEA-4832 | Nesting state follows the default version | greyed at base, enabled at v-shallow, greyed again at base | WORKS | DIFFERS | MANUAL (spec failed 5x: run 16 version-menu locator, run 17 crashed on a leave-page dialog; evidence/j5-manual-4832-*.png). Dev (old/rr5-t1-*.png): base default = greyed + nesting tooltip; v-shallow default = enabled, selectable; base again = greyed + tooltip. NG: the default switched correctly (API default_version_id base 1325 -> v-shallow 1339 -> base 1325) but T1 is a normal enabled row, no tooltip, in all three states | #3542 (closed, by design: accepted by QA) |
| ELITEA-4833 | Swarm toggle changes availability; Swarm reason wins over nesting | on = Swarm tooltip, off = enabled, on = Swarm tooltip; T1 with Swarm on shows the Swarm tooltip | TMS OUTDATED: steps 1-3 as TMS; step 4 the 4-tier T1 with Swarm on shows the NESTING tooltip, not the Swarm one (twice) | DIFFERS | MANUAL (spec failed 5x: see 4832; evidence/j5-manual-4833-*.png). NG steps 1-3 SAME as dev (greyed + exact Swarm tooltip, enabled when off, greyed again). Step 4: NG T1 with Swarm on shows the Swarm tooltip (as the TMS says), dev shows the nesting tooltip. Cleaned up (Swarm off) | none (NG matches TMS; minor, not a bug) |
| ELITEA-0804 | Nested sub-agent pipeline in a team project | chain runs, no checkpointer error | NOT RUN: no team project with write access (QA decision) | NOT RUN: no team project with write access (QA decision) | Precondition missing | none |
| ELITEA-0805 | Nested sub-agent pipeline, private project | parent agent -> sub-agent -> pipeline completes, no checkpointer error | WORKS | DIFFERS | MANUAL (spec failed 5x: run 17 crashed before step 12; [j5-manual-0805-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-manual-0805-run.png)). Dev ([rr5-o805-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr5-o805-agent.png)): thinking steps name the sub-agent and the pipeline, reply "Hello, code QA5T1218". NG (chat with the parent agent, relations linked by API): "This agent turn requires the current execution path." Details for support: Message ID 33c7c60d-6a1a-410b-8b1b-c84f2b6fd0e2-error, "Share this reference with your administrator. Detailed diagnostics are available to operators in service logs." No reason named. No checkpointer error | #2020 STILL REPRODUCES (closed) |
| ELITEA-0818 | Cleared chat_history shows empty, not [] | field blank after clearing, key absent in YAML | TMS OUTDATED: the dev Agent node panel has no chat_history field (only TASK); the saved YAML keeps `chat_history: []` | PARTLY RUN: steps 1-2 only | MANUAL (spec failed 5x: run 17 crashed before step 10; [j5-manual-0818-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-manual-0818-node.png)). NG matches dev: no chat_history field in the panel, node valid, no error banner, saved YAML keeps chat_history. Steps 3-7 (clear / re-enter) cannot be done in either UI: no field. Old BUG-pj5-4 (NG rejected chat_history) is FIXED (run 15 step 7) | BUG-pj5-4 FIXED |
| ELITEA-0823 | Missing input_mapping fields surface an error | error naming the missing field, all 3 variants | TMS OUTDATED: (a) no task and (c) empty mapping: node "Not configured", Test Pipeline disabled even after Save; (b) no chat_history only: runs fine, `Ref: QA5-12091959-AGENT` | DIFFERS | MANUAL (spec failed 5x: see 4832; evidence/j5-manual-0823*-run.png). NG: no variant is flagged in the editor (no "Not configured", no issue list; Save/Discard enabled = "unsaved changes" prompt on opening), and all three runs are refused: "This agent turn requires the current execution path." Details for support: (a) Message ID dbc7a651-2bad-4ff9-8f6d-7c3f7e055c48-error, (b) 89bd1c4e-cb58-45cc-ba19-203e5ef0785b-error, (c) no Message ID line in the captured text. Same refusal as 0802/0805, so the run result hides whether the mapping is validated | #2020 STILL REPRODUCES (closed); BUG-rr5-2-agent-node-missing-task-not-flagged.md |

#### J5 — Extra features in NG and notes (not defects)
- The thinking steps of a delegated Agent node show the child step and its text in NG; dev adds per-step timing and a model-call row. Minor, not filed.
- A Swarm Mode agent is not listed (greyed with a tooltip) in the Agent node picker in NG; the Agents form has a closed issue for the same area (#3425). To be looked at again later; not filed from this round.
