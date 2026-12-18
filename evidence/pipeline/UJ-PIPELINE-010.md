# UJ-PIPELINE-010 — Move a pipeline between projects: export, import, fork: latest run

**KNOWN** · run `12181049` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-010](../../journeys/pipeline/UJ-PIPELINE-010-export-import-fork.md) · spec: [UJ-PIPELINE-010-export-import-fork.js](../../specs/pipeline/journeys/UJ-PIPELINE-010-export-import-fork.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-010.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** not reproduced · **D3** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-0.png)

## Step 1 ✘ ELITEA-2050 Export: a file downloads with the pipeline structure

- ✔ a file download starts (a .pipeline.md file) → "qa5-j10-multi-12181049.pipeline.md"
- ✔ the file holds the name → "---\nschema: elitea.agent/v1\nname: QA5-J10-multi-12181049\ndescription: 'QA5 J10 export fixture: router, llm, code, printe"
- ✔ the file holds the nodes (router, llm, printer) → "node types in file"
- ✔ the file holds the state block → "state:"
- ✘ the file holds pipeline_settings with edges and node positions `[D1]` → "pipeline_settings: false"

![UJ-PIPELINE-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-1.png)

## Step 2 ✔ ELITEA-0861 Import the exported file: nodes and connections come back

- ✔ the import creates a second pipeline with the same name → ["975"]
- ✔ the imported pipeline has the same nodes → {"before": ["Calc", "END", "Route", "Say", "Show"], "after": ["Calc", "END", "Route", "Say", "Show"]}
- ✔ the imported pipeline has the same number of connections → {"before": 6, "after": 6}

![UJ-PIPELINE-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2.png)
![UJ-PIPELINE-010-2-import-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2-import-dialog.png)
![UJ-PIPELINE-010-2-imported-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2-imported-canvas.png)
![UJ-PIPELINE-010-2-original-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2-original-canvas.png)

## Step 3 ✔ ELITEA-2012 Export, delete the original, import: new id, fields kept, it runs

- ✔ the export holds both chat starters → "starters in file"
- ✔ the original no longer exists → []
- ✔ the imported pipeline exists once → ["976"]
- ✔ the imported pipeline has a new id → {"original": "971", "copy": "976"}
- ✔ name and description are kept → ["QA5-J10-rt-12181049", "QA5 J10 round trip description", "x", "on"]
- ✔ both chat starters are kept → ["QA5 starter one", "QA5 starter two"]
- ✔ the imported pipeline runs and answers with its marker → "Ref: QA5-12181049-RT"

![UJ-PIPELINE-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-3.png)
![UJ-PIPELINE-010-3-imported-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-3-imported-editor.png)
![UJ-PIPELINE-010-3-run-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-3-run-reply.png)

## Step 4 ✘ ELITEA-0835 After import the layout of pipeline_settings is applied (no overlap)

- ✔ after a node drag and Save, the export file holds pipeline_settings with the node positions `[D1]` → "pipeline_settings: true"
- ✘ the file exported after a UI save imports (no max_tokens refusal) `[D3]` → "Import Q AGENTS TO IMPORT QA5-J10-multi-12181049 QA5 J10 export fixture: router, llm, code, printer Agents 1 Toolkits 0 Skills 0 applications[0].versions[0].llm_settings.max_tokens: must be a non-negative number Field: applications[0].versions[0].llm_settings.max_tokens Cancel Import"
- ✔ importing the file exported by dev shows no "Not imported ... pipeline_settings" warning `[D1]` → "Import Q AGENTS TO IMPORT QA5-J10-multi QA5 J10 export fixture: router, llm, code, printer Agents 1 Toolkits 0 Skills 0 Cancel Import"
- ✔ this import adds exactly one new pipeline → {"known": ["975", "970"], "copies": ["982"]}
- ✔ no two nodes overlap on the canvas right after the import → {"ids": ["Calc", "END", "Route", "Say", "Show"], "edges": 6, "overlap": 0, "rel": "Calc:329,110 END:0,318 Route:0,0 Say:0,110 Show:0,214"}
- ✔ the imported pipeline has all 5 nodes and 6 edges → {"ids": ["Calc", "END", "Route", "Say", "Show"], "edges": 6, "overlap": 0, "rel": "Calc:329,110 END:0,318 Route:0,0 Say:0,110 Show:0,214"}

![UJ-PIPELINE-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4.png)
![UJ-PIPELINE-010-4-import-dev-file.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4-import-dev-file.png)
![UJ-PIPELINE-010-4-import-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4-import-dialog.png)
![UJ-PIPELINE-010-4-import-saved-file.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4-import-saved-file.png)
![UJ-PIPELINE-010-4-imported-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4-imported-canvas.png)

## Step 5 ✔ ELITEA-2051 Fork into another project: a copy appears with attribution and a new id

- ✔ the Fork dialog opens with the project picker and the pipeline name → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nQA5-J10-multi-12181049\nType: pipeline\nCancel\nFork"
- ✔ a notice says the copy was created in the chosen project → "notice"
- ✔ the forked pipeline is listed in QA TEAM → "card"
- ✔ its card shows the "Forked from" attribution → "Forked from"
- ✔ the forked pipeline has a new id → {"original": "970", "fork": "95"}
- ✔ the fork has the same 5 nodes and 6 edges → {"ids": ["Calc", "END", "Route", "Say", "Show"], "edges": 6, "overlap": 0, "rel": "Calc:0,162 END:0,0 Route:0,81 Say:0,323 Show:0,242"}

![UJ-PIPELINE-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5.png)
![UJ-PIPELINE-010-5-fork-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-done.png)
![UJ-PIPELINE-010-5-fork-in-qateam.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-in-qateam.png)
![UJ-PIPELINE-010-5-fork-opened.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-opened.png)
![UJ-PIPELINE-010-5-fork-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-selected.png)

## Step 6 ✔ ELITEA-0842 Export and import a pipeline with Agent nodes: the agents come along, once

- ✔ the export is a ZIP that holds the pipeline file → "qa5-j10-nested-12181049.pipeline.zip"
- ✔ the export carries both nested agents (one .agent.md each) `[D2]` → "qa5-j10-nested-12181049.pipeline.zip"
- ✔ the import dialog lists the two agents as nested entities that will be imported `[D2]` → "Import AGENTS TO IMPORT 3 agents Q QA5-J10-nested-12181049 Q QA5-J10-sub-12181049 Model: global.anthropic.claude-haiku-5-5 Q QA5-J10-sub2-12181049 Model: global.anthropic.claude-haiku-5-5 Agents 3 Toolkits 0 Skills 0 Cancel Import"
- ✔ the import creates one pipeline copy → ["989"]
- ✔ the imported pipeline has the agents attached under Tools `[D2]` → "TOOLS QA5-J10-sub-12181049 base Used by A1 QA5-J10-sub2-12181049 base Not used by any node INTERNAL TOOLS Attachments"
- ✔ the imported pipeline runs and the agent answers with its marker `[D2]` → "Ref: QA5-12181049-AGENT"
- ℹ application counts (before, after import 1, after import 2) → [959, 967, 970]
- ✔ each import creates its own copies of the 2 agents, as on dev (original 2 + 2 per import = 6) → {"agents": 6}
- ✔ deleting an imported pipeline keeps the original agents → "agents still listed"

![UJ-PIPELINE-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6.png)
![UJ-PIPELINE-010-6-after-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-after-delete.png)
![UJ-PIPELINE-010-6-import-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-import-dialog.png)
![UJ-PIPELINE-010-6-imported-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-imported-editor.png)
![UJ-PIPELINE-010-6-run-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-run-reply.png)

