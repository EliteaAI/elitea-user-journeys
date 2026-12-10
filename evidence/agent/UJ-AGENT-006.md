# UJ-AGENT-006 — Reuse elsewhere: export an agent, import it into a project, fork a published one: latest run

**KNOWN** · run `12101210` · published 2026-12-10 09:55 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-AGENT-006](../../journeys/agent/UJ-AGENT-006-export-import-fork.md) · spec: [UJ-AGENT-006-export-import-fork.js](../../specs/agent/journeys/UJ-AGENT-006-export-import-fork.js) · report: [2026-12-10-AksanaBakovets-j6.md](../../reports/agent/2026-12-10-AksanaBakovets-j6.md) · [history](../../history/agent/UJ-AGENT-006.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D6** reproduced · **D7** reproduced

## Step 0 ✔ Seed the agent and its sub-pipeline (API)

- ℹ porter ← pipeline relation → "HTTP 201"
- ✔ the agent shows the pipeline under Tools → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nqa5-porter-pipe-12101210\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nElitea MCP Tools\nShow all"

![UJ-AGENT-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-0.png)

## Step 1 ✘ Export the agent → a file downloads with the agent and the pipeline

- ✔ the export icon is shown → "export agent"
- ℹ downloaded → "evidence/j6-qa5-porter-12101210.agent.md"
- ✔ a file downloads (.md / .zip / .json) → "evidence/j6-qa5-porter-12101210.agent.md"
- ✘ the export carries the nested pipeline (a .zip with both, as the old app) `[D6]` → "evidence/j6-qa5-porter-12101210.agent.md"

![UJ-AGENT-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-1.png)

## Step 2 ✘ Agents → Import → choose the file → the dialog lists the agent and the pipeline

- ℹ import preview → "Import\nQ\nAGENTS TO IMPORT\nQA5-porter-12101210\nQA5 agent to export / import\nModel: this project's default\nAgents\n1\nToolkits\n0\nSkills\n0\nBefore you import\nQA5-porter-12101210: the file names no model, so the import gives them this project's default model and says which.\nCancel\nImport"
- ✔ the dialog lists the agent → "Import\nQ\nAGENTS TO IMPORT\nQA5-porter-12101210\nQA5 agent to export / import\nModel: this project's default\nAgents\n1\nToolkits\n0\nSkills\n0\nBefore you import\nQA5-porter-12101210: the file names no model, so the import gives them this project's default model and says which.\nCancel\nImport"
- ✘ the dialog lists the nested pipeline `[D6]` → "Import\nQ\nAGENTS TO IMPORT\nQA5-porter-12101210\nQA5 agent to export / import\nModel: this project's default\nAgents\n1\nToolkits\n0\nSkills\n0\nBefore you import\nQA5-porter-12101210: the file names no model, so the import gives them this project's default model and says which.\nCancel\nImport"
- ✔ no refusal is shown → "agents-import-refusal"

![UJ-AGENT-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-2.png)

## Step 3 ✔ Import → success state

- ✔ the import finishes with the done view → "Import\nImported: QA5-porter-12101210\nQA5-porter-12101210: the file names no model, so it runs on this project's default, global.openai.gpt-5.6-terra (400,000-token context). Change it in the agent's settings.\nCancel\nDone"
- ✔ no "The import failed" message → "Import\nImported: QA5-porter-12101210\nQA5-porter-12101210: the file names no model, so it runs on this project's default, global.openai.gpt-5.6-terra (400,000-token context). Change it in the agent's settings.\nCancel\nDone"
- ℹ new rows after import → [{"id": "226", "name": "QA5-porter-12101210"}]
- ✔ a new copy of the agent exists → "QA5-porter-12101210"

![UJ-AGENT-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-3.png)

## Step 4 ✘ Open the copy → the pipeline is attached → the reply carries the original marker

- ✘ the copy shows the pipeline under Tools `[D6]` → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nElitea MCP Tools\nShow all"
- ✔ the copy answers with the original marker → "I’m the porter agent, here to assist with your requests. Ref: MOV-ORIG-12101210"

![UJ-AGENT-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-4.png)

## Step 5 ✔ Marketplace → a published agent → Hire ▾ → Fork → the wizard

- ℹ listing → "Test Case Generator1"
- ✔ the hire wizard opens → "Hire Test Case Generator1\nStep 1 of 4: Version\nChoose a version\nv1 (current)\nCancel\nNext"

![UJ-AGENT-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-5.png)
![UJ-AGENT-006-5-listing.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-5-listing.png)

## Step 6 ✔ Walk the wizard with Fork → Hire → the forked agent opens and shows it was forked

- ℹ wizard steps → ["Step 1 of 4: Version", "Step 2 of 4: Mode", "Step 3 of 4: Bindings", "Step 4 of 4: Review"]
- ✔ the review says Fork → "Hire Test Case Generator1\nStep 4 of 4: Review\nReview the hire\nFork version v1. Risk tier: low.\nThis agent has no tools.\nCancel\nBack\nHire"
- ✔ the fork completes → "Hired. The agent is in your Workshop."
- ℹ fork meta (API read) → {"name": "Test Case Generator1", "meta": "{\"default_version_id\":\"\"}"}
- ✔ the forked agent shows it was forked → "Forked from Test Case Generator1 v1. Open the listing Edit bindi"

![UJ-AGENT-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-6.png)
![UJ-AGENT-006-6-review.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-6-review.png)

## Step 7 ✔ Chat with the fork → a reply without error

- ✔ the fork replies without an error → "I’m Test Case Generator, your QA partner for turning requirements into clear, prioritized, actionable test cases."

![UJ-AGENT-006-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-7.png)

## Step 8 ✘ Viewer project → Agents: no Import entry, or it is disabled

- ℹ viewer holds import / create permission → {"import": ["models.applications.export_import.export"], "create": false}
- ✘ a Viewer has no usable Import `[D7]` → "import button shown true, enabled true"

![UJ-AGENT-006-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-8.png)

