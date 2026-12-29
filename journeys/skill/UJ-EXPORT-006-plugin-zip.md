---
id: "UJ-EXPORT-006"
title: "Import a Claude plugin ZIP: every skill and command as a skill, all or none"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "— (draft)"
spec: "specs/skill/journeys/UJ-EXPORT-006-plugin-zip.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none found (check TMS before the first run)"
written: "2026-12-24 DzianisSlava (draft, not run)"
report: "run 12290933 PASS: valid plugin ZIP gives 3 skills, no agent; broken ZIP creates no skill but shows a raw eliteaFetch 400 error (bug pending)"
---

# UJ-EXPORT-006 — Import a Claude plugin ZIP: every skill and command as a skill, all or none

Priority **2** · old app **NOT WALKED** · status **run 12290933 PASS (2026-12-28): broken ZIP shows a raw eliteaFetch 400 error, bug pending**

| | |
|---|---|
| Goal | A user imports a plugin ZIP and gets every skill and command as a skill, all or none |
| Docs | `docs/asp/import-export.mdx` (branch `mintlify`), "Import a Skill" (Plugin ZIP, Result) |
| Spec | [`UJ-EXPORT-006-plugin-zip.js`](../../specs/skill/journeys/UJ-EXPORT-006-plugin-zip.js) · `./run.sh UJ-EXPORT-006` from `specs/skill/` |
| Not repeated here | UJ-SKILL-010 covers plain skill ZIP packages; UJ-SKILL-020 covers file-type and header rules. The plugin ZIP and its all-or-none rule are only here |

The ZIPs are built in memory by the spec (store method, pure JS, no require). The plugin folder layout is guessed and **not in the docs** (to verify): `.claude-plugin/plugin.json`, `skills/<name>/SKILL.md`, `commands/<name>.md`, `.mcp.json`, `agents/<name>.md`, `hooks/<name>.md`. All names start with `qa5-exp-plug-`.

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 0 | Build the valid and the broken plugin ZIP in memory; record the agent baseline | not walked | — |
| 1 | **Add skill** → **Import from file** → the valid plugin ZIP | not walked | the dialog lists what will be imported (to verify) |
| 2 | **Import** | not walked | a message confirms and the dialog closes; three skills are created: two skills and one from the command |
| 3 | Look at Agents, Toolkits and MCPs | not walked | nothing was created from the plugin's MCP server, agent or hook |
| 4 | Import the broken copy (a skill without `description`) | not walked | no skill from it is created |
| 5 | Read the message | not walked | it names the failing item (to verify) |

Unverified in this draft: the plugin folder layout; what the dialog shows before import (step 1); the failure message (step 5); whether the skill ZIP size limits apply to a plugin ZIP.