> Published 2026-12-18 by bhargavipatel22. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/pipeline/`](../../evidence/pipeline/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-pipeline`.

# pipelines: re-run of all 16 journeys on demo.elitea.ai (2026-12-17)

Scope: re-run of UJ-PIPELINE-001..016 after the NG fixes in v7.11.0-v7.13.0 (all Plan 1 and Plan 2 bugs closed by 2026-12-16).
Dev (https://dev.elitea.ai, the QA's own project) is the source of truth; NG = https://demo.elitea.ai, a private project.
Earlier reports (other days, unchanged): [2026-12-09](2026-12-09-bhargavipatel22.md), [2026-12-14](2026-12-14-bhargavipatel22.md).
**The case tables and counts on each UJ-PIPELINE journey page are from this re-run (2026-12-17/18) and this report.**
QA: bhargavipatel22 · Build: demo bundle index-c-7UEJYb.js (2026-12-17), latest release v7.13.0 / v7.14.0-nightly.20261217

## Verdicts

No journey is PASS end to end on NG; every journey has at least one confirmed deviation from dev. "Fixed" = a check tagged with the old defect passed (`Dn: not reproduced`). "Still reproduces" = issue closed, behaviour still there.

| # | Journey | Verdict | Run | Fixed since last run | Still reproduces | By design (owner) | New |
|---|---|---|---|---|---|---|---|
| J1 | Build, save and run a pipeline with an LLM node (UJ-PIPELINE-001) | **PARTIAL** · run FAIL (steps 0-15 pass, step 16 spec fail, 17-18 not run) | `12180050` · evidence/j1-FAIL.webm | #3541, #3545, #3547 (editor), #3548, #3549 | #2930 node id with a space | none | rr1-1, rr1-2 |
| J2 | State variables, f-strings, State modifier, Printer (UJ-PIPELINE-002) | **PARTIAL** · run KNOWN | `12180021` · evidence/j2-KNOWN.webm | #3543 Printer step in timeline | #3543 "Final state" label + Clear step values; #2020 subgraph refused | none | none |
| J3 | Router and Decision nodes (UJ-PIPELINE-003) | **PARTIAL** · run KNOWN | `12180108` · evidence/j3-KNOWN.webm | #3540 Decision Default output | none | none | rr3-1 (Add node menu has no Code) |
| J4 | HITL approve / edit / reject (UJ-PIPELINE-004) | **PARTIAL** · j4 PASS, controls KNOWN | `12180017` · evidence/j4-PASS.webm (controls: ctrl-j4-runtime `12180057`, ctrl-j4-editor `12180107`, ctrl-j4-swarm `12180103`) | #3544 pause bar now shown; HITL panel 1 -> 3 info icons; unchanged cases SAME | #3544 no Run details chip while paused (follow-up #3894); #2020 second-HITL resume + Swarm refused; #3790 Save stays enabled | none | none |
| J5 | Agent node: call a sub-agent / sub-pipeline (UJ-PIPELINE-005) | **PARTIAL** · last full run KNOWN, run 17 crashed (5 rows MANUAL) | `12180136` KNOWN, `12181223` FAIL · evidence/j5-KNOWN.webm (run 15), attempts/j5-try16-FAIL.webm | #3541 picker lists + binds agents; Swarm row greyed with tooltip; 4829 search; chat_history no longer blocks | #2020 parent→child run refused | #3542 6-tier limit | #4077 (with former rr16-1), rr5-2 |
| J6 | Carry-over: HITL editor tail, Swarm + HITL, subgraph state (UJ-PIPELINE-006) | **PARTIAL** · run KNOWN | `12181212` · evidence/j6-KNOWN.webm | #3788 delete of added HITL node | #2020 every Swarm turn + Agent-node parent run refused | none | none |
| J7 | Toolkit node and MCP node (UJ-PIPELINE-007) | **PARTIAL** · run KNOWN | `12172302` · evidence/j7-KNOWN.webm | #3541, #3545, #3783 (Used by) | #3783 MCP mapping | #3783 empty node blocks Save, #3784 Discard leaves editor | rr7-1 |
| J8 | Versions and the version selector (UJ-PIPELINE-008) | **PARTIAL** · run KNOWN | `12181031` · evidence/j8-KNOWN.webm | none | #3789 label + default order, #3790, #900, #917 | none | none |
| J9 | YAML view and two-way sync (UJ-PIPELINE-009) | **PARTIAL** · run FAIL (5 of 5, all failed checks D-tagged except one locator; 0825, 4717 MANUAL) | `12181105` · evidence/j9-FAIL.webm | #3785 copy notice + node YAML errors; #3781 resume after interrupt_after; Discard label; in-editor Test panel | #3781 interrupt_before resume; #3785 structured_output / Ctrl+H; #3790; #2930 | #3784 Discard leaves editor | none |
| J10 | Export, import, fork (UJ-PIPELINE-010) | **PARTIAL** · run KNOWN | `12181049` · evidence/j10-KNOWN.webm | #3464 nested agents export/import; #3787 part (dev file imports clean) | #3787 export lacks pipeline_settings, thin fork dialog | none | #4078 |
| J11 | Triggers: types, defaults and resets (UJ-PIPELINE-011) | **PARTIAL** · run KNOWN (spec on disk newer; 0868, 0887 by hand) | `12181219` · evidence/j11-KNOWN.webm | #3782 part: GitHub curl shows X-Hub-Signature-256 | #3782 D1 Printer on Schedule saves silently, D2 no "Trigger: Chat Message" info row, D4 dropdown | none (Trigger placement: QA drop) | none |
| J12 | Webhooks and schedules (UJ-PIPELINE-012) | **PARTIAL** · run KNOWN | `12181150` · evidence/j12-KNOWN.webm | #3782 D1 type choice, D2 X-Webhook-Token, D3 run labels, D4 raw body | #3782 D5 (1-minute schedule accepted), D6 (schedule time zone UTC) | none | none |
| J13 | Code node: run, debug, state access (UJ-PIPELINE-013) | **BLOCKED** · run KNOWN | `12181144` · evidence/j13-KNOWN.webm | none | #3780 (save refused: no code sandbox), #3791 (names rejected), #2930 | none | none |
| J14 | Run details and run history (UJ-PIPELINE-014) | **PARTIAL** · run FAIL (5 of 5; 1 check manual) | `12181326` · evidence/j14-FAIL.webm | #3786 (messages), #3549 | #3543, #3792 | none | none |
| J15 | Dashboard and canvas operations (UJ-PIPELINE-015) | **PARTIAL** · run FAIL (6th; steps 1-12 pass, 4719 MANUAL) | `12181141` · evidence/j15-FAIL.webm | #3793 pin to top | #3790 duplicate toast; #2930 LLM_2 naming | none | none |
| J16 | Agent node (NG side) and create/chat regression (UJ-PIPELINE-016) | **PARTIAL** · run KNOWN | `12181208` · evidence/j16-KNOWN.webm | #3550 chat_history; #3395 created agent joins chat; #3541; Version select (#3609) | none | #3542; 0823 Save block | #4077 (merged rr16-1) |

Table counts (`journey_table.py check`, all 16 pass): J1 22/20 same/2 differs · J2 16/12/4 · J3 7/6/1 · J4 30/16/13 · J5 10 run/2/7, 1 not run · J6 15/8/7 · J7 9/4/5 · J8 14/5/9 · J9 11/2/9 · J10 6/1/5 · J11 14/5/9 · J12 15/10/3 · J13 14 run/0/2, 12 blocked · J14 9/4/4, 1 blocked · J15 14/5/9 · J16 7/4/3. Total 213 rows run: 104 SAME, 92 DIFFERS, 13 BLOCKED, 4 counted as run with dev TMS OUTDATED / PARTLY RUN; 1 NOT RUN (J5 0804).

## Manual fallback (spec could not finish the case; done by hand, evidence attached)
| Journey | Case | Why the spec failed | Evidence |
|---|---|---|---|
| Journey | Case | Why the spec failed | Evidence |
| J1 | 0803, 0793, 0795, 0797, 0798, 0788, 2045, 0913, 0914, 0929, extra, #2930 | spec failed 5x: run 1 locators, run 2 beforeunload dialog, run 3 page left the editor (not reproducible), run 4 chat panel closed, run 5 toolkit picker `fill` timeout in step 16; steps 17-18 never ran | evidence/j1-manual-*.png |
| J14 | 2452 (Bump counter), 2070 (input/response) | spec failed 5x: run 1 seed (Code node 422), run 2 chat panel button gone, run 3 return navigation + clipped evidence, runs 4-5 collapsed state rows | evidence/j14-manual-*.png |
| J15 | 4719 | spec failed 5x: MCP picker / timeouts in step 13 (runs 12181107-12181141 | evidence/j15-manual-4719-*.png |
| J5 | 4832, 4833, 0818, 0823, 0805 | QA spec budget used up: run 16 version-menu locator bug in step 8, run 17 crashed on a leave-page dialog in step 11; steps 8-12 are in the spec but never produced a recorded verdict | evidence/j5-manual-*.png |

## Differences the owner accepted (by design, accepted by QA 2026-12-17: not bugs)
| Issue | Journey | Dev | NG | Owner comment |
|---|---|---|---|---|
| [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) | J7 (0790, 0788, 2065) | cleared Toolkit/MCP node saves as "Not configured", tool leaves TOOLS | "This pipeline cannot be saved", Save disabled | "the editor saves only pipelines the runtime can run" |
| [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) | J7 (4718) | Discard asks, drops unsaved nodes, stays in the editor | Discard leaves the editor | "users were stranded on the edit page before" |
| [#3542](https://github.com/elitea-ng/elitea-platform/issues/3542) | J5 (4830, 4832) | 4-tier agent T1 greyed with the 3-tier nesting tooltip | T1 is a normal row, no tooltip | "the agent nesting limit has been 6 tiers since #3213, so test case ELITEA-4830 needs updating" |

## Overall summary: how well the pipeline area works on NG

What this round covered: all 16 journeys, 213 TMS rows, each walked on dev first and verified on NG by a spec run (video, PNG per step, JSON). 22 rows were finished by hand after the spec ran out of attempts (§Manual fallback). Short answer: **building and editing a simple pipeline works** (create, nodes, state, Router/Decision, HITL single pause, YAML, export, webhooks). **Running anything that calls another agent or pipeline does not work**, **Code nodes cannot be used on demo at all**, and many closed issues are only partly fixed.

| Area (journeys) | Works on NG | Still broken (issue, status) | Why (context for "why is this area weak") |
|---|---|---|---|
| Build, save, LLM node, state (J1, J2) | create/save with name only, model, json state, f-strings, State modifier, Printer step in Run details | #2930 node ids with spaces refused (closed); #3543 "Final state" label, Clear step shows no messages (closed); state resets every run (dev carries it over) | NG enforces a stricter id grammar and a new run-state model; the label and the messages view were changed, not restored |
| Router / Decision (J3) | all routing cases SAME, #3540 Default output fixed | Add-node menu has no Code (rr3-1, see Code row) | — |
| HITL (J4, J6) | approve / edit / reject, routes, YAML sync, pause bar (#3544), delete HITL node (#3788) | #2020 resume after a 2nd HITL pause refused; #3544 no Run-details chip while paused → #3894 (open); #3790 Save stays enabled | resume of a nested / second interrupt goes through the same refused execution path as #2020 |
| Agent node, sub-agents, sub-pipelines, Swarm (J5, J6, J16) | picker lists all agents and binds the pick (#3541), Swarm row greyed, chat_history no longer blocks (#3550), Version select exists | **#2020** every agent turn with an application tool (pipeline or agent child, Swarm) refused: "This agent turn requires the current execution path." (closed 12-17 as fixed); Swarm switch "Not available on this worker"; #4077 pick + Save fails; #4077 (merged rr16-1) Version "None" → INVALID_INPUT | Control 12-18 : a plain agent and a pipeline alone run; the refusal appears as soon as an application tool is attached, no reason is shown (Message ID only), not caused by missing credentials (#4028). The demo worker does not offer the execution path that nested calls need. This is the biggest functional gap of the area. |
| Toolkit / MCP nodes (J7) | pickers list project toolkits/MCPs, switching detaches, "Used by" chips | #3783 MCP node has no input mapping (closed, owner asked to reopen if seen on v7.13+: seen); rr7-1 cleared toolkit stays in TOOLS | — |
| Versions (J8) | create, switch, set default, delete | #3789 label / default moved to top, #900 row format, #917 widths, #3790 (all closed); pin + per-row default → #3894 (open) | the version selector was redesigned; the closed issues were answered with the new design, the parts matching dev were moved to #3894 |
| YAML view (J9) | two-way sync, copy notice, node YAML validation (#3785 part), resume after `interrupt_after` (#3781 part) | #3781 Continue after `interrupt_before` refused (RECOVERY_FRONTIER_UNSUPPORTED); #3785 no `structured_output: false`, no Ctrl+H; #3790; #2930 | same runtime gap as #2020 for the before-interrupt recovery |
| Export / import / fork (J10) | nested agents round trip (#3464), dev's file imports | #3787 export lacks `pipeline_settings`, thin fork dialog; #4078 own export after a UI save refused (`max_tokens: -1`) | — |
| Triggers, webhooks, schedules (J11, J12) | webhook types, X-Webhook-Token, GitHub signature curl, raw body, run labels (#3782 D1-D4) | #3782 (closed, "fixed by #3854/#3849"): schedule every minute accepted (5-min floor missing), schedule time zone UTC, Printer on Schedule saves silently, no "Trigger: Chat Message" info row | the triggers were moved onto the entry node (NG design); validation promised in #3854 is not in the build |
| Code node (J13, J14 0830, J9, J10, J15 fixtures) | panel opens (2009) | **#3780 closed as "fixed by #3848"**: the fix makes NG refuse Code nodes when the deployment has no sandbox; demo has none (#3880 / #3881 open). 12 of 14 J13 rows BLOCKED, Code missing from the Add-node menu | not a product defect in the code path itself, an environment gap: no code sandbox on demo. Until #3880 is done nothing about Code nodes can be verified on NG. |
| Run details / history (J14) | input message + response shown (#3786), json state runs (#3549) | #3543 (closed), #3792 3 outputs without Structured output refused (closed); filters → #3941 (open) | — |
| Dashboard / canvas (J15) | pin to top (#3793), copy, Discard, minimap, drag | #3790 no duplicate toast; #2930 `LLM_2` naming; menu items → #3894 | — |

Owner follow-ups still open (parts of closed issues moved there): #3894 (version pin, run chip, run history parity), #3941 (Run history filters), #4028 (credentials), #3608, #3880 / #3881 (code sandbox).

## Additional minor findings (not filed)
| Id | What | Priority (QA) |
|---|---|---|
| rr1-1 | New Pipeline form has no Tags / Editor notes (added later in the editor) | very low |
| rr1-2 | spaces-only Name enables Save while focused | very low |
| rr3-1 | Add-node menu has no Code (likely the #3848 sandbox refusal hiding it; would be "by design" if the owner confirms) | very low |
| rr7-1 | toolkit cleared from every node stays in TOOLS as "Not used by any node" | very low |
| rr5-2 | Agent node with no `task` not flagged (dev: "Not configured"); seen only with an API-made relation because #4077 blocks the UI route | low; confirm after #4077 is fixed |

Functional findings filed 2026-12-18: **#4077** Agent node Version stays "None" after a pick, so Save fails ("Invalid ... version identifier for application relation") and the run is refused INVALID_INPUT; one cause, proven by the J16 runs (no Version pick = both symptoms, `base` picked = both gone); P1. **#4078** own export after a UI save refused on import (`max_tokens: -1`); P2.

## Dropped / by design (do not re-raise in later runs)
| Item | Journey / case | Decision |
|---|---|---|
| #3783 cleared Toolkit/MCP node blocks Save ("editor saves only pipelines the runtime can run") | J7 0790, 0788, 2065 | owner by design, QA accepted |
| #3784 Discard leaves the editor | J7 4718, J9 | owner by design |
| #3542 agent nesting limit 6 tiers (T1 is a normal picker row) | J5 4830, 4832; J16 | owner by design; TMS 4830 outdated |
| #3781 Interrupt before/after toggles and new node types (Aggregate, Map, Parallel, SplitOut, DB, HTTP) | J9, J15 | owner: intended |
| #3402 agent history shows test runs only | — | owner: intended |
| #3780 / #3848 Code refused without a sandbox | J13 | owner: refusal is the fix; test again when #3880 gives demo a sandbox |
| Agent node with missing input_mapping blocks Save | J16 0823 | QA drop |
| Trigger field above BASIC, no banner | J11 0888 | QA drop |
| Wording and cosmetic differences: dialog texts (node/edge delete, share link), node default name LLM_1, YAML key order/quoting, extra export keys, Enter in a fresh chat panel, Run details dot spacing, add-node menu counts, wrong webhook secret 401 (dev 404, dev is wrong) | J8-J15 | QA drop |
| Redesigned layout (noted, not bugs): HITL Input under ADVANCED, route to END prints "Pipeline completed.", import in side panel + Done dialog + toast, Code panel Language/Debug, grouped Toolkit/MCP mapping and multiselect Input/Output, chat panel must be expanded for the run chip, dashboard controls in a right panel, live search, table columns, delete-version dialog | J6-J15 | note only |
| Minor, assumed by design (no exact dev-equivalent or NG matches TMS): HITL card without Approve/Edit/Reject handles, HITL panel 3 info icons (dev 9), F-String to Fixed clears text (TMS expects it), 4-tier Swarm agent shows the Swarm tooltip (TMS text), API-seeded toolkit pipelines refused INVALID_INPUT (UI route runs, cause not isolated), webhook + schedule on one node, secret can be revealed again | J1, J4, J5, J11 | minor, not raised |
| Paused run kept after refresh (NG better than dev) | J4 1346 | drop |
| Reserved state names accepted silently, API 201 | J2 3426 | same on dev, TMS outdated |
| Delete-version dialog asks to type the name | J8 2003 | QA: not a bug |
