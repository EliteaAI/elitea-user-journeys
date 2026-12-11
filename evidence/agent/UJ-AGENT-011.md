# UJ-AGENT-011 — Use a teammate's agent as a Viewer: read it, switch versions, chat — never change it: latest run

**KNOWN** · run `12110012` · published 2026-12-10 21:45 UTC · AksanaBakovets · round · demo.elitea.ai 21 · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-AGENT-011](../../journeys/agent/UJ-AGENT-011-viewer-agent.md) · spec: [UJ-AGENT-011-viewer-agent.js](../../specs/agent/journeys/UJ-AGENT-011-viewer-agent.js) · report: [2026-12-11-AksanaBakovets-j11.md](../../reports/agent/2026-12-11-AksanaBakovets-j11.md) · [history](../../history/agent/UJ-AGENT-011.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-011-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D13** reproduced · **D14** reproduced

## Step 0 ✔ Precondition: an agent with 2 versions visible in Viewer project 21

- ℹ project switched in storage → {"from": "18", "to": "21"}
- ✔ the project is the Viewer project (QA TEAM) → "https://demo.elitea.ai/app/agents/all/53?name=QA+SDLC+Copilot"
- ✔ agent 53 opens for the Viewer → "QA SDLC Copilot"

![UJ-AGENT-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-0.png)
![UJ-AGENT-011-0-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-0-agent.png)

## Step 1 ✘ Open the agent as Viewer: no enabled Save / Save As Version / Discard

- ✔ Save is disabled → "save disabled"
- ✘ Save As Version is hidden or disabled `[D13]` → "count 1"
- ✘ Cancel/Discard is hidden or disabled `[D13]` → "count 1"

![UJ-AGENT-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-1.png)

## Step 2 ✘ Action bar: no Edit with AI, no Delete / Publish; fields read-only

- ✘ no Edit with AI `[D13]` → "count 1"
- ✘ no Delete `[D13]` → "count 1"
- ✘ name field is read-only `[D14]` → "readOnly/disabled=false"

![UJ-AGENT-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-2.png)

## Step 3 ✔ Switch the version dropdown to the other version

- ✔ the selector now shows V1 → "base -> V1 – 07.12.2026"

![UJ-AGENT-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-3.png)
![UJ-AGENT-011-3-switched.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-3-switched.png)

## Step 4 ✔ Chat with the agent

- ✔ the agent answers the Viewer → "Hello—ready to help make quality risks visible and manageable."

![UJ-AGENT-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-4.png)
![UJ-AGENT-011-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-4-reply.png)

## Step 5 ✘ Try to edit the agent (name field) and save with Ctrl+S; reload shows the original

- ℹ UI feedback after Save → ["Failed to save your changes."]
- ℹ Save enabled after typing as Viewer → true
- ✘ the name field is read-only for a Viewer `[D14]` → "readOnly/disabled=false"
- ✔ after reload the name is unchanged (server refused the save) → "name after reload: \"QA SDLC Copilot\""

![UJ-AGENT-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-5.png)
![UJ-AGENT-011-5-after-edit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-5-after-edit.png)

