# UJ-AGENT-020 — Publish exactly what was checked: an agent with skills and a sub-pipeline reaches the catalog clean: latest run

**KNOWN** · run `12151500` · published 2026-12-15 13:42 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-020](../../journeys/agent/UJ-AGENT-020-publish-tree.md) · spec: [UJ-AGENT-020-publish-tree.js](../../specs/agent/journeys/UJ-AGENT-020-publish-tree.js) · report: [2026-12-09-AksanaBakovets.md](../../reports/agent/2026-12-09-AksanaBakovets.md) · [history](../../history/agent/UJ-AGENT-020.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

Known defects: **D22** reproduced · **D23** reproduced · **D24** reproduced · **D25** reproduced · **D26** reproduced

## Step 0 ✔ Seed the tree (API): agent with notes, 2 skills, sub-agent, sub-pipeline with a secret toolkit; skill C and an agent without notes

- ℹ attach statuses (toolkit→pipe, pipe→main, child→main, skill a, skill b) → [201, 201, 201, 201, 201]
- ℹ models of the project (Project / Shared indicator) → ["Claude Haiku 5.5: project 1, shared true", "GPT-5.6-Terra: project 1, shared true", "GPT-6-Luna: project 1, shared true", "GPT-6.1-Sol: project 1, shared true"]
- ✔ the agent shows the sub-agent and the sub-pipeline under Tools → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nqa5-ship-pipe-12151500\nQA5-ship-child-12151500\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nElitea MCP Tools\nShow all"
- ✔ the agent shows its 2 skills → "attached skills: 2"
- ✔ the editor notes show NOTES-SHIP-20 → "QA5 release tree for the publish journey (UJ-AGENT-020) | x |  | x | NOTES-SHIP-20 editor notes of the author | x |  | x |  | x |  | x |  | x |  | x |  | x |  | x"

![UJ-AGENT-020-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-0.png)

## Step 1 ✘ Main agent on a project-specific model (GPT-6-Luna) → Publish → blocked, the message names the model

- ℹ validation report (private model on the main agent) → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 641\nCritical issues\nmodel is not shared and cannot be used in published agents\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead
- ✔ publish is refused (FAIL or an error) → "status=\"FAIL\" err=\"\" blocked=\"\""
- ✘ the message names GPT-6-Luna (old: "Model '…' used by parent agent is project-specific") `[D22]` → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 641\nCritical issues\nmodel is not shared and cannot be used in published agents\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead
- ✔ the message says the model is project-specific / not shared → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 641\nCritical issues\nmodel is not shared and cannot be used in published agents\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead

![UJ-AGENT-020-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-1.png)
![UJ-AGENT-020-1-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-1-report.png)

## Step 2 ✘ Main back on Claude Haiku 5.5; the sub-agent on GPT-6-Luna → Publish → blocked, the message names the sub-agent

- ℹ validation report (private model on the sub-agent) → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 641\nCritical issues\nmodel is not shared and cannot be used in published agents\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead
- ℹ CONTROL (API read, not a verdict): publish_validate answer for the same version → "{\"ai_validation_available\":false,\"counts\":{\"critical\":1,\"suggestions\":1,\"warnings\":1},\"critical_issues\":[{\"context\":\"sub-agent: QA5-ship-child-12151500 (base)\",\"field\":\"llm_settings\",\"issue\":\"model is not shared and cannot be used in published agents\",\"source\":\"determinis
- ✔ publish is refused (FAIL or an error) → "status=\"FAIL\" err=\"\" blocked=\"\""
- ✘ the message names the sub-agent QA5-ship-child `[D22]` → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 641\nCritical issues\nmodel is not shared and cannot be used in published agents\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead
- ✔ the agent stays unpublished (not in the catalog) → "QA5-ship-12151500"

![UJ-AGENT-020-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-2.png)
![UJ-AGENT-020-2-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-2-report.png)

## Step 3 ✔ Sub-agent back on Claude Haiku 5.5 → Publish → Preparation → Validation: passes, nothing about the sub-pipeline

- ℹ validation report (clean tree) → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 641\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-ship-pub-12151500'\nCancel\nPublish\n\n"
- ✔ validation status is PASS or WARN → "status=\"WARN\" err=\"\""
- ✔ no finding names the sub-pipeline qa5-ship-pipe → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 641\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-ship-pub-12151500'\nCancel\nPublish"
- ✔ no finding quotes the TODO line of the pipeline YAML → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 641\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-ship-pub-12151500'\nCancel\nPublish"
- ✔ the report has at least one entry for the agent itself (old: findings exist for the parent or the sub-agent) → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 641\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-ship-pub-12151500'\nCancel\nPublish"

![UJ-AGENT-020-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-3.png)
![UJ-AGENT-020-3-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-3-report.png)

## Step 4 ✘ Another tab attaches skill C; back on the first tab → Publish is refused with a reason, nothing reaches the catalog

- ✔ the first tab still shows the Validation step with Publish → "Publish button in the dialog"
- ℹ answer to the stale Publish → {"dialogOpen": false, "error": "", "body": ""}
- ✘ Publish is refused with a reason (old: "Agent was modified since validation") `[D23]` → "no message"
- ✘ nothing was published: the catalog has no QA5-ship `[D23]` → "catalog has it: true"

![UJ-AGENT-020-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-4.png)
![UJ-AGENT-020-4-answer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-4-answer.png)
![UJ-AGENT-020-4-tab2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-4-tab2.png)

## Step 5 ✘ Restart the wizard → PASS → Publish → the catalog shows the agent, no skill items; its chat answers with SKILL-SHIP-C

- ✔ validation passes again with skill C attached → "status=\"WARN\" err=\"\""
- ✔ the dialog closes after Publish → "dialog still open"
- ✔ the catalog lists QA5-ship → "QA5-ship-12151500"
- ✔ the catalog has no separate item for the skills (3801) → "No listings match\nClear a filter or try different search terms."
- ℹ skills search in the catalog → {"anyOfName": false, "text": "No listings match\nClear a filter or try different search terms."}
- ℹ skills seen in the reply (LLM-dependent) → {"A": false, "B": false, "C": false}
- ✘ the catalog agent answers with SKILL-SHIP-C (the skill attached while the first validation was open) `[D26]` → "A software release is a versioned, packaged set of code that has been tested and made available to users."
- ℹ CONTROL: the editor test chat reply (draft version, same prompt) → "ttached agent qa5-ship-pipe-12151500: this attached agent type is not available as a tool on this worker yet, so it was left out.\n\nThe model returned an incomplete or invalid response. Try again or select another model. Report repeated failures to an administrator.\n\nDetails for support\n2 minut
- ℹ CONTROL: skills in the editor reply → {"A": false, "B": false, "C": false}

![UJ-AGENT-020-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-5.png)
![UJ-AGENT-020-5-catalog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-5-catalog.png)

## Step 6 ✘ Export the published version → the file has the editor notes and no secret

- ℹ published version selected in the editor → true
- ℹ export file → {"name": "qa5-ship-12151500.qa5-ship-pub-12151500b.agent.md", "bytes": 1409, "entries": ["(single file)"]}
- ℹ notes line in the file → "no \"notes\" line"
- ℹ PARITY: old app has no pipelines in the export (5008-8); the new file lists → ["(single file)"]
- ✘ the file carries the editor notes NOTES-SHIP-20 (3758) `[D24]` → "no \"notes\" line"
- ℹ CONTROL: export of the base version → {"name": "qa5-ship-12151500.agent.md", "hasNotes": false, "line": "no \"notes\" line"}
- ✔ no FAKE-SECRET-20 anywhere in the file (5008-8) → "absent"

![UJ-AGENT-020-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-6.png)

## Step 7 ✘ Fork the published agent into a second project → Fork parameters show the editor notes

- ℹ fork dialog text → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nQA5-ship-12151500\nType: agent\nCancel\nFork"
- ✘ Fork parameters show the editor notes NOTES-SHIP-20 (3761) `[D25]` → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nQA5-ship-12151500\nType: agent\nCancel\nFork"
- ℹ project options → ["Select project", "Bugs & Features", "QA TEAM"]
- ℹ fork notice → "A copy was created in the chosen project."
- ✔ the fork says a copy was created → "A copy was created in the chosen project."

![UJ-AGENT-020-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-7.png)
![UJ-AGENT-020-7-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-7-dialog.png)

## Step 8 ✔ Open the fork and its toolkits → notes are there, no secret is pre-filled

- ℹ newest rows in the fork project → ["117 QA5-ship-child-12151500", "116 QA5-ship-child-12151500", "115 QA5-ship-child-12151500", "114 qa5-ship-pipe-12151500", "113 QA5-ship-12151500", "112 QA5-team-child-12151456"]
- ℹ fork tools → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nqa5-ship-pipe-12151500\nQA5-ship-child-12151500\nQA5-ship-child-12151500\nQA5-ship-child-12151500\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nElitea MCP Tools\nShow all"
- ✔ the fork has the editor notes NOTES-SHIP-20 (3762) → "QA5 release tree for the publish journey (UJ-AGENT-020) | x |  | x | NOTES-SHIP-20 editor notes of the author | x |  | x |  | x |  | x |  | x |  | x |  | x |  | x"
- ℹ toolkits copied to the fork project → ["84 qa5-ship-tk-12151500", "75 qa5-ship-tk-12151116", "70 qa5-ship-tk-12142107"]
- ℹ toolkit copy: text and input values → "Toolkits & Indexes\nEdit Toolkit\nConfiguration\nSave\nCancel || "
- ✔ no FAKE-SECRET-20 on the copied toolkit (5008-6) → ""

![UJ-AGENT-020-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-8.png)
![UJ-AGENT-020-8-fork.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-8-fork.png)
![UJ-AGENT-020-8-toolkit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-8-toolkit.png)

## Step 9 ✔ An agent without editor notes: publish, export → notes empty, no error

- ✔ validation passes for the agent without notes → "status=\"WARN\" err=\"\""
- ℹ export of the agent without notes → {"name": "qa5-ship-empty-12151500.qa5-ship-empty-pub-12151500.agent.md", "entries": ["(single file)"], "noteLine": "description: QA5 agent without editor notes (UJ-AGENT-020 step 9)"}
- ✔ the export downloads without an error → "qa5-ship-empty-12151500.qa5-ship-empty-pub-12151500.agent.md, 501 bytes"
- ✔ the notes field is empty or null (3759) → "description: QA5 agent without editor notes (UJ-AGENT-020 step 9)"

![UJ-AGENT-020-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-9.png)

## Step 10 ✔ Cleanup: unpublish both agents, delete the fork

- ℹ published versions of agent 493 → ["qa5-ship-pub-12151500b – 15.12.2026", "qa5-ship-pub-12151500 – 15.12.2026"]
- ℹ unpublished → "qa5-ship-pub-12151500b – 15.12.2026"
- ℹ unpublished → "qa5-ship-pub-12151500 – 15.12.2026"
- ℹ published versions of agent 494 → ["qa5-ship-empty-pub-12151500 – 15.12.2026"]
- ℹ unpublished → "qa5-ship-empty-pub-12151500 – 15.12.2026"
- ℹ published versions of agent 415 → ["qa5-ship-pub-12141918b-withdrawn-1 – 14.12.2026", "qa5-ship-pub-12141918-withdrawn-1 – 14.12.2026"]
- ℹ published versions of agent 428 → ["qa5-ship-pub-12142000b-withdrawn-1 – 14.12.2026", "qa5-ship-pub-12142000-withdrawn-1 – 14.12.2026"]
- ✔ the catalog has neither QA5-ship nor QA5-ship-empty → "catalog search"
- ℹ fork deleted → 204

![UJ-AGENT-020-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-020-10.png)

