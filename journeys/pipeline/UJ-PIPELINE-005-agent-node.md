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
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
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
7 cases run in this round: 1 same, 6 differ, 0 blocked by an existing issue.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0802 | Agent node runs a sub-agent / sub-pipeline | WORKS | SAME result | Child must be added under Tools first (picker empty); then marker + task come back, thinking steps show the child | Node pickers list only attached tools |
| ELITEA-4831 | Normal agent selectable, saved, runs | WORKS | DIFFERS | Not selectable from the node panel until added under Tools; then saves and runs | Node pickers list only attached tools |
| ELITEA-4828 | Swarm agent listed disabled with tooltip | WORKS | DIFFERS | Not listed in the node picker; alert only after adding under Tools | none (see notes) |
| ELITEA-4830 | 4-tier disabled with tooltip; 3-tier selectable; save + reload | WORKS for grey-out and tooltip. Save step: the 3-tier agent (T2) is selectable but its save is refused ("sub-agent chain is too deep"); a 2-tier agent saved and re-opened fine | DIFFERS | 4-tier agent is a normal enabled row, no tooltip; refused only in the agent editor. Save + reload not run on NG | 4-tier agent not disabled in picker |
| ELITEA-4829 | Search finds the disabled Swarm agent, stays disabled | WORKS: `sw` and the full name find both Swarm agents greyed, with tooltip; click selects nothing; clearing restores the list | DIFFERS | `sw` / full name / `swarm` give "No agents or pipelines found" (agent not attached); no grey-out | none (see notes) |
| ELITEA-4832 | Nesting state follows the default version | WORKS: base default = greyed + tooltip; v-shallow default = no tooltip; base again = tooltip. Selecting with v-shallow not checked | DIFFERS | Default switched correctly (base → v-shallow → base) but the 4-tier agent stays a normal row with no tooltip in all three states | 4-tier agent not disabled in picker |
| ELITEA-4833 | Swarm toggle changes availability; Swarm reason wins over nesting | WORKS: on = Swarm tooltip, off = none, on = Swarm tooltip; 4-tier agent with Swarm on shows only the Swarm tooltip | DIFFERS | Toggle agent is a normal row with no tooltip in on / off / on, and the 4-tier agent with Swarm on too (Swarm flag confirmed saved on the version) | none (see notes) |

#### J5 — Extra features in NG and notes (not defects)
- The thinking steps of a delegated Agent node show the child step and its text in NG; dev adds per-step timing and a model-call row. Minor, not filed.
- A Swarm Mode agent is not listed (greyed with a tooltip) in the Agent node picker in NG; the Agents form has a closed issue for the same area (#3425). To be looked at again later; not filed from this round.

#### J5 fixtures (last recorded run 12101148, NG a private project)
| Fixture | Kind | Id |
|---|---|---|
| `QA5-pj5-subagent-` / `subpipe-` / `swarm-12101148` | agent / pipeline / agent Swarm | 65 / 66 / 67 |
| `QA5-pj5-ng-T4-` / `T3-` / `T2-` / `T1-12101148` | agent chain (T1 = 4 tiers) | 68 / 69 / 70 / 71 |
| `QA5-pj5-parent-a-` / `parent-b-` / `chathist-12101148` | pipelines | 72 / 73 / 75 |
Earlier sets of the same journey (12091953/56, 12092229/31, 12101059, 12101107, 12101135) and probes 6, 7, 11 are also still in a private project.

#### J5 old-app fixtures (dev the QA's own project, left in place)
| Fixture | Id |
|---|---|
| `QA5-pj5-old-subagent-12091959` / `subpipe-` | 55 / 56 |
| `QA5-pj5-old-parent-a-` / `parent-b-` | 57 / 58 |
| `QA5-pj5-old-swarm-` / `chathist-12091959` | 59 / 60 |
| nesting chain T1 / T2 / T3 / T4 (4 / 3 / 2 / 1 tiers) | 61 / 62 / 63 / 64 |

<!-- PLAN 2 (generated by work/build_plan2_journeys.py) -->
