---
id: "UJ-PIPELINE-007"
title: "Call a toolkit or an MCP tool from a pipeline node and map its inputs"
priority: "2"
area: "pipeline"
feature: "pipelines"
round_journey: "J7"
spec: "specs/pipeline/journeys/UJ-PIPELINE-007-toolkit-mcp-node.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0788, 0790, 0792, 0794, 0799, 2010, 2037, 2065, 4718"
written: "2026-12-14 bhargavipatel22"
report: "reports/pipeline/2026-12-14-bhargavipatel22.md"
---

# UJ-PIPELINE-007 — Call a toolkit or an MCP tool from a pipeline node and map its inputs

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Call a toolkit or an MCP tool from a pipeline node and map its inputs |
| Old app path | Toolkit node and MCP node, Tools section |
| Old TMS / auto cases | ELITEA-0788, 0790, 0792, 0794, 0799, 2010, 2037, 2065, 4718 |
| NG app equivalent | Toolkit and MCP nodes, Tools section |
| Spec | [`UJ-PIPELINE-007-toolkit-mcp-node.js`](../../specs/pipeline/journeys/UJ-PIPELINE-007-toolkit-mcp-node.js) · `./run.sh UJ-PIPELINE-007` from `specs/pipeline/` |
| Evidence (latest run) | [UJ-PIPELINE-007 evidence](../../evidence/pipeline/UJ-PIPELINE-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/pipeline.md) |

Note on the recorded run: the spec run stops at step 9 (ELITEA-4718, clear both nodes) because of a spec problem: the tool pick on the second Toolkit node does not register, so the node has no Clear Toolkit button. Steps 0-8 ran and match the table; steps 10-11 (Discard, Agent picker) are covered by the table only. The product result for every case is the TMS table below, which is unchanged.

#### J7 — TMS cases checked (dev = source of truth)
Cases in plan: 9 · Run: 9 · Same: 0 · Differs: 9 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2010 | Toolkit node: pick toolkit and tool, fill mapping, save | TMS OUTDATED: Artifact toolkit used (no Sharepoint/Confluence on dev); flat mapping list; saves and persists | DIFFERS | Picker empty until the toolkit is attached under Tools; mapping in REQUIRED/OPTIONAL sections; Input/Output in ADVANCED as multiselects | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), difference noted, not a bug (QA) (user-call 22, 23) |
| ELITEA-0792 | Tool selection populates Input Mapping | WORKS | DIFFERS | Same result, but toolkit must be attached first; mapping collapsed in OPTIONAL section | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), difference noted, not a bug (QA) (user-call 22) |
| ELITEA-0794 | Switch toolkit on the node | WORKS | DIFFERS | Tool and mapping reset, but the old toolkit stays in TOOLS after Save | [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545) (closed), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-0799 | Re-add toolkit after removal | WORKS | DIFFERS | Works, but picker needs the toolkit attached first | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-0790 | Mapping fields removed after toolkit removed | TMS OUTDATED: Save needed after the clear; saved as Not configured, toolkit auto-detached | DIFFERS | Clear blocks Save ("cannot be saved"); Save enabled on a clean pipeline | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783), [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) |
| ELITEA-0788 | YAML clean after removal | PARTLY RUN: Toolkit node YAML clean after clear and Save; LLM-node toolkit removal (step 5) not run | DIFFERS | Cleared node cannot be saved, so YAML never changes | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) |
| ELITEA-2037 | MCP node: pick MCP and tool, map, run | WORKS | DIFFERS | No Input Mapping for hub_repo_details; run fails PIPELINE_TOOL_FAILED; hf_whoami runs | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-2065 | MCP sub-tab: auto-attach, clear X removes card | TMS OUTDATED: Hugging Face MCP used (no WebSearch); auto-attached, clear and Save remove it | DIFFERS | Picker needs MCP attached; clear blocks Save so the card stays | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) |
| ELITEA-4718 | Auto-attach and read-only TOOLS | TMS OUTDATED: Discard drops the unsaved nodes and stays in the editor; "In use" shows in the picker, not TOOLS; agent shows Used by Agent 1 | DIFFERS | + buttons present; pickers empty (toolkit and agent); no "Used by"; clear blocks Save; Discard leaves the editor | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783), [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) (user-call 24) |

#### J7 — Bugs and existing issues
- Filed from this journey: [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783).
- Closed issues still reproduced on 2026-12-14: [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545).

#### J7 — Extra features in NG and notes (not defects)
- Toolkit/MCP node mapping is grouped in collapsible INPUT MAPPING (REQUIRED n)/(OPTIONAL n) sections; dev shows a flat list with optional params under ADVANCED (user-call 22)
- Toolkit node Input/Output sit in ADVANCED as multiselects with a Structured output switch; dev has single-select Input/Output (user-call 23)
