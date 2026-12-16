# UJ-PIPELINE-010 — Move a pipeline between projects: export, import, fork: latest run

**KNOWN** · run `12151620` · published 2026-12-15 12:45 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-010](../../journeys/pipeline/UJ-PIPELINE-010-export-import-fork.md) · spec: [UJ-PIPELINE-010-export-import-fork.js](../../specs/pipeline/journeys/UJ-PIPELINE-010-export-import-fork.js) · report: [2026-12-14-bhargavipatel22.md](../../reports/pipeline/2026-12-14-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-010.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-0.png)

## Step 1 ✘ ELITEA-2050 Export: a file downloads with the pipeline structure

- ✔ a file download starts (a .pipeline.md file) → "qa5-j10-multi-12151620.pipeline.md"
- ✔ the file holds the name → "---\nschema: elitea.agent/v1\nname: QA5-J10-multi-12151620\ndescription: 'QA5 J10 export fixture: router, llm, code, printe"
- ✔ the file holds the nodes (router, llm, code, printer) → "node types in file"
- ✔ the file holds the state block → "state:"
- ✘ the file holds pipeline_settings with edges and node positions `[D1]` → "pipeline_settings: false"

![UJ-PIPELINE-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-1.png)

## Step 2 ✔ ELITEA-0861 Import the exported file: nodes and connections come back

- ✔ the import creates a second pipeline with the same name → ["475"]
- ✔ the imported pipeline has the same nodes → {"before": ["Calc", "END", "Route", "Say", "Show"], "after": ["Calc", "END", "Route", "Say", "Show"]}
- ✔ the imported pipeline has the same number of connections → {"before": 6, "after": 6}

![UJ-PIPELINE-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2.png)
![UJ-PIPELINE-010-2-import-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2-import-dialog.png)
![UJ-PIPELINE-010-2-imported-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2-imported-canvas.png)
![UJ-PIPELINE-010-2-original-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-2-original-canvas.png)

## Step 3 ✔ ELITEA-2012 Export, delete the original, import: new id, fields kept, it runs

- ✔ the export holds both chat starters → "starters in file"
- ✔ the original no longer exists → []
- ✔ the imported pipeline exists once → ["476"]
- ✔ the imported pipeline has a new id → {"original": "471", "copy": "476"}
- ✔ name and description are kept → ["QA5-J10-rt-12151620", "QA5 J10 round trip description", "x", "on"]
- ✔ both chat starters are kept → ["QA5 starter one", "QA5 starter two"]
- ✔ the imported pipeline runs and answers with its marker → "Ref: QA5-12151620-RT"

![UJ-PIPELINE-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-3.png)
![UJ-PIPELINE-010-3-imported-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-3-imported-editor.png)
![UJ-PIPELINE-010-3-run-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-3-run-reply.png)

## Step 4 ✘ ELITEA-0835 After import the layout of pipeline_settings is applied (no overlap)

- ✘ after a node drag and Save, the export file holds pipeline_settings with the node positions `[D1]` → "pipeline_settings: false"
- ℹ import of the file exported after a UI save → "Import Q AGENTS TO IMPORT QA5-J10-multi-12151620 QA5 J10 export fixture: router, llm, code, printer Agents 1 Toolkits 0 Skills 0 applications[0].versions[0].llm_settings.max_tokens: must be a non-negative number Field: applications[0].versions[0].llm_settings.max_tokens Cancel Import"
- ✔ this import adds exactly one new pipeline → {"known": ["475", "470"], "copies": ["477"]}
- ✔ no two nodes overlap on the canvas right after the import → {"ids": ["Calc", "END", "Route", "Say", "Show"], "edges": 6, "overlap": 0, "rel": "Calc:271,91 END:0,267 Route:0,0 Say:0,94 Show:0,182"}
- ✔ the imported pipeline has all 5 nodes and 6 edges → {"ids": ["Calc", "END", "Route", "Say", "Show"], "edges": 6, "overlap": 0, "rel": "Calc:271,91 END:0,267 Route:0,0 Say:0,94 Show:0,182"}

![UJ-PIPELINE-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4.png)
![UJ-PIPELINE-010-4-import-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4-import-dialog.png)
![UJ-PIPELINE-010-4-import-saved-file.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4-import-saved-file.png)
![UJ-PIPELINE-010-4-imported-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-4-imported-canvas.png)

## Step 5 ✔ ELITEA-2051 Fork into another project: a copy appears with attribution and a new id

- ✔ the Fork dialog opens with the project picker and the pipeline name → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nQA5-J10-multi-12151620\nType: pipeline\nCancel\nFork"
- ✔ a notice says the copy was created in the chosen project → "notice"
- ✔ the forked pipeline is listed in QA TEAM → "card"
- ✔ its card shows the "Forked from" attribution → "Forked from"
- ✔ the forked pipeline has a new id → {"original": "470", "fork": "67"}
- ✔ the fork has the same 5 nodes and 6 edges → {"ids": ["Calc", "END", "Route", "Say", "Show"], "edges": 6, "overlap": 0, "rel": "Calc:271,91 END:0,267 Route:0,0 Say:0,94 Show:0,182"}

![UJ-PIPELINE-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5.png)
![UJ-PIPELINE-010-5-fork-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-done.png)
![UJ-PIPELINE-010-5-fork-in-qateam.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-in-qateam.png)
![UJ-PIPELINE-010-5-fork-opened.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-opened.png)
![UJ-PIPELINE-010-5-fork-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-5-fork-selected.png)

## Step 6 ✘ ELITEA-0842 Export and import a pipeline with Agent nodes: the agents come along, once

- ✔ the export file names the pipeline → "---\nschema: elitea.agent/v1\nname: QA5-J10-nested-12151620\ndescription: QA5 J10 nested entities\nmodel"
- ✘ the export carries both nested agents (nested_agents) `[D2]` → "---\nschema: elitea.agent/v1\nname: QA5-J10-nested-12151620\ndescription: QA5 J10 nested entities\nmodel: global.anthropic.claude-haiku-5-5\nreasoning_effort: auto\nagent_type: pipeline\nstep_limit: 25\nmemory:\n  enabled: true\n  recall:\n    max_entries: 12\n    max_tokens: 1500\n  write: auto_at
- ✘ the import dialog lists the two agents as nested entities that will be imported `[D2]` → "Import Q AGENTS TO IMPORT QA5-J10-nested-12151620 QA5 J10 nested entities Agents 1 Toolkits 0 Skills 0 Before you import Not imported (this file cannot carry them): QA5-J10-nested-12151620: QA5-J10-sub-12151620 (nested agent) QA5-J10-nested-12151620: QA5-J10-sub2-12151620 (nested agent) Cancel Impo
- ✔ the import creates one pipeline copy → ["490"]
- ✘ the imported pipeline has the agents attached under Tools `[D2]` → "TOOLS Toolkit MCP Agent Pipeline INTERNAL TOOLS Attachments"
- ✘ the imported pipeline runs and the agent answers with its marker `[D2]` → "Elitea\nRequest refused\n\nThe execution input is invalid.\n\nDetails for support\n2 minutes ago"
- ℹ application counts (before, after import 1, after import 2) → [482, 499, 501]
- ✔ importing the file twice leaves one copy of each agent (no duplicates) → {"agents": 2}
- ✔ deleting an imported pipeline keeps the original agents → "agents still listed"

![UJ-PIPELINE-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6.png)
![UJ-PIPELINE-010-6-after-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-after-delete.png)
![UJ-PIPELINE-010-6-import-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-import-dialog.png)
![UJ-PIPELINE-010-6-imported-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-imported-editor.png)
![UJ-PIPELINE-010-6-run-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-010-6-run-reply.png)

