---
id: "UJ-PIPELINE-002"
title: "Pass data between steps: state variables, f-strings, State Modifier and Printer nodes"
priority: "1"
area: "pipeline"
feature: "pipelines"
round_journey: "J2"
spec: "specs/pipeline/journeys/UJ-PIPELINE-002-state-data-flow.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0840, 0847, 1332-1338, 2035, 2039, 2443, 2453, 3423-3426"
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
---

# UJ-PIPELINE-002 — Pass data between steps: state variables, f-strings, State Modifier and Printer nodes

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Pass data between steps with state variables, f-strings, State Modifier and Printer |
| Old app path | State panel, `{` dropdown, State modifier and Printer nodes |
| Old TMS / auto cases | ELITEA-0840, 0847, 1332-1338, 2035, 2039, 2443, 2453, 3423-3426 |
| NG app equivalent | same panels in the NG editor |
| Spec | [`UJ-PIPELINE-002-state-data-flow.js`](../../specs/pipeline/journeys/UJ-PIPELINE-002-state-data-flow.js) · `./run.sh UJ-PIPELINE-002` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-002 evidence](../../evidence/pipeline/UJ-PIPELINE-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

Controls: `specs/ctrl-j2-state-reset.js`, `ctrl-j2-clean-printer.js`, `ctrl-j2-filters.js`, `ctrl-j2-run-details.js` (cap reached, see REPORT)
Env note: NG ran in the QA user's Private project (id 20); the account gets 403 on a private project. Model Claude Haiku 5.5 on both.
**Re-run 2026-12-18** · run `12180136`, verdict KNOWN, [j5-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-KNOWN.webm), `evidence/j5.json` (run 15 of 15, QA lifted the cap). Spec changes: `work/J5/rerun-notes.md`. Dev walk: `old/rr5-*.png`.
Steps now: 1 picker (D1 FIXED, D4 bound at once), probe pipeline pick + Save (D5 reproduced: "Failed to add agent ... Invalid project, application, or version identifier for application relation"), 2/4 runs of parents A/B (relation made by API as fixture; refused "requires the current execution path", #2020), 5 Swarm greyed + tooltip (D3 FIXED), 6 T2 selectable / T1 normal row (D2, owner: 6 tiers), 7 chat_history no longer flagged (D7 FIXED).
Finish 2026-12-18 (QA: FORCE=1 for 2 more runs, then MANUAL): added step 5 partial search (4829) and steps 8-12 (4832, 4833, 0818, 0823, 0805). Run 16 `12181223` FAIL, run 17 crashed on a leave-page dialog; 4832, 4833, 0818, 0823, 0805 finished by hand (`evidence/j5-manual-*.png`). Table and Message IDs: `work/J5/table.md`, REPORT.md.
Fixtures this run: `QA5-pj5-*-12180136` / `-12181223` / `-12181241` plus probes (NG a private project); dev unchanged (ids 55-64, 86, 90-93).

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed state pipeline (API) | seeded over old API ([j2-old-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j2-old-1.png)) | fixture exists | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-0.png) |
| 1 | Open the pipeline | canvas: Prep, Bump (State modifier), Show (Printer), Answer (LLM) ([j2-old-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j2-old-1.png)) | 4 nodes + End, types and entrypoint shown | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-1.png) |
| 2 | State panel: list variables, add `note_text` (String), save, reload | topic/counter listed; system rows `tool_outcomes`, `last_tool_outcome` OFF ([j2-old-2-state.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j2-old-2-state.png)) | same; type menu String/Number/List/Json; variable persists | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-2.png), `j2-2-drawer.png` |
| 3 | Reserved / invalid / duplicate name; system toggle → YAML | silent rejection, no message; typing `tool_outcomes` flips that switch ON (`old/j2-old-3-*.png`) | **expected** a visible error **[D1]**, no switch flip **[D2]**; toggle ON writes it into YAML | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3.png), `j2-3-reserved.png`, `j2-3-invalid.png`, `j2-3-duplicate.png`, `j2-3-yaml-toggle.png` |
| 4 | State modifier panel: Jinja template, Variables to clean; edit Bump to `counter + 2` | same fields ([j2-old-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j2-old-1.png)) | panel shows them; edit accepted | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-4.png), `j2-4-bump.png` |
| 5 | Printer: type `{`, pick a variable from the list, save, reload | dropdown input/messages/counter/topic, `c` → counter (`old/j2-old-5-*.png`) | same list, filter, `{counter}` inserted, persisted | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-5.png), `j2-5-dropdown.png` |
| 6 | YAML tab (Copy button) | not read on dev | `type: fstring`, `Note={counter}`, `counter + 2`, `note_text` | [j2-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-6.png), `j2-6-yaml.png` |
| 7 | Chat run 1 | `Topic=QA5 HELLO WORLD Count=2` + "How to proceed? … type anything" ([j2-old-6-run1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j2-old-6-run1.png)) | topic upper-cased/trimmed, counter 3, Note=3, no literal braces, pause message | [j2-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-7.png), `j2-7-printer.png` |
| 8 | Resume | LLM reply with topic and count ([j2-old-7-resume.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j2-old-7-resume.png)) | LLM marker + `topic=QA5 HELLO WORLD count=3` | [j2-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-8.png), `j2-8-llm.png` |
| 9 | Run 2 in the same chat | Count=3 (**carried over**, 4 on run 3) ([j2-old-8-run2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j2-old-8-run2.png), `j2-old-10-third.png`) | counter back to 3 (state reset) | [j2-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-9.png), `j2-9-printer2.png` |


#### J2 — TMS cases checked (dev = source of truth)
16 cases run in this round: 12 same, 3 differ, 1 blocked by an existing issue.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1335 | `{` in a field lists state variables | WORKS | SAME | none | none |
| ELITEA-1337 | Pick a variable, `{name}` inserted, saved as f-string | WORKS | SAME | none | none |
| ELITEA-3423 | System variable `tool_outcomes` listed, OFF by default | WORKS | SAME | none | none |
| ELITEA-3424 | System variable `last_tool_outcome` listed, OFF by default | WORKS | SAME | none | none |
| ELITEA-3425 | Switch ON writes the system variable into YAML | WORKS | SAME | none | none |
| ELITEA-3426 (UI) | Reserved / invalid / duplicate state name | WORKS (name silently dropped, no message) | SAME | none | none |
| ELITEA-3426 (API) | Save reserved state name through the API | WORKS (201, accepted) | SAME | none (201 for all four names) | none |
| ELITEA-2453 | Run details: timeline + STATES Before/After | WORKS | DIFFERS | Printer step missing from timeline; "Final state" instead of "After" | Run details gaps |
| ELITEA-0847 | State carries over between runs in one chat | WORKS (counter 2→3→4, new chat resets) | DIFFERS | NG resets state on every run | none |
| ELITEA-1332 | 12+ variables in the `{` list | WORKS (14 listed, `{var_12}` inserted) | SAME | none | none |
| ELITEA-1336 | New variable offered in `{` without reload | WORKS | SAME | none | none |
| ELITEA-1338 | Manual `{custom_label}` text kept, no suggestion | WORKS | SAME | none; YAML keeps single braces | none |
| ELITEA-2035 | State modifier configuration (Jinja template, Variables to clean, Input, Output) | WORKS | SAME | none; multiline template accepted, saved without reload | none |
| ELITEA-0840 | State modifier clears `messages`, NodeB starts empty | WORKS (messages 2 items → `[]` in Run details; NodeB replies) | DIFFERS | NodeB replies on both; NG Run details Clear step shows empty Before values | Run details gaps |
| ELITEA-2039 | Printer configuration (F-String, Final message) | WORKS | SAME | none | none |
| ELITEA-2443 | Subgraph state sharing (parent Agent node → child pipeline) | WORKS (child `state_2` 1→11 seen by parent; timeline Init, one child entry, Show) | BLOCKED | Run stops with "This agent turn requires the current execution path." (spec failed twice, no FORCE) | existing #2020 |

#### J2 — Extra features in NG and notes (not defects)
- State modifier with a number variable and `|length` and no default gives `n=18` in NG; dev gives `None`.
- `{` dropdown filters as you type and keeps manual `{text}` literally, same as dev.
- TMS 0847 expects each run to start with clean state. NG does (state resets on every run). Dev carries state over inside one chat (counter 2, 3, 4), so dev does not meet its own case. Not an NG bug.
- `split_by_words` result printed through an f-string shows as JSON in NG and as a Python list on dev. Minor, not filed.
- TMS 2443 (subgraph state sharing) is blocked on NG by the open issue #2020 ("requires the current execution path").

#### J2 re-run 2026-12-17/18
Spec `specs/j2-state-data-flow.js` (steps 0-9 as before, steps 10-20 added: run details, clear messages, filters, subgraph, config cases, API reserved names). NG run `12180021` KNOWN ([j2-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-KNOWN.webm), `evidence/j2.json`); known D1/D2 same on dev, D3/D4 = #3543 label and Clear values, D5 = #2020. Dev walk: old/rr-j2-*.png. Table: work/J2/table.md. Fixtures NG: QA5-pj2-state-12180021 (744), QA5-J2-R-rd 746 / clear 748 / filters 752 / child 754 / parent 755 / config 759 (-12180021); dev the QA's own project: QA5-J2-R-dev-* (203-211, 231).

#### J2 fixtures (NG a private project; old the QA's own project, left in place)
| Fixture | Kind | Id |
|---|---|---|
| `QA5-pj2-state-12101235` (final run) | NG pipeline | 78 |
| `QA5-pj2-state-12101240` / `clean-12101244` / `filters-12101249` / `rd-12101305` | NG controls | 79 / 80 / 82 / 85 |
| `QA5-pj2-old-state-12101153` | old pipeline | 66 |
| `QA5-pj2-old-clean-12101300` / `old-filters-12101320` / `filtersstr-12101330` / `filtersdef-12101335` | old controls | 67 / 69 / 70 / 71 |
