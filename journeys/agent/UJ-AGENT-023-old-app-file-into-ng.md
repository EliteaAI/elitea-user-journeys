---
id: "UJ-AGENT-023"
title: "Move work from the old app to the new one: a file exported by dev opens in NG"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J23"
spec: "specs/agent/journeys/UJ-AGENT-023-old-app-file-into-ng.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0142 (Agent Export and Import), ELITEA-0861 (pipeline export/import)"
written: "2026-12-22 DzianisSlava (draft, not run)"
report: "none yet"
---

# UJ-AGENT-023 — Move work from the old app to the new one: a file exported by dev opens in NG

Priority **1** · old app **NOT WALKED** · status **DRAFT: spec written, not run**

| | |
|---|---|
| Goal | A file that the old app (dev.elitea.ai) exported imports into NG and the copy works; the same file shape the other way round is checked by the second half of the journey |
| Docs | `how-tos/agents-pipelines/import-export.mdx`: export file structure, "different ELITEA environments"; `forking.mdx`: "When to Fork vs. Export/Import" |
| Spec | [`UJ-AGENT-023-old-app-file-into-ng.js`](../../specs/agent/journeys/UJ-AGENT-023-old-app-file-into-ng.js) · `./run.sh UJ-AGENT-023` from `specs/agent/` |
| Not repeated here | export and import inside NG (UJ-AGENT-006, UJ-PIPELINE-010) |

Goal (user words): *"My team keeps agents in the old app. I want to carry them to the new app as files and have them answer the same way."*

**The spec does not log in to the old app.** Two sources for the old file, in this order:
1. `RUN_OLD_FILE=<path>`: a real file you exported from dev (an `.agent.md`, or a `.zip` with the nested pipeline). Preferred: it proves the real old format.
2. No variable: the spec builds a file in the format of the docs example (the old app format described there). This only proves the documented shape, not the real export. The verdict then says `old file: synthetic`.

| Step | Action (UI) | New app: expected (observable in UI) |
|---|---|---|
| 0 | Choose the old file (real or synthetic); record which | the file name and its first lines are logged |
| 1 | Agents → Import → choose the file | the dialog lists the agent (and the nested pipeline for a `.zip`); no refusal; model line shows a model the project has, or the first model of the project (docs: model fallback) |
| 2 | **Import** | done view; no "The import failed" |
| 3 | Open the copy; check instructions and toolkits | instructions equal the file's body; toolkits from the file are attached without credentials |
| 4 | Test chat: "Who are you?" | reply contains the marker `Ref: QA5-OLD-<run>` from the instructions |
| 5 | Export the copy from NG and read the header | the NG file keeps `name`, `description`, `agent_type`, the instructions and the toolkits; record extra keys NG adds (for example `schema`, `reasoning_effort`) as info |
| 6 | Import the NG file again | the dialog opens with no refusal (round trip) |

Control run: if step 1 refuses a real old file, build the synthetic file and import it. If the synthetic file works, the defect is in the old format (record the file); if it fails too, the defect is in NG import.
Cleanup: delete the imported copies (listed in `fixtures`).
