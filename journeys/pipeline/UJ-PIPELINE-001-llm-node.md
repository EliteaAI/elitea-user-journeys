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

Env note: NG run in the QA user's **Private project (id 20)** on demo.elitea.ai (a private project gives 403). Model on both sides: Claude Haiku 5.5 (the shared project).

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
Re-run 2026-12-18: 22 cases run: 20 same, 2 differ, 0 blocked. Spec run `12180050` FAIL (5 runs; steps 0-15 ran, step 16 failed, 17-18 never ran: rows marked MANUAL, evidence/j1-manual-*.png).

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-0800 | Save keeps changes on a new pipeline | WORKS | SAME | none: edits survive save + reload (spec step 7, j1-7.png) | none |
| ELITEA-0829 | Run chip, history icon | WORKS | SAME | none: no chip before, "Run 1 details" after run 1, history icon present (spec step 11, j1-11.png; dev [rr-j1-chip-run2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-rr-j1-chip-run2.png)) | none |
| ELITEA-0830 | Run chip across two runs | WORKS | SAME | none: "Run 2 details" after the second run (spec step 11). In-progress icon not asserted on NG | none |
| ELITEA-0916 | Editors active after first save | WORKS | SAME | none (no case file): node panel opens and edits (spec steps 2-4); dev: Test Pipeline stays disabled until a node is saved | none |
| ELITEA-0917 | Editing existing pipeline, all sections | WORKS | SAME | none: Editor notes now in the editor (spec step 2, D3 not reproduced; dev has it) | [#3547](https://github.com/elitea-ng/elitea-platform/issues/3547) FIXED |
| ELITEA-0785 | Empty System, Claude | WORKS | SAME | none (spec step 12, j1-12.png; dev [rr-j1-run-0785.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-rr-j1-run-0785.png)) | none |
| ELITEA-0784 | Two LLM nodes, mixed empty System | WORKS | SAME | none (spec step 15; both nodes answer) | none |
| ELITEA-0786 | Non-empty System, Claude | WORKS | SAME | none: UPPERCASE reply on both (spec step 13) | none |
| ELITEA-0787 | Empty System, GPT | WORKS | SAME | none (spec step 14) | none |
| ELITEA-0803 | LLM node + toolkit, JSON output | WORKS | SAME | none: run ends with the tool result and no content error; a Json state variable is accepted, Save stays enabled, no banner. MANUAL (spec failed 5x: step 16 locator, step 17 never ran; evidence/j1-manual-0803-*.png) | [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549) FIXED |
| ELITEA-0793 | LLM node + toolkit, List output | WORKS | SAME | none with a toolkit attached in the UI (list output runs). Pipelines seeded over the API with `tool_names` are refused INVALID_INPUT. MANUAL (evidence/j1-manual-0793-*.png) | none (minor: API-seed refusal, cause not isolated; UI route runs) |
| ELITEA-0795 | Remove toolkit from LLM node | PARTLY RUN: removing one of two toolkits walked ([rr-j1-0798-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-rr-j1-0798-removed.png)); removing the last one not repeated here (J7 4718 dev walk: entry leaves TOOLS) | SAME | none: after clearing the last toolkit TOOLS reads "Tools you select in nodes will appear here.". MANUAL ([j1-manual-0795-after-clear.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-0795-after-clear.png)) | [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545) FIXED |
| ELITEA-0797 | Add toolkit to LLM node, tools shown | WORKS | SAME | none: unattached project toolkit is listed and picked, chip shows (3/3), TOOLS lists it "Used by LLM_1". MANUAL ([j1-manual-0797-picked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-0797-picked.png)) | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) FIXED |
| ELITEA-0798 | Remove one of two toolkits | WORKS | SAME | none: after save + reload TOOLS lists only the kept toolkit. MANUAL ([j1-manual-0798-0795-tools-after-remove.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-0798-0795-tools-after-remove.png)) | [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545) FIXED |
| ELITEA-0788 | YAML clean after toolkit removal | PARTLY RUN: LLM-node part (YAML lists only the remaining toolkit, [rr-j1-0788-yaml.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-rr-j1-0788-yaml.png)); Toolkit-node part is J7 0788 | SAME | none: YAML shows `tool_names: {}` after the last toolkit is cleared. MANUAL ([j1-manual-0788-yaml-clean.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-0788-yaml-clean.png)) | none |
| ELITEA-2004 | Configure System, Task, Chat history | WORKS | SAME | none: layout only, Input/Output/Chat history sit under Advanced (spec steps 3-4, 7) | none |
| ELITEA-2045 | Structured output into 4 state variables | WORKS | SAME | none: Final state shows name Ann, age 30, hobbies [a,b], metadata {k:v}. MANUAL ([j1-manual-2045-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-2045-run.png)) | none |
| ELITEA-0913 | Editors locked before first save | WORKS | SAME | none (no case file): Test Pipeline disabled on the create page; NG now shows a canvas with a pre-filled LLM_1 node. MANUAL ([j1-manual-0913-create-page.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-0913-create-page.png)) | none |
| ELITEA-0914 | Toolkit buttons hidden before save | WORKS | SAME | none (no case file): no TOOLS section and no add buttons on the create page. MANUAL ([j1-manual-0913-create-page.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-0913-create-page.png)) | none |
| ELITEA-0915 | Save blocked with empty Name | WORKS | DIFFERS | empty Name: Save disabled on both; Name only: Save enabled on both (D4 fixed). Spaces-only Name: dev disables Save at once; NG keeps Save enabled while the cursor stays in the field, disabled after blur (spec D7, 4 of 4 runs that reached it; [j1-ctrl-spaces-name-enabled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-ctrl-spaces-name-enabled.png)) | [#3548](https://github.com/elitea-ng/elitea-platform/issues/3548) FIXED · spaces: BUG-rr1-2-new-pipeline-spaces-only-name-enables-save.md |
| ELITEA-0926 | Pipeline create/edit full regression | PARTLY RUN: create, save, node edit, reload, run walked; Toolkit-node pick is J7 2010 ([rr-j7-2010-picked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-bugs/pipeline-old-rr-j7-2010-picked.png)) | SAME | none for the steps run (spec steps 0-9); Toolkit node pick not repeated, covered by J7 2010 | none |
| ELITEA-0929 | New pipeline form basic fields | WORKS | DIFFERS | NG create form has no Tags and no Editor notes (they show after the first save); it adds an Instructions YAML box and Model. MANUAL ([j1-manual-0913-create-page.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-0913-create-page.png)) | BUG-rr1-1-new-pipeline-form-no-tags-no-editor-notes.md |
| (extra) | Build with AI on the LLM node | WORKS | DIFFERS | NG node Build with AI is disabled, no Edit with AI in the toolbar. MANUAL ([j1-manual-d6-space-name.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-d6-space-name.png) panel) | none (QA: not a bug, bugs/not-filed/BUG-pj1-2) |
| (known) | Node id with a space `LLM 1` | WORKS | DIFFERS | NG refuses: "Only letters, numbers and _ - . : are allowed — no spaces." (spec step 18 not run; manual [j1-manual-d6-space-name.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-manual-d6-space-name.png)) | [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) STILL REPRODUCES (closed), bugs/reopen-candidates.md |

#### J1 — Corrected / changed in the re-run
- Steps 10-18 were added to the spec (fixtures `QA5-J1-R-*`, run chip, 0784-0787 runs, toolkit steps, structured output, Build with AI). Details: work/J1/rerun-notes.md.
- Fixed since last run: #3541, #3545, #3547 (editor), #3548, #3549. Still reproduces: #2930. New: BUG-rr1-1, BUG-rr1-2.

#### J1 fixtures (re-run 2026-12-18)
| Fixture | Env | Id |
|---|---|---|
| QA5-pj1-llm-12180050 (spec run) | NG a private project | see evidence/j1.json |
| QA5-J1-R-{0785,0786,0787,0784,tk,2045}-12180039 and earlier -12180028/-12180034, QA5-J1-R-art/artb-*, QA5-J1-R-2045-manual (854), QA5-J1-R-0793-* (868-871), QA5-J1-R-0803-json (887) | NG a private project | evidence/j1.json |
| QA5-J1-R-dev-llm (202), QA5-J1-R-art (toolkit), QA5-J1-R-art2 | dev the QA's own project | old/rr-j1-*.png |
