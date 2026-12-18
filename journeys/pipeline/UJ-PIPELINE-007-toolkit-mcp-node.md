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
written: "2026-12-18 bhargavipatel22"
report: "reports/pipeline/2026-12-18-bhargavipatel22.md"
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

#### J7 — TMS cases checked (dev = source of truth)
Re-run 2026-12-17/18 (counts and rows from this re-run, see reports/pipeline/2026-12-18-bhargavipatel22.md).
Cases in plan: 9 · Run: 9 · Same: 4 · Differs: 5 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2010 | Toolkit node: pick toolkit and tool, fill mapping, save | picker lists project toolkits, mapping, save persists, auto-attach · dev: ([rr-j7-2010-picked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j7-2010-picked.png), rr-j7-2010-reload.png) | WORKS | SAME | none: picker now lists unattached project toolkits, QUERY mapping, save + reload persist, TOOLS "Used by" (j7-1*.png) | [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) FIXED, [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) "Used by" FIXED |
| ELITEA-0792 | Tool selection populates Input Mapping | INDEX NAME field for remove_index · dev: ([rr-j7-0792-mapping.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j7-0792-mapping.png)) | WORKS | SAME | none (mapping sits under ADVANCED: layout accepted) (j7-2-mapping.png) | none |
| ELITEA-0794 | Switch toolkit on the node | tool resets; old toolkit leaves TOOLS · dev: ([rr-j7-0794-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j7-0794-tools.png)) | WORKS | SAME | none: tool resets and the old toolkit is auto-detached (j7-3-tools.png) | [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545) FIXED |
| ELITEA-0799 | Re-add toolkit after removal | mapping empty, new value saves | WORKS | SAME | none (j7-4-readded.png) | none |
| ELITEA-0790 | Mapping fields removed after toolkit removed | cleared node saves, "Not configured", toolkit leaves TOOLS | TMS OUTDATED: Save needed after the clear (no auto-save); saves "Not configured", toolkit detached ([rr-j7-0790-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j7-0790-reload.png)) | DIFFERS | clear shows "This pipeline cannot be saved", Save disabled; after reload the old toolkit is still on the node (j7-5-cleared.png, j7-5-reload.png) | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed, by design: accepted by QA) |
| ELITEA-0788 | YAML clean after removal | no toolkit_name/tool/mapping | PARTLY RUN: Toolkit node YAML clean after clear + Save ([rr-j7-0788-yaml.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j7-0788-yaml.png)); LLM-node toolkit removal (step 5) not run | DIFFERS | cleared node cannot be saved, so the YAML never changes | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed, by design: accepted by QA) |
| ELITEA-2037 | MCP node: pick MCP and tool, map, run | MCP picker, tool params in INPUT MAPPING, "Used by", run | PARTLY RUN: picker, hub_repo_details shows REPO IDS mapping, "Used by MCP 1", save + reload ([rr-j7-2037-left.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j7-2037-left.png), rr-j7-2037-saved.png); run not done (MCP needs login in the session) | DIFFERS | no REPO IDS mapping for hub_repo_details, also under ADVANCED (j7-6-mcp-tool.png, j7-ctrl-d3-advanced.png); picker, TOOLS and "Used by" match dev | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) STILL REPRODUCES (closed), bugs/BUG-rr7-2-mcp-node-mapping-still-missing.md |
| ELITEA-2065 | MCP sub-tab: auto-attach, clear X removes card | card appears, disappears after clear and save · dev: auto-attached; clear + Save + reload: TOOLS empty, node "Not configured" ([rr-j7-2065-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/old-rr-j7-2065-reload.png)) | WORKS | DIFFERS | clear blocks Save; MCP card still in TOOLS after reload (j7-7-reload.png) | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed, by design: accepted by QA) |
| ELITEA-4718 | Auto-attach and read-only TOOLS | no + buttons, one shared entry, Used by both, clear detaches, Discard, agent picker · dev: no + buttons; "In use"; one entry "Used by Toolkit 1 / Toolkit 2"; clear both → entry gone; Discard dialog → stays in editor, unsaved nodes dropped; agent picker → "QA5-J7-agent base Used by Agent 1" (old/rr-j7-4718-*.png) | WORKS | DIFFERS | read-only TOOLS, "In use", shared entry, "Used by" and agent picker now match dev; after clearing both nodes the entry stays as "Not used by any node" (j7-9-both-cleared.png); Discard leaves the editor (j7-10-after-discard.png) | bugs/BUG-rr7-1-cleared-toolkit-stays-in-tools-not-used.md, [#3784](https://github.com/elitea-ng/elitea-platform/issues/3784) (closed, by design: accepted by QA), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541) FIXED |

#### J7 — Bugs and existing issues
- Filed from this journey: [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783).
- Closed issues still reproduced on 2026-12-14: [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545).

#### J7 — Extra features in NG and notes (not defects)
- Toolkit/MCP node mapping is grouped in collapsible INPUT MAPPING (REQUIRED n)/(OPTIONAL n) sections; dev shows a flat list with optional params under ADVANCED
- Toolkit node Input/Output sit in ADVANCED as multiselects with a Structured output switch; dev has single-select Input/Output

#### J7 re-run 2026-12-17
- Dev walk 2026-12-17: all 9 cases WORK on dev (screens old/rr-j7-*.png). 2037 run step not done (MCP login).
- NG spec run `12172302` (run 4, FORCE=1 allowed by the QA): **KNOWN** · [j7-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-KNOWN.webm) · evidence/j7.json.
- Fixed since 2026-12-15: D1 #3541 pickers, D4 #3545 old toolkit detached, D5 #3783 "Used by". Still reproduces: D3 MCP mapping (#3783 part).
  Owner by design: D2 empty node blocks Save (#3783), D6 Discard leaves editor (#3784). New: clearing a toolkit from all nodes leaves it as "Not used by any node" (BUG-rr7-1).
- Verdict: **PARTIAL** (toolkit flow now matches dev; MCP mapping and clear/Discard behaviour still differ).
