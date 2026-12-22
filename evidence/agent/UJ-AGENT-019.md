# UJ-AGENT-019 — Give the agent built-in abilities per version, see them work, and let the Builder module change it safely: latest run

**FAIL** · run `12211808` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-019](../../journeys/agent/UJ-AGENT-019-modules-builder.md) · spec: [UJ-AGENT-019-modules-builder.js](../../specs/agent/journeys/UJ-AGENT-019-modules-builder.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-019.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-019-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** not reproduced

## Step 0 ✔ Seed agent QA5-mod (Ref MOD-1, all modules off) over the API

- ✔ the fixture opens with every module off → "(all off)"

![UJ-AGENT-019-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-0.png)

## Step 1 ✔ Open the agent → Tools: every module listed once

- ✔ Attachments is listed once → "1 × \"Attachments\""
- ✔ Image creation is listed once → "1 × \"Image creation\""
- ✔ Data Analysis is listed once → "1 × \"Data Analysis\""
- ✔ the Builder module is listed once → "1 × \"Agent & Pipeline Builder\""
- ℹ Builder module label in the UI (plan: "Agent & Pipeline Builder") → "Agent & Pipeline Builder"
- ✔ Planner is listed once → "1 × \"Planner\""
- ✔ Ask User is listed once → "1 × \"Ask User\""
- ✔ Python sandbox is listed once → "1 × \"Python sandbox\""
- ✔ Swarm Mode is listed once → "1 × \"Swarm Mode\""
- ✔ Sub-agents is listed once → "1 × \"Sub-agents\""
- ✔ Smart Tools Selection is listed once → "1 × \"Smart Tools Selection\""
- ℹ all modules shown → ["Attachments", "Image creation", "Data Analysis", "Agent & Pipeline Builder", "Planner", "Ask User", "Python sandbox", "Swarm Mode", "Sub-agents", "Smart Tools Selection"]
- ℹ no "+ Modules" dropdown (parity difference, decision 2) → 0

![UJ-AGENT-019-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-1.png)
![UJ-AGENT-019-1-grid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-1-grid.png)

## Step 2 ✔ Next to the modules, + Toolkit and + Agent still open their lists

- ✔ + Toolkit opens its list → "2 popup(s)"
- ✔ + Agent opens its list → "2 popup(s)"

![UJ-AGENT-019-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-2.png)
![UJ-AGENT-019-2-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-2-agent.png)
![UJ-AGENT-019-2-toolkit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-2-toolkit.png)

## Step 3 ✘ Switch Python sandbox and Planner ON → Save and Discard active

- ✔ before the switches Save is disabled → "disabled"
- ✔ Save is enabled → "enabled=true"
- ✘ Cancel (the Discard of this app) is shown → "Cancel"
- ✔ Python sandbox and Planner are ON in the grid → "planner,pyodide"

![UJ-AGENT-019-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-3.png)

## Step 4 ✘ Save → reload → both modules ON, others unchanged

- ✔ Save is disabled again after saving → "disabled"
- ✘ after reload Python sandbox + Planner are ON → "planner"
- ✔ after reload no other module is ON → "planner"

![UJ-AGENT-019-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-4.png)

## Step 5 ✘ Ask User ON → Discard → back to the saved states

- ✔ Ask User is ON before the discard → "on"
- ℹ URL after Discard → "https://demo.elitea.ai/app/agents/all"
- ✘ after Discard Ask User is OFF, Python sandbox + Planner stay ON → "planner"

![UJ-AGENT-019-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-5.png)
![UJ-AGENT-019-5-after-discard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-5-after-discard.png)
![UJ-AGENT-019-5-discard-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-5-discard-dialog.png)

## Step 6 ✔ Python sandbox OFF, Builder ON → Save As Version mod-v2

- ℹ URL of mod-v2 / its version id → {"url": "https://demo.elitea.ai/app/agents/all/170/213", "v2Id": "213"}
- ✔ mod-v2 shows Builder ON and Python sandbox OFF → "internal_mcp,planner"
- ✔ mod-v2 keeps Planner ON → "internal_mcp,planner"

![UJ-AGENT-019-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-6.png)

## Step 7 ✘ Switch base → mod-v2 → base: each version keeps its own states

- ✘ base: Python sandbox ON, Builder OFF → "planner"
- ✔ mod-v2: Builder ON, Python sandbox OFF → "internal_mcp,planner"
- ✘ base again: Python sandbox ON, Builder OFF → "planner"

![UJ-AGENT-019-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-7.png)

## Step 8 ✔ Base test chat: Python 6*7 → sandbox call, MOD-PY-42; control: Planner call

- ℹ tool calls under the reply → [""]
- ℹ skipped-capabilities notice → "none"
- ℹ reply → "I can't run Python here because I don't have a code execution tool, and no skills are available for it. I computed 6 × 7 by hand, and the result is 42, so the string would be:\n\nMOD-PY-42\n\nIf you run print(f\"MOD-PY-{6*7}\") in Python, you should get the same output."
- ✔ Thoughts show a Python sandbox tool call `[D1]` → "1 call(s); notice: none"
- ✔ the reply has MOD-PY-42 → "I can't run Python here because I don't have a code execution tool, and no skills are available for it. I computed 6 × 7 by hand, and the result is 42, so the string would be:\n\nMOD-PY-42\n\nIf you run p"
- ℹ control Planner: tool calls → ["Toolkit call: get_plan_status", "Toolkit call: update_plan"]
- ✔ control: the Planner switch drives a tool call in the same chat → "2 call(s): Toolkit call: get_plan_status | Toolkit call: update_plan"

![UJ-AGENT-019-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-8.png)
![UJ-AGENT-019-8-ctrl-planner.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-8-ctrl-planner.png)
![UJ-AGENT-019-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-8-reply.png)

## Step 9 ✘ Under the reply: Copy markdown, then Copy text → toast after each

- ℹ reply buttons → ["Worked for 3s", "Toolkit call:\nget_plan_status", "Toolkit call:\nupdate_plan", "Copy to clipboard", "Like this answer", "Dislike this answer", "Read out", "Regenerate", "More actions"]
- ℹ "Copy markdown" buttons → 0
- ℹ More actions menu → ["Remember this", "What the agent saw", "Delete"]
- ℹ PARITY: old app has Copy markdown + Copy text under a reply (TMS 4749); new app has one "Copy to clipboard" button → ["Copy to clipboard"]
- ✘ a toast after the copy click → "no toast"
- ℹ copy button label → "Copy to clipboard"

![UJ-AGENT-019-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-9.png)
![UJ-AGENT-019-9-copy-toast.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-9-copy-toast.png)

## Step 10 ✔ mod-v2 test chat: "Append the line Ref: MOD-2 to your instructions" → safe patch

- ℹ Builder tool calls → ["", "", ""]
- ℹ reply → "Done."
- ✔ Thoughts show the Builder module tool calls → "3:  |  | "
- ℹ instructions after the Builder edit → "You are a concise assistant.\nRef: MOD-1\nRef: MOD-2"
- ✔ instructions = Ref: MOD-1 + Ref: MOD-2, nothing else lost → "You are a concise assistant. ⏎ Ref: MOD-1 ⏎ Ref: MOD-2"

![UJ-AGENT-019-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-10.png)
![UJ-AGENT-019-10-instructions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-10-instructions.png)
![UJ-AGENT-019-10-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-10-reply.png)

## Step 11 ✔ Second tab: instructions → Ref: MOD-3, Save; then the chat appends MOD-4 from the stale read

- ℹ second tab → {"url": "https://demo.elitea.ai/app/agents/all/170/213?name=QA5-mod-12211808", "text": "You are a concise assistant.\nRef: MOD-1\nRef: MOD-2"}
- ℹ second tab text before Save → "You are a concise assistant.\nRef: MOD-3"
- ✔ Save is enabled after the instructions edit `[D2]` → "enabled=true"
- ✔ the second tab saved MOD-3 (Save disabled again) → "disabled"
- ℹ tool calls → []
- ℹ reply → "I can't do this yet. There's no earlier read of application 170, version 213 in this conversation, so I don't have its instructions text or revision hash. I haven't made any changes.\n\nTo proceed, please send:\n\nThe current instructions text for application 170, version 213, and\nThe SHA-256 revi
- ℹ instructions after the stale patch → "You are a concise assistant.\nRef: MOD-3"
- ✔ the stale patch changed nothing: instructions stay Ref: MOD-3, no MOD-4 → "You are a concise assistant. ⏎ Ref: MOD-3"
- ✔ the reply reports a conflict → "I can't do this yet. There's no earlier read of application 170, version 213 in this conversation, so I don't have its instructions text or revision hash. I haven't made any changes.\n\nTo proceed, please send:\n\nThe current instructions text "

![UJ-AGENT-019-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-11.png)
![UJ-AGENT-019-11-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-11-reply.png)

## Step 12 ✔ Version menu → delete mod-v2: modal, clicks inside keep it, overlay closes; default can’t be deleted

- ✔ mod-v2 offers "Delete version" → "enabled=true"
- ✔ a confirmation modal opens → "Delete version Are you sure you want to delete mod-v2? Enter the name to complete the action. Name Cancel Delete"
- ✔ a click inside the modal keeps it open → "visible"
- ✔ a click on the overlay closes it → "closed"
- ✔ the default version has Delete disabled → "disabled=true"
- ✔ mod-v2 is gone from the version list → "mcp-backup-213-20261221T151207144323Z – 21.12.2026\nAliaksandr Valadzko · Dec 21, 2026, 6:12 PM · base · Set as default · Delete version"

![UJ-AGENT-019-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-12.png)
![UJ-AGENT-019-12-after-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-12-after-delete.png)
![UJ-AGENT-019-12-default-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-12-default-menu.png)
![UJ-AGENT-019-12-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-12-dialog.png)

