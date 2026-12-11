---
id: "UJ-PIPELINE-001"
title: "Build, save and run a pipeline with an LLM node"
priority: "1"
area: "pipeline"
feature: "pipelines"
round_journey: "J1"
spec: "specs/pipeline/journeys/UJ-PIPELINE-001-llm-node.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0784-0788, 0793, 0795, 0797, 0798, 0800, 0803, 0829, 0830, 0913-0917, 0926, 0929, 2004, 2045"
written: "2026-12-09 bhargavipatel22"
report: "reports/pipeline/2026-12-09-bhargavipatel22.md"
---

# UJ-PIPELINE-001 — Build, save and run a pipeline with an LLM node

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Build, save and run a pipeline with an LLM node |
| Old app path | Pipelines > New pipeline > Flow > LLM node > Test Pipeline |
| Old TMS / auto cases | ELITEA-0784-0788, 0793, 0795, 0797, 0798, 0800, 0803, 0829, 0830, 0913-0917, 0926, 0929, 2004, 2045 |
| NG app equivalent | `/pipelines` > New pipeline > editor > LLM node > Chat |
| Spec | [`UJ-PIPELINE-001-llm-node.js`](../../specs/pipeline/journeys/UJ-PIPELINE-001-llm-node.js) · `./run.sh UJ-PIPELINE-001` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-001 evidence](../../evidence/pipeline/UJ-PIPELINE-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

| Step | Action (UI) | Old app — observed (dev) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Open Pipelines, start New pipeline (no seeding: the journey is the build) | `/pipelines/create` shows a Flow canvas with Node and a disabled Test Pipeline; Save creates the pipeline ([j1-1-old-built.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j1-1-old-built.png)) | Pipelines list and the New pipeline button are there | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-0.png) |
| 1 | New pipeline form: name, description, YAML, model | name `Pipeline 24` pre-filled; description; no YAML box (flow only) | `New Pipeline` form, Save disabled while empty, default YAML holds one LLM node with system and task | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-1.png) |
| 2 | Save | opens `/pipelines/all/65` (Flow + Yaml tabs) | opens in the editor; canvas shows LLM_1 and End | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-2.png) |
| 3 | Open the LLM node | panel: Name, Trigger, Input, Output, System, Task, then Advanced (Toolkits & MCPs, Chat history, Structured output) ([j1-2-old-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j1-2-old-node.png), `j1-3-old-advanced.png`) | panel: System, Task, Chat history, Advanced (Input, Output, Output contract) | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-3.png) |
| 4 | Set System (fixed + marker), Task (f-string `{input}`), Chat history `[]` | all three editable; new node starts empty (Fixed/Fixed) | same values accepted | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-4.png) |
| 5 | Output | Output variable picker (`messages`), Structured output switch only ([j1-6-old-structured.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j1-6-old-structured.png)) | Output `messages`; Output contract None / JSON Schema / Regular expression / Format; Structured output off by default | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-5.png), `j1-ng-jsonschema.png` |
| 6 | Pick the model; YAML tab matches | model is chosen in the Test Pipeline panel, saved with the pipeline | model selector in Advanced; YAML carries marker, `{input}`, `messages` | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-6.png) |
| 7 | Save and reload | System, Task, output and model persisted | same | [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-7.png) |
| 8 | Chat with the pipeline | Test Pipeline: reply `Ref: QA5-…-SYS` ([j1-4-old-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j1-4-old-run.png)) | Chat button: reply carries the marker | [j1-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-8.png), `j1-8-reply.png` |
| 9 | Run finished, no error | `Run 1 details` Completed, timeline LLM1 ([j1-5-old-run-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-j1-5-old-run-details.png)) | no error in the reply | [j1-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-9.png) |

#### J1 — TMS cases checked (dev = source of truth)
24 cases run in this round: 11 same, 13 differ, 0 blocked by an existing issue.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0800 | Save keeps changes | WORKS | SAME | none | none |
| ELITEA-0829 | Run chip after a run | WORKS | SAME | none ("Run 1 details", Completed) | none |
| ELITEA-0830 | Run status / History icon | WORKS | SAME | second run and History icon not run | none |
| ELITEA-0916 | Editors active after first save | WORKS | SAME | none (no case file) | none |
| ELITEA-0917 | Editing existing pipeline, all sections | WORKS | DIFFERS | NG has no Editor notes | [#3547](https://github.com/elitea-ng/elitea-platform/issues/3547) |
| ELITEA-0785 | Empty System, Claude | WORKS | SAME | none | none |
| ELITEA-0784 | Mixed empty / non-empty System, 2 nodes | WORKS | SAME | none | none |
| ELITEA-0786 | Non-empty System, Claude | WORKS | SAME | none (UPPERCASE reply on both) | none |
| ELITEA-0787 | Empty System, GPT | WORKS | SAME | none | none |
| ELITEA-0803 | LLM node + toolkit, JSON output | WORKS | DIFFERS | NG blocks save of a `json` state type; list/dict work. Picker needs toolkit pre-added | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541); [#3548](https://github.com/elitea-ng/elitea-platform/issues/3548); [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549) |
| ELITEA-0793 | LLM node + toolkit, List output | WORKS | SAME | runs after toolkit linked through Tools section | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-0795 | Add toolkit to LLM node | WORKS | DIFFERS | node picker says "No toolkits in this project yet" until added via Tools | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-0797 | Toolkit tools counts / buttons | WORKS | DIFFERS | same picker difference; chip shows 3/3 tools | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-0798 | Remove toolkit from LLM node | WORKS | DIFFERS | NG keeps toolkit in Tools section after save | [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545) |
| ELITEA-0788 | YAML clean after toolkit removal | WORKS | DIFFERS | YAML clean (`tool_names: {}`) on both; Tools entry stays on NG. Sharepoint toolkit not available, artifact toolkit used | [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545) |
| ELITEA-2004 | Configure System/Task/Chat history, persist | WORKS | SAME | layout only | none |
| ELITEA-2045 | Structured output into 4 state vars | WORKS | SAME | NG UI offers Json state type; saves JSON keys (run 2 returned name/age/hobbies/metadata). Dev final text is rewritten summary | none |
| ELITEA-0913 | Editors locked before first save | WORKS (Test Pipeline disabled) | DIFFERS | no case file; NG create page is a YAML box only, no canvas | none (see notes) |
| ELITEA-0914 | Toolkit buttons hidden before save | WORKS (no add buttons) | DIFFERS | no case file; NG shows + Toolkit/MCP/Agent/Pipeline after save | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-0915 | Save blocked when name empty | WORKS | DIFFERS | NG also requires Description; dev Name only | [#3548](https://github.com/elitea-ng/elitea-platform/issues/3548); [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549) |
| ELITEA-0926 | Pipeline create/edit regression | WORKS | DIFFERS | Tools add buttons on NG, Editor notes missing | [#3547](https://github.com/elitea-ng/elitea-platform/issues/3547); [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-0929 | New pipeline form basic fields | WORKS | DIFFERS | no case file; NG: YAML box, no Tools/Editor notes | [#3547](https://github.com/elitea-ng/elitea-platform/issues/3547) |
| (extra) | Edit/Build with AI | WORKS | DIFFERS | NG node AI button disabled | none (see notes) |
| (known) | Node id with space `LLM 1` | WORKS | DIFFERS | cannot be saved on NG | [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) (closed, still reproduces) |

#### J1 — Extra features in NG and notes (not defects)
- Output contract on the LLM node (None / JSON Schema / Regex / Format).
- Interrupt before/after on the LLM node; pre-filled node defaults (`LLM_1`, system "You are a helpful assistant.").
- YAML box and model picker on the create/editor page; node id `LLM_1` instead of `LLM 1` (cosmetic).
- Build with AI / Edit with AI: NG's node button reads "Coming soon" and the toolbar has no Edit with AI. Judged not a defect (feature not released yet).
- Node id with a space (`LLM 1`) cannot be saved in NG. Already tracked as [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) (closed, still reproduces). Minor.
- TMS 0913, 0914, 0916, 0917 and 0929 have no case file in the TMS repository; their rows follow the case titles.
