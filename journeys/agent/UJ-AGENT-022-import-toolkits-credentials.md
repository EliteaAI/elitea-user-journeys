---
id: "UJ-AGENT-022"
title: "Import an agent with toolkits: reuse, no credentials, clear next step"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J22"
spec: "specs/agent/journeys/UJ-AGENT-022-import-toolkits-credentials.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0142 (Agent Export and Import), ELITEA-0143 (Agent with Toolkits)"
written: "2026-12-22 DzianisSlava (draft, not run)"
report: "none yet"
---

# UJ-AGENT-022 — Import an agent with toolkits: reuse, no credentials, clear next step

Priority **1** · old app **NOT WALKED** · status **DRAFT: spec written, not run**

| | |
|---|---|
| Goal | An agent file with toolkits imports into a project, the toolkits come without credentials, the import says which ones need setup, and a second import reuses the toolkit instead of duplicating it |
| Docs | `how-tos/agents-pipelines/import-export.mdx`: "What gets imported", "Toolkits During Import", Security Note |
| Related issues | elitea_issues #3723, #3806, #2209, #3802 (all closed or open, see the history of each before filing anything) |
| Spec | [`UJ-AGENT-022-import-toolkits-credentials.js`](../../specs/agent/journeys/UJ-AGENT-022-import-toolkits-credentials.js) · `./run.sh UJ-AGENT-022` from `specs/agent/` |
| Not repeated here | nested agents and fork (UJ-AGENT-006), skills (UJ-SKILL-015) |

Goal (user words): *"I import an agent that uses a Confluence toolkit. I want to see the toolkit come with its tools and settings, be told that I must add the credentials, and not get a second copy of the toolkit when I import again."*

The file is built by the spec in the format of the docs example (frontmatter, `toolkits:` with `settings` and `tools`, no credentials). No export from the old app is needed.

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 0 | Build the file `qa5-tk-agent-<run>.agent.md`: one agent, one `confluence` toolkit named `QA5-tk-<run>` with 2 tools and no `confluence_configuration` credentials | not walked | file exists; no fixtures are created before the first import |
| 1 | Agents → Import → choose the file | not walked | dialog lists the agent; **Show details** lists the toolkit `QA5-tk-<run>` with its 2 tools; no refusal |
| 2 | **Import** | not walked | the done view lists the agent and the toolkit; toolkits that need extra configuration are in a separate section; no "The import failed" |
| 3 | Open the imported agent → toolkit section | not walked | the toolkit is attached with the 2 tools; credentials are empty (no value is shown for the Confluence configuration) |
| 4 | Toolkits list | not walked | exactly one toolkit named `QA5-tk-<run>` |
| 5 | Import the same file a second time | not walked | the toolkit is reused: still one toolkit `QA5-tk-<run>` in the list; the second agent copy points to it |
| 6 | Import a file whose toolkit type is not known (`qa5_unknown_type`) | not walked | the preview and the done view are logged; the check is that a message names the skipped toolkit (docs promise this for deprecated types). If the import is refused instead, the refusal text is logged and no check fails |

Control run: if step 3 or 4 fails, repeat with a toolkit that needs no configuration (type `artifact` from the docs example) to separate "toolkit not created" from "toolkit shown without credentials".
Cleanup: delete both imported agents and the toolkit `QA5-tk-<run>` (the spec lists them in `fixtures`).
Unverified in this draft: the exact labels and test ids of the import details and done view for toolkits. The spec reads the dialog text and logs it with `info`; adjust after the first run.
