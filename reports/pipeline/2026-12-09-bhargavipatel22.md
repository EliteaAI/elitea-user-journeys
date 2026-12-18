> Published 2026-12-09 by bhargavipatel22. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/pipeline/`](../../evidence/pipeline/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-pipeline`.

# pipelines: re-run of all 16 journeys on demo.elitea.ai (2026-12-17)

Scope: re-run of UJ-PIPELINE-001..016 after the NG fixes in v7.11.0-v7.13.0 (all Plan 1 and Plan 2 bugs closed by 2026-12-16).
Dev (https://dev.elitea.ai, the QA's own project) is the source of truth; NG = https://demo.elitea.ai, a private project.
Previous report: `work/REPORT-2026-12-15.md` (published as reports/pipeline/2026-12-09 and 2026-12-14). Rules of this run: PLAN.md §RE-RUN 2026-12-17.
QA: bhargavipatel22 · Build: demo bundle index-c-7UEJYb.js (2026-12-17), latest release v7.13.0 / v7.14.0-nightly.20261217

## Verdicts

No journey is PASS end to end on NG; every journey has at least one confirmed deviation from dev. "Fixed" = a check tagged with the old defect passed (`Dn: not reproduced`). "Still reproduces" = issue closed, behaviour still there (`bugs/reopen-candidates.md`).

| # | Journey | Verdict | Run | Fixed since last run | Still reproduces | By design (owner) | New |
|---|---|---|---|---|---|---|---|
| J1 | Build, save and run a pipeline with an LLM node (UJ-PIPELINE-001) | **PARTIAL** · run FAIL (steps 0-15 pass, step 16 spec fail, 17-18 not run) | `12180050` · evidence/j1-FAIL.webm | #3541, #3545, #3547 (editor), #3548, #3549 | #2930 node id with a space | none | BUG-rr1-1, BUG-rr1-2 |
| J2 | State variables, f-strings, State modifier, Printer (UJ-PIPELINE-002) | **PARTIAL** · run KNOWN | `12180021` · evidence/j2-KNOWN.webm | #3543 Printer step in timeline | #3543 "Final state" label + Clear step values; #2020 subgraph refused | none | none |
| J3 | Router and Decision nodes (UJ-PIPELINE-003) | **PARTIAL** · run KNOWN | `12180108` · evidence/j3-KNOWN.webm | #3540 Decision Default output | none | none | BUG-rr3-1 (Add node menu has no Code) |
| J4 | HITL approve / edit / reject (UJ-PIPELINE-004) | **PARTIAL** · j4 PASS, controls KNOWN | `12180017` · evidence/j4-PASS.webm (controls: ctrl-j4-runtime `12180057`, ctrl-j4-editor `12180107`, ctrl-j4-swarm `12180103`) | #3544 pause bar now shown; HITL panel 1 -> 3 info icons; unchanged cases SAME | #3544 no Run details chip while paused (follow-up #3894); #2020 second-HITL resume + Swarm refused; #3790 Save stays enabled | none | none |
| J5 | Agent node: call a sub-agent / sub-pipeline (UJ-PIPELINE-005) | **PARTIAL** · last full run KNOWN, run 17 crashed (5 rows MANUAL) | `12180136` KNOWN, `12181223` FAIL · evidence/j5-KNOWN.webm (run 15), attempts/j5-try16-FAIL.webm | #3541 picker lists + binds agents; Swarm row greyed with tooltip; 4829 search; chat_history no longer blocks | #2020 parent→child run refused | #3542 6-tier limit | BUG-rr5-1 (with former rr16-1), BUG-rr5-2 |
| J6 | Carry-over: HITL editor tail, Swarm + HITL, subgraph state (UJ-PIPELINE-006) | **PARTIAL** · run KNOWN | `12181212` · evidence/j6-KNOWN.webm | #3788 delete of added HITL node | #2020 every Swarm turn + Agent-node parent run refused | none | none |
| J7 | Toolkit node and MCP node (UJ-PIPELINE-007) | **PARTIAL** · run KNOWN | `12172302` · evidence/j7-KNOWN.webm | #3541, #3545, #3783 (Used by) | #3783 MCP mapping | #3783 empty node blocks Save, #3784 Discard leaves editor | BUG-rr7-1 |
| J8 | Versions and the version selector (UJ-PIPELINE-008) | **PARTIAL** · run KNOWN | `12181031` · evidence/j8-KNOWN.webm | none | #3789 label + default order, #3790, #900, #917 | none | none |
| J9 | YAML view and two-way sync (UJ-PIPELINE-009) | **PARTIAL** · run FAIL (5 of 5, all failed checks D-tagged except one locator; 0825, 4717 MANUAL) | `12181105` · evidence/j9-FAIL.webm | #3785 copy notice + node YAML errors; #3781 resume after interrupt_after; Discard label; in-editor Test panel | #3781 interrupt_before resume; #3785 structured_output / Ctrl+H; #3790; #2930 | #3784 Discard leaves editor | none |
| J10 | Export, import, fork (UJ-PIPELINE-010) | **PARTIAL** · run KNOWN | `12181049` · evidence/j10-KNOWN.webm | #3464 nested agents export/import; #3787 part (dev file imports clean) | #3787 export lacks pipeline_settings, thin fork dialog | none | BUG-rr10-1 |
| J11 | Triggers: types, defaults and resets (UJ-PIPELINE-011) | **PARTIAL** · run KNOWN (spec on disk newer; 0868, 0887 by hand) | `12181219` · evidence/j11-KNOWN.webm | #3782 part: GitHub curl shows X-Hub-Signature-256 | #3782 D1 Printer on Schedule saves silently, D2 no "Trigger: Chat Message" info row, D4 dropdown | none (Trigger placement: QA drop) | none |
| J12 | Webhooks and schedules (UJ-PIPELINE-012) | **PARTIAL** · run KNOWN | `12181150` · evidence/j12-KNOWN.webm | #3782 D1 type choice, D2 X-Webhook-Token, D3 run labels, D4 raw body | #3782 D5 (1-minute schedule accepted), D6 (schedule time zone UTC) | none | none |
| J13 | Code node: run, debug, state access (UJ-PIPELINE-013) | **BLOCKED** · run KNOWN | `12181144` · evidence/j13-KNOWN.webm | none | #3780 (save refused: no code sandbox), #3791 (names rejected), #2930 | none | none |
| J14 | Run details and run history (UJ-PIPELINE-014) | **PARTIAL** · run FAIL (5 of 5; 1 check manual) | `12181326` · evidence/j14-FAIL.webm | #3786 (messages), #3549 | #3543, #3792 | none | none |
| J15 | Dashboard and canvas operations (UJ-PIPELINE-015) | **PARTIAL** · run FAIL (6th; steps 1-12 pass, 4719 MANUAL) | `12181141` · evidence/j15-FAIL.webm | #3793 pin to top | #3790 duplicate toast; #2930 LLM_2 naming | none | none |
| J16 | Agent node (NG side) and create/chat regression (UJ-PIPELINE-016) | **PARTIAL** · run KNOWN | `12181208` · evidence/j16-KNOWN.webm | #3550 chat_history; #3395 created agent joins chat; #3541; Version select (#3609) | none | #3542; 0823 Save block | BUG-rr5-1 (merged rr16-1) |

Table counts (`journey_table.py check`, all 16 pass): J1 22/20 same/2 differs · J2 16/12/4 · J3 7/6/1 · J4 30/16/13 · J5 10 run/2/7, 1 not run · J6 15/8/7 · J7 9/4/5 · J8 14/5/9 · J9 11/2/9 · J10 6/1/5 · J11 14/5/9 · J12 15/10/3 · J13 14 run/0/2, 12 blocked · J14 9/4/4, 1 blocked · J15 14/5/9 · J16 7/4/3. Total 213 rows run: 104 SAME, 92 DIFFERS, 13 BLOCKED, 4 counted as run with dev TMS OUTDATED / PARTLY RUN; 1 NOT RUN (J5 0804).

## Manual fallback (spec could not finish the case; done by hand, evidence attached)
| Journey | Case | Why the spec failed | Evidence |
|---|---|---|---|
| Journey | Case | Why the spec failed | Evidence |
| J1 | 0803, 0793, 0795, 0797, 0798, 0788, 2045, 0913, 0914, 0929, extra, #2930 | spec failed 5x: run 1 locators, run 2 beforeunload dialog, run 3 page left the editor (not reproducible), run 4 chat panel closed, run 5 toolkit picker `fill` timeout in step 16; steps 17-18 never ran | evidence/j1-manual-*.png |
| J14 | 2452 (Bump counter), 2070 (input/response) | spec failed 5x: run 1 seed (Code node 422), run 2 chat panel button gone, run 3 return navigation + clipped evidence, runs 4-5 collapsed state rows | evidence/j14-manual-*.png |
| J15 | 4719 | spec failed 5x: MCP picker / timeouts in step 13 (runs 12181107-12181141, work/J15/rerun-notes.md) | evidence/j15-manual-4719-*.png |
| J5 | 4832, 4833, 0818, 0823, 0805 | QA spec budget used up: run 16 version-menu locator bug in step 8, run 17 crashed on a leave-page dialog in step 11 (work/J5/rerun-notes.md); steps 8-12 are in the spec but never produced a recorded verdict | evidence/j5-manual-*.png |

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
| Router / Decision (J3) | all routing cases SAME, #3540 Default output fixed | Add-node menu has no Code (BUG-rr3-1, see Code row) | — |
| HITL (J4, J6) | approve / edit / reject, routes, YAML sync, pause bar (#3544), delete HITL node (#3788) | #2020 resume after a 2nd HITL pause refused; #3544 no Run-details chip while paused → #3894 (open); #3790 Save stays enabled | resume of a nested / second interrupt goes through the same refused execution path as #2020 |
| Agent node, sub-agents, sub-pipelines, Swarm (J5, J6, J16) | picker lists all agents and binds the pick (#3541), Swarm row greyed, chat_history no longer blocks (#3550), Version select exists | **#2020** every agent turn with an application tool (pipeline or agent child, Swarm) refused: "This agent turn requires the current execution path." (closed 12-17 as fixed); Swarm switch "Not available on this worker"; BUG-rr5-1 pick + Save fails; BUG-rr5-1 (merged rr16-1) Version "None" → INVALID_INPUT | Control 12-18 (`work/rerun-1217/2020-check.md`): a plain agent and a pipeline alone run; the refusal appears as soon as an application tool is attached, no reason is shown (Message ID only), not caused by missing credentials (#4028). The demo worker does not offer the execution path that nested calls need. This is the biggest functional gap of the area. |
| Toolkit / MCP nodes (J7) | pickers list project toolkits/MCPs, switching detaches, "Used by" chips | #3783 MCP node has no input mapping (closed, owner asked to reopen if seen on v7.13+: seen); BUG-rr7-1 cleared toolkit stays in TOOLS | — |
| Versions (J8) | create, switch, set default, delete | #3789 label / default moved to top, #900 row format, #917 widths, #3790 (all closed); pin + per-row default → #3894 (open) | the version selector was redesigned; the closed issues were answered with the new design, the parts matching dev were moved to #3894 |
| YAML view (J9) | two-way sync, copy notice, node YAML validation (#3785 part), resume after `interrupt_after` (#3781 part) | #3781 Continue after `interrupt_before` refused (RECOVERY_FRONTIER_UNSUPPORTED); #3785 no `structured_output: false`, no Ctrl+H; #3790; #2930 | same runtime gap as #2020 for the before-interrupt recovery |
| Export / import / fork (J10) | nested agents round trip (#3464), dev's file imports | #3787 export lacks `pipeline_settings`, thin fork dialog; BUG-rr10-1 own export after a UI save refused (`max_tokens: -1`) | — |
| Triggers, webhooks, schedules (J11, J12) | webhook types, X-Webhook-Token, GitHub signature curl, raw body, run labels (#3782 D1-D4) | #3782 (closed, "fixed by #3854/#3849"): schedule every minute accepted (5-min floor missing), schedule time zone UTC, Printer on Schedule saves silently, no "Trigger: Chat Message" info row | the triggers were moved onto the entry node (NG design); validation promised in #3854 is not in the build |
| Code node (J13, J14 0830, J9, J10, J15 fixtures) | panel opens (2009) | **#3780 closed as "fixed by #3848"**: the fix makes NG refuse Code nodes when the deployment has no sandbox; demo has none (#3880 / #3881 open). 12 of 14 J13 rows BLOCKED, Code missing from the Add-node menu | not a product defect in the code path itself, an environment gap: no code sandbox on demo. Until #3880 is done nothing about Code nodes can be verified on NG. |
| Run details / history (J14) | input message + response shown (#3786), json state runs (#3549) | #3543 (closed), #3792 3 outputs without Structured output refused (closed); filters → #3941 (open) | — |
| Dashboard / canvas (J15) | pin to top (#3793), copy, Discard, minimap, drag | #3790 no duplicate toast; #2930 `LLM_2` naming; menu items → #3894 | — |

Owner follow-ups still open (parts of closed issues moved there): #3894 (version pin, run chip, run history parity), #3941 (Run history filters), #4028 (credentials), #3608, #3880 / #3881 (code sandbox).

## Additional minor findings (new drafts, not filed)
| Draft | What | Priority (QA) |
|---|---|---|
| BUG-rr1-1-new-pipeline-form-no-tags-no-editor-notes.md | New Pipeline form has no Tags / Editor notes (added later in the editor) | very low |
| BUG-rr1-2-new-pipeline-spaces-only-name-enables-save.md | spaces-only Name enables Save while focused | very low |
| BUG-rr3-1-add-node-menu-has-no-code-entry.md | Add-node menu has no Code (likely the #3848 sandbox refusal hiding it; would be "by design" if the owner confirms) | very low |
| BUG-rr7-1-cleared-toolkit-stays-in-tools-not-used.md | toolkit cleared from every node stays in TOOLS as "Not used by any node" | very low |
| BUG-rr5-2-agent-node-missing-task-not-flagged.md | Agent node with no `task` not flagged (dev: "Not configured"); seen only with an API-made relation because BUG-rr5-1 blocks the UI route | low; confirm after rr5-1 is fixed |
| BUG-rr7-2-mcp-node-mapping-still-missing.md | not a new bug: evidence for the #3783 reopen | — |

Functional findings to be raised (QA agreed 2026-12-18): **BUG-rr5-1** Agent node Version stays "None" after a pick, so Save fails ("Invalid ... version identifier for application relation") and the run is refused INVALID_INPUT; one cause, proven by the J16 runs (no Version pick = both symptoms, `base` picked = both gone); P1. **BUG-rr10-1** own export after a UI save refused on import (`max_tokens: -1`); P2.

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

## Not run (with reason)
| Case | Reason |
|---|---|
| J5 ELITEA-0804 | no team project for the QA account (QA decision) |
| J12 3231, 3232 (PARTLY), J8 3278 multi-creator (PARTLY) | need a second account |
| J11 OAuth steps of 0889, 0877 | no OAuth account (QA decision) |
| J11 0887 | dev NOT WORKING (LiteLLM 400 on Haiku and Sonnet); NG done by hand |
| J7 2037 run step, J15 step 8 run | MCP server asks for a login on both apps |
| J7 0788 step 5 | LLM-node toolkit removal, not reached on either app |
| J13 (12 rows), J14 0830 step 8 | no code sandbox on demo (#3880) |
| Viewer role, run lifecycle, errors panel, pipeline as an agent tool, attachments, parallel fan-out, GitLab signing | outside the 16 journeys: planned "missing areas" round |

## Journey blocks

### J12 Webhooks and schedules (UJ-PIPELINE-012) — PARTIAL
- Spec `specs/j12-webhooks-schedules.js`, run `12181150` **KNOWN** (run 4 of 5, FORCE=1; run 1 FAIL spec faults at steps 6 and 10, run 2 killed by low machine memory, run 3 FAIL spec fault in step 2, work/J12/rerun-notes.md). Video `evidence/j12-KNOWN.webm`, JSON `evidence/j12.json`, PNG per step. Dev walk 2026-12-18 (QA5-J12-R-*): webhooks custom/GitHub/GitLab 202 with the right credential, refused calls 404, `*/1` refused, `*/5` ran alone at 11:10 IST, labels `[Webhook triggered: custom]` and `[Scheduled execution triggered]`.
- Table `work/J12/table.md`: 15 · Run: 15 · Same: 10 · Differs: 3 · Blocked: 0 · Not run: 0 (3231/3232 PARTLY RUN: need a second account).
- FIXED (#3782, closed): D1 webhook Type choice (Custom/GitHub/GitLab, UI changes type), D2 `X-Webhook-Token` accepted, D3 run labels, D4 raw POST body reaches the run.
- STILL REPRODUCES (`bugs/reopen-candidates.md`): D5 schedule more often than 5 minutes accepted (dialog Apply enabled; `PUT /pipeline_schedules` `*/1` = 200); D6 schedule Time zone is UTC, not the browser zone (dev Asia/Calcutta). Both closed with #3854 "5-min floor, per-schedule time zone".
- Manual fallback: none. New drafts: none. Fixtures left: NG `QA5-pj12-*-12181121..50` (a private project, pipelines and run chats); dev QA5-J12-R-hookX/hookY/sched (220-222) and webhooks 11-14.

### J7 Toolkit node and MCP node (UJ-PIPELINE-007) — PARTIAL
- Spec `specs/j7-toolkit-mcp-node.js`, run `12172302` **KNOWN** (run 4 with FORCE=1, QA-approved; runs 1-3 failed on spec issues: fixture lookup, collapsed left panel, picker search; see work/J7/rerun-notes.md). Video evidence/j7-KNOWN.webm, JSON evidence/j7.json, step PNGs evidence/j7-0..11*.png.
- Dev walk 2026-12-17: 9/9 WORK (old/rr-j7-*.png). Table: work/J7/table.md (Same 4 · Differs 5).
- Fixed: #3541 (pickers list project toolkits/MCPs/agents), #3545 (switch detaches old toolkit), #3783 "Used by" chips.
- Still reproduces: #3783 MCP node has no input mapping for hub_repo_details (reopen candidate, evidence/j7-ctrl-d3-advanced.png).
- By design (owner): #3783 empty node blocks Save; #3784 Discard leaves the editor.
- New: BUG-rr7-1 a toolkit cleared from every node stays in TOOLS as "Not used by any node" (P3).
- Not run: 0788 step 5 (LLM-node toolkit removal) on both apps; 2037 run step on dev (MCP login).

### J1 Build, save and run a pipeline with an LLM node (UJ-PIPELINE-001) — PARTIAL
- Spec `specs/j1-llm-node.js`, run `12180050` **FAIL** (run 5 of 5, FORCE=1 for runs 4-5 allowed by QA). Steps 0-15 pass (create, save, node edit, model, reload, chat, run chip, 0784-0787 runs); step 16 (toolkits on the LLM node) failed on my picker locator, steps 17-18 never ran. Video evidence/j1-FAIL.webm, JSON evidence/j1.json, PNG per step. Spec checks D7 (spaces-only Name) reproduce on NG.
- Dev walk 2026-12-17/18: 21 of 22 cases WORK (0795 last-toolkit removal PARTLY RUN: dev node panel would not reopen). old/rr-j1-*.png.
- Fixed: #3541 (picker lists unattached toolkits), #3545 (removed toolkit leaves TOOLS), #3547 (Editor notes in the editor), #3548 (Save with Name only), #3549 (Json state saves).
- Still reproduces: #2930 node id with a space (reopen candidate).
- New drafts: BUG-rr1-1 (New Pipeline form has no Tags / Editor notes), BUG-rr1-2 (spaces-only Name enables Save). Minor (not raised): API-seeded toolkit pipelines refused INVALID_INPUT; the UI route runs.
- Manual fallback: 12 rows (see §Manual fallback). Fixtures: see JOURNEYS.md J1.

### J2 State variables, f-strings, State modifier and Printer (UJ-PIPELINE-002) — PARTIAL
- Spec `specs/j2-state-data-flow.js`, run `12180021` **KNOWN** (run 5, FORCE=1 allowed by QA; runs 1-3 failed on my spec: in-page test panel locator, Clear-step click; run 4 KNOWN before the config steps were folded in; see work/J2/rerun-notes.md). Video `evidence/j2-KNOWN.webm`, PNG per step, `evidence/j2.json`.
- Dev walk 2026-12-17: 15/15 cases WORK. Re-run on dev today: chat runs, state carry-over, Run details (Show_reset, After), Clear step values, filters, subgraph, state drawer, system toggles + YAML on/off, `{` list (1332/1336/1338), State modifier panel, API 201 for the three reserved names (old/rr-j2-*.png). Not repeated today: Printer panel read (2039), `{` prefix filter and multiline template save (seen 12-10); see work/J2/gaps.md #5. Table: work/J2/table.md (Same 12 · Differs 3 · Blocked 1).
- Fixed: #3543 Printer step missing from the Run details timeline (now listed).
- Still reproduces: #3543 "Final state" label (dev "After") and Clear step shows no messages values; #2020 Agent node to child pipeline refused with "requires the current execution path" (reopen candidates, evidence/j2-10, j2-11, j2-13).
- Same as dev (not bugs): reserved state name is accepted silently and flips its switch (D1/D2, dev does the same, TMS 3426 outdated); API accepts reserved names (201).
- State carries over between runs on dev (counter 2 → 3), NG resets every run (ELITEA-0847, NG matches the TMS text; QA to confirm).
- Manual fallbacks: none. Fixtures NG a private project: QA5-pj2-state-12180021 (744), QA5-J2-R-{rd 746, clear 748, filters 752, child 754, parent 755, config 759}-12180021; dev the QA's own project: QA5-J2-R-dev-* (ids 203-211, 231). No new bug drafts.

### J4 HITL approve / edit / reject (UJ-PIPELINE-004) — PARTIAL
- Spec `specs/j4-hitl-approve-edit-reject.js`, run `12180017` **PASS** (run 1). Video evidence/j4-PASS.webm, JSON evidence/j4.json, PNG per step evidence/j4-*.png. The other 25 TMS cases run through controls `specs/ctrl-j4-runtime.js` (run 3 `12180057` KNOWN), `ctrl-j4-editor.js` (run 5, FORCE=1 allowed by QA after specs changes, `12180107` KNOWN; runs 1-3 failed on my spec: leave-page dialog, CodeMirror virtualised text, wrong YAML/menu locators) and `ctrl-j4-swarm.js` (run 3 `12180103` KNOWN). Changes: work/J4/rerun-notes.md.
- Dev walk 2026-12-17: all cases WORK (old/rr-j4-*.png). Notes: dev fixture needs Save before Test Pipeline can send; dev has no Stop button while paused (TMS 1360 outdated); a refresh on dev loses the pause.
- Fixed / unchanged: full Approve/Edit/Reject flow, routes-only variants, f-string/fixed messages, YAML sync, entrypoint, End absent from Edit route, persistence all SAME. HITL panel now has 3 info icons (was 1; dev 9).
- Still reproduces: #3544 (closed) no "Run N details" chip while paused: the "Pipeline paused" bar is now there; chip/in-editor history is follow-up #3894 (open). #2020 (closed as fixed 12-17): resume of the second HITL node and every Swarm-agent turn is refused with "This agent turn requires the current execution path." + Message ID, no reason named (evidence/ctrl-j4-runtime-5.png, ctrl-j4-swarm-1.png). #3790 (closed): Save stays enabled after saving (evidence/ctrl-j4-editor-5.png).
- By design (owner): none.
- New: none drafted. Minor differences, not raised: HITL card has no route handles, 3 info icons (dev 9), F-String to Fixed clears the text (as TMS); paused run survives refresh (NG better).
- Manual fallback: none. Fixtures left: NG QA5-pj4-* (pipelines 721, 757, 775, 794 and run-created ones, Swarm agent + pipeline); dev QA5-J4-R-dev-hitl (206), QA5-J4-R-dev-editor (210), QA5-pj4-hitl-12172343 (201, probe leftover, delete not permitted by auto mode).

### J3 Router and Decision nodes (UJ-PIPELINE-003) — PARTIAL
Spec `specs/j3-router-decision.js`, run `12180108`, verdict KNOWN, video `evidence/j3-KNOWN.webm`, JSON `evidence/j3.json`, a PNG per step. Table `work/J3/table.md`: 7 cases, 6 SAME, 1 DIFFERS (2030). Dev walk 2026-12-17/18 on QA's own pipelines 49/51.
- #3540 (Decision no Default output): FIXED, the D2 check passes.
- New: Add node menu has no Code entry (dev has it; J15 saw it on 12-15). Draft `bugs/BUG-rr3-1-add-node-menu-has-no-code-entry.md`, no open or closed duplicate.
- Retry history: runs 1-3 spec bugs (edge count check, drag onto empty canvas), runs 2, 4 and 5 were disturbed by a stale leave-page prompt and overlapping runs in one browser (hypothesis, not verified) and are not used. Run 6 and 7 spec fixes, run 8 PASS, run 9 KNOWN after adding the Code check. FORCE=1 from run 4 on, cap raised by QA. Details `work/J3/rerun-notes.md`.
- No manual fallback. Fixtures: QA5-pj3-* on NG a private project and probe pipelines (see JOURNEYS.md J3 fixtures).

### J5 Call a sub-agent or sub-pipeline, Agent node (UJ-PIPELINE-005) — PARTIAL (MANUAL rows)
Spec `specs/j5-agent-node.js` (steps 0-12). Recorded NG runs: run 15 `12180136` KNOWN (steps 0-7, `evidence/attempts/j5-try15-KNOWN.webm`); run 16 `12181223` FAIL (steps 0-7 + 4829 search checks, step 8 locator bug; `evidence/attempts/j5-try16-FAIL.json`); run 17 crashed on a leave-page dialog (crash record moved to `evidence/attempts/j5-try17-FAIL-crash.json`; `evidence/j5.json` + `j5-KNOWN.webm` = run 15, the last complete record). Table `work/J5/table.md`: 11 cases, 10 run (2 SAME, 7 DIFFERS, 1 more with dev TMS OUTDATED), 1 NOT RUN (0804, no team project, QA decision).
- **Manual fallback** (QA budget FORCE=1 used up): 4832, 4833, 0818, 0823, 0805 — `MANUAL (spec failed 5x: run 16 version-menu locator, run 17 leave-page dialog crash; evidence/j5-manual-*.png)`. Dev walked first for each (`old/rr5-*.png`).
- FIXED: #3541 picker lists unattached agents and binds the pick (D1, D4), Swarm row greyed with the exact tooltip (D3), 4829 partial `sw` search + clear (SAME), old BUG-pj5-4 chat_history no longer blocked.
- New drafts: `bugs/BUG-rr5-1-agent-node-picker-save-fails.md` (pick then Save: "Failed to add agent/pipeline ... Invalid project, application, or version identifier for application relation"); `bugs/BUG-rr5-2-agent-node-missing-task-not-flagged.md` (no `task` mapping not flagged, dev shows "Not configured"). No open or closed duplicate.
- Still reproduces: #2020 (closed) "This agent turn requires the current execution path." on 0802, 0805, 0823 (no reason named). Details for support IDs: 0805 `33c7c60d-6a1a-410b-8b1b-c84f2b6fd0e2-error`; 0823a `dbc7a651-2bad-4ff9-8f6d-7c3f7e055c48-error`; 0823b `89bd1c4e-cb58-45cc-ba19-203e5ef0785b-error`; 0823c no ID in the capture. Listed in `bugs/reopen-candidates.md`.
- Differences the owner accepted: #3542 4-tier agent T1 is a normal picker row at base / v-shallow / base (4830, 4832): limit is 6 tiers.
- Minor, not a bug (NG matches TMS): 4833 step 4, 4-tier agent with Swarm on: NG shows the Swarm tooltip (TMS text), dev shows the nesting tooltip.
- TMS outdated vs dev: 0818 (no chat_history field in the panel), 0823 (missing task = "Not configured"; missing chat_history only = runs), 4833 step 4.
- Fixtures left: NG `QA5-pj5-*-12181241`, `-12181223`, `-12180136` ... sets (agents, pipelines, probes, T1 `1270` with a v-shallow version, default back on base, Swarm off), `QA5-J5-R-uiagent-1218` (826); dev ids 55-64, 86, 90-93 (T1 61 default back on base, toggle 86 and T1 Swarm off).

### J8 Versions and the version selector (UJ-PIPELINE-008) — PARTIAL
- Spec `specs/j8-versions-selector.js`, run `12181031` **KNOWN** (run 2 of 5; run 1 `12181018` FAIL was my spec: Version ID read with the config panel collapsed, fixed in work/J8/rerun-notes.md). Video evidence/j8-KNOWN.webm, JSON evidence/j8.json, PNG per step evidence/j8-0..14.png.
- Dev walk 2026-12-18: 14/14 WORK (old/j8-rr-dropdown.png); 3 TMS cases outdated vs dev (2003, 2002 wording, 3279 AM/PM).
- Table: work/J8/table.md (Same 5 · Differs 9).
- Fixed: none. Still reproduces (closed, reopen candidates): #3789 (VERSION: label, default moved to top), #3790 (Save stays enabled, no notice), #900 (date suffix, base row, placeholder), #917 (widths/row height).
- Follow-up open: #3894 (pin icon, tooltip, per-row Set as default). By design: none. Not a bug (QA): delete dialog asks to type the name.
- Manual fallback: none. PARTLY RUN: 3278 multi-creator (one account). New drafts: none.
- Fixtures left: NG pipeline QA5-pj8-versions-12181031 (937), agent QA5-pj8-agent-12181031 (938), skill qa5-pj8-skill-12181031 (5).

### J6 Carry-over: HITL editor tail, Swarm + HITL, subgraph state (UJ-PIPELINE-006) — PARTIAL
Spec `specs/j6-hitl-editor-swarm-subgraph.js`, run `12181020`, verdict **KNOWN** (run 2 of 5; run 1 FAIL was my spec: leave-page dialog, `leave()` fixed, see work/J6/rerun-notes.md). Video `evidence/j6-KNOWN.webm`, JSON `evidence/j6.json`, PNG per step. Table `work/J6/table.md`: 15 cases, 8 SAME, 1 DIFFERS, 6 DIFFERS #2020 refusal after control (+3 no-ID rows), 7 DIFFERS in total, run 12181212 KNOWN. Dev walk 2026-12-18: 1331, 1352, 1354, 1356, 1361, 2014, 1344, 1359, Router/Decision fallbacks, 1363-1365/1367 pause + buttons, 2443 (state_2=11) all WORK.
- FIXED: #3788 (D2) Delete of an added HITL node now removes it.
- Still reproduces: #2020 (closed 12-17 as fixed): all Swarm-agent turns and the Agent-node parent run are refused with the generic text; "Details for support" shows a Message ID only, no named reason (evidence/j6-ng-2020-details.png). Added to `bugs/reopen-candidates.md`.
- Accepted/QA call: D3 route to END shows "Pipeline completed."; HITL Input under ADVANCED.
- Spec change: 1364 now clicks both Approves and expects the second pause + DONE marker (blocked by #2020 on NG). 1366 / Edit branch not in the spec (gaps.md).
- Manual fallback: none. New drafts: none. Fixtures left: NG `QA5-J6-*-12181020` in a private project; dev QA5-J6-* 101-122 (reused).

### J11 Triggers: types, defaults and resets (UJ-PIPELINE-011) — PARTIAL
- Spec `specs/j11-triggers-types-defaults-resets.js`, result run `12181219` **KNOWN** (steps 0-16). Video `evidence/j11-KNOWN.webm`, JSON `evidence/j11.json`, PNG per step. **Spec attempts 4 after the QA's limit of 2 extra** (12181230 FAIL, one blocked by a leftover dialog, one without result); the spec on disk is newer than the result (step 14 edited, step 17 added): re-run before publishing. work/J11/rerun-notes.md.
- Dev walk 2026-12-18 in the UI (snapshot refs; "Save disabled" was a tool problem, it enables after Tab): 0866, 0867, 0868, 0876 sequences finished on dev. 0887: chat run fails on dev with a LiteLLM 400 with Haiku and with Sonnet = **Dev NOT WORKING** (old/j11-r-run8.png, old/j11-r-run-sonnet.png). Table `work/J11/table.md`: 14 cases, Same 5 · Differs 9.
- FIXED: #3782 part (#3849): GitHub webhook example curl shows X-Hub-Signature-256 (D3).
- Still reproduces (closed #3782, `bugs/reopen-candidates.md`): D1 Printer on a Schedule pipeline saves with no warning and the dropdown reads "None" after reload; D2 Information has no "Trigger: Chat Message" row (0871, 2041); D4 dropdown offers Schedule and Webhook.
- Differences the owner/QA accepted: Trigger above BASIC, no banner.
- Manual fallback (spec did not do it, evidence/j11-manual-*): 0868 Structured output switch (NG keeps Webhook after rename and toggle); 0887 NG chat run "done" and Run history SUCCEEDED, no badge. Neither is "spec failed 5x" in the strict sense: the spec attempts ran out of allowance.
- Not run: OAuth steps of 0889 and 0877 (no OAuth account, QA decision); new Schedule on a new version on NG; GET trigger API.
- New drafts: none. Fixtures left: NG `QA5-j11-*-12181110..30` (a private project); dev QA5-J11-trig-a/b, QA5-J11-R-code (228), QA5-J11-R-run (229, with schedules/webhook on base and v2), QA5-J11-R-noentry (230).

### J10 Export, import, fork (UJ-PIPELINE-010) — PARTIAL
- Spec `specs/j10-export-import-fork.js`, run `12181049` **KNOWN** (run 5 of 5 with FORCE=1; runs 1-4 were spec/env problems: no code sandbox on demo, list lookup, ZIP read, a wrong "no duplicates" expectation: work/J10/rerun-notes.md). Video `evidence/j10-KNOWN.webm`, JSON `evidence/j10.json`, PNG per step.
- Dev walk 2026-12-18: 6/6 WORK (old/j10-rr-dev-*.png). Table `work/J10/table.md`: Same 1 · Differs 5.
- FIXED: #3464 (nested agents export/import, D2 not reproduced); dev's file imports without the "Not imported ... pipeline_settings" warning (#3787 part).
- Still reproduces (closed, `bugs/reopen-candidates.md`): #3787 (export has no `pipeline_settings` unless saved in the editor; thin fork dialog).
- New draft: `bugs/BUG-rr10-1-import-refuses-file-exported-after-ui-save-max-tokens.md` (export after a UI save has `max_tokens: -1`, import refused; dev ok).
- Differences the owner/QA accepted: Import in side panel, import dialog with counts/Done, toast; extra export keys (17).
- Manual fallback: none. Fixtures left: NG `QA5-J10-*-12181030..49` (a private project, fork copy in QA TEAM); dev QA5-J10-* 215-219 and a fork in Project backup test.

### J9 YAML view and two-way sync (UJ-PIPELINE-009) — PARTIAL
- Spec `specs/j9-yaml-view-sync.js`, run `12181105` verdict **FAIL** (run 5 of 5, FORCE=1 for 4-5; runs 1-4 were spec/env: Code node fixture refused 422 "no code sandbox", a leftover list item, see work/J9/rerun-notes.md). Every failed check is tagged D1-D9 except step 11 (my locator "Fix"; NG's button is now "Keep editing"). Video `evidence/j9-FAIL.webm`, `evidence/j9.json`, PNG per step.
- Dev walk 2026-12-18: 11/11 WORK or TMS OUTDATED (0860, 2047, 0825). Table `work/J9/table.md`: Same 2 · Differs 9.
- FIXED: #3785 copy notice (YAML and node YAML), node YAML messages/Save disabled/"Invalid node YAML" modal; #3781 resume after `interrupt_after`; footer label "Discard" (#3784); in-editor Test Pipeline panel, "Runs (2)" chip and "Run history" now exist (#3784 part).
- Still reproduces (closed, `bugs/reopen-candidates.md`): #3781 (Continue after `interrupt_before` refused, RECOVERY_FRONTIER_UNSUPPORTED), #3785 (no `structured_output: false`, no Ctrl+H Replace, bare-mapping node YAML), #3790 (Save enabled when clean and after save), #2930 (ids with a space refused).
- By design (owner, accepted): #3784 Discard leaves the editor. Follow-up open: #3894 (run history parity: history page lists the current run, chip text "Runs (2)").
- Could not test: Code node run (#3780/#3848): demo refuses to create a Code node (no code sandbox, #3880 open).
- Manual fallback (spec failed 5x): ELITEA-0825 (step 9 asserts the old no-panel state) and ELITEA-4717 find/replace/copy + modal buttons (step 11 locator): `evidence/j9-manual-0825-*.png`, `evidence/j9-manual-4717-*.png`.
- New drafts: none. Fixtures left: NG `QA5-J9-*-12181105` (pipelines 1001-1006, a private project); dev QA5-J9-* (110-124) reused.

### J15 Dashboard and canvas operations (UJ-PIPELINE-015) — PARTIAL
Spec `specs/j15-dashboard-canvas-operations.js`, run `12181141`, verdict FAIL (run 6; runs 1-6 were spec or environment problems, FORCE=1 for runs 4-6 per PLAN §1.4), video `evidence/j15-FAIL.webm`, JSON `evidence/j15.json`, a PNG per step. Table `work/J15/table.md`: 14 cases, 5 SAME, 9 DIFFERS. Dev walk 2026-12-18 on QA's pipeline 172.
- Fixed the untagged checks of the last run: menu opened by `More actions`, Share toast watched with an observer, drag-restore within 3 px, minimap click. Steps 1-12 now run; step 13 (ELITEA-4719) crashed at the MCP picker.
- #3793 (pin to top): FIXED, D3 not reproduced. #3790 (duplicate toast) and #2930 (LLM_2 naming): STILL REPRODUCE (closed), in `bugs/reopen-candidates.md`. #3789 / #3784 menu items: follow-up #3894 (open).
- Environment: NG demo has no code sandbox (#3880): Code pipelines are refused and the add-node menu has no Code (existing draft BUG-rr3-1). J15 fixtures use a Printer instead of the Code node.
- Manual fallback: ELITEA-4719 (spec failed 5x: MCP picker / timeouts; evidence/j15-manual-4719-*.png). Done by hand: copy, _copy_2, Discard. Not checked: TOOLS "Used by", step 8 run (MCP server asks for login).
- New drafts: none. Fixtures left: NG QA5-J15-*-12181141 (ids 1130-1134), dev QA5-J15-* (170-174).
- #2020 control 2026-12-18: product refusal on any agent turn with an application tool; not our fixture, not #4028. Details: work/rerun-1217/2020-check.md.

### J16 Agent node (NG side) and create/chat regression (UJ-PIPELINE-016) — PARTIAL
Spec `specs/j16-agent-node-regression.js`, run `12181208`, verdict KNOWN (run 5 of 5: runs 1-4 spec/locator issues, 4-5 with FORCE=1), video `evidence/j16-KNOWN.webm`, JSON `evidence/j16.json`. Table `work/J16/table.md`: 7 cases, 4 SAME, 3 DIFFERS.
- FIXED: #3550 (chat_history no longer blocks Save), #3395 (created agent joins the chat), #3541 (picker lists all agents), Version select on the Agent node (#3609).
- New: after picking a child the Version select reads "None" and the run is refused INVALID_INPUT until `base` is chosen. Draft `bugs/BUG-rr5-1-agent-node-picker-save-fails.md (merged with former rr16-1)` (no open or closed duplicate found).
- By design, accepted: #3542 (T1 normal row, 6-tier limit); 0823 Save block. Follow-up open: #3894 (version pin, per-row Set as default).
- Spec fix: variant B (task only) now binds the sub-agent in the UI; the untagged check passes.
- Manual fallback: none. Fixtures left: NG `QA5-J16-*-12181136..12181208` agents and pipelines; dev QA5-J16-R-miss-a/b/c (231-233), QA5-J16-R-0927-agent (234).

### J14 Run details and run history (UJ-PIPELINE-014) — PARTIAL
- Spec `specs/j14-run-details-history.js`, run `12181326`, verdict **FAIL** (run 5 of 5; runs 1-3 spec/locator, 4 killed once by low memory, 4-5 with FORCE=1), video `evidence/j14-FAIL.webm`, JSON `evidence/j14.json`. Table `work/J14/table.md`: 9 cases, 4 SAME, 4 DIFFERS, 1 BLOCKED.
- FIXED: #3786 input message and response shown in Run history; #3549 json state variable saves and runs.
- Still reproduces (closed, `bugs/reopen-candidates.md`): #3543 ("Final state" label, MESSAGES notice instead of values), #3792 (3 outputs without Structured output refused).
- Follow-up open: #3941 (Run history filters), #3880 / #3780 (Code node: demo has no code sandbox, 0830 step 8 BLOCKED; dev runs it, green check and traceback).
- Manual fallback (spec failed 5x): ELITEA-2452 Bump counter 1 to 2 (spec did not expand the row: `evidence/j14-manual-2452-counter.png`) and ELITEA-2070 input/response (`evidence/j14-manual-2070-input-response.png`; spec check expected the oldest message in the first row).
- New drafts: none. Fixtures left: NG `QA5-j14-R-*-12181115..12181326` (a private project); dev QA5-J14-R-run/multi/typesso/slow/err (223-227).

