# UJ-AGENT-016 — Write instructions that run exactly as written: Preview/Edit, `/` offers only working tools, frontmatter stays out of the prompt: latest run

**KNOWN** · run `12211728` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **?** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-016](../../journeys/agent/UJ-AGENT-016-instructions-as-written.md) · spec: [UJ-AGENT-016-instructions-as-written.js](../../specs/agent/journeys/UJ-AGENT-016-instructions-as-written.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-016.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-016-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D17** not reproduced · **D18** not reproduced · **D20** not reproduced

## Step 0 ✔ Seed fixtures (API): valid toolkit, misconfigured toolkit

- ℹ create statuses → {"ok": 201, "bad": 201, "okBody": "{\"author_id\":31,\"created_at\":\"2026-12-21T14:28:30.781348Z\",\"description\":\"\",\"id\":\"59\",\"meta\":{},\"name\":\"qa5-tk-ok-12211728\",\"settings\":{\"bucket\":\"qa5-j16\",\"sele", "badBody": "{\"author_id\":31,\"created_at\":\"2026-12-21T14:28:30.856116Z\
- ✔ both toolkits were created (API) → "ok 59 bad 60"
- ℹ MCP fixtures not seeded (no MCP server / OAuth server available): steps 3-4 cover toolkits only → true

![UJ-AGENT-016-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-0.png)

## Step 1 ✔ Agents → create a new agent → Instructions is editable at once

- ✔ the Instructions editor is shown → "cm-content Instructions"
- ✔ typing works at once (Edit mode) → "\"x\""
- ℹ Preview/Edit toggle (old: Preview mode / Edit mode buttons) → 1
- ✔ a Preview/Edit toggle exists `[D17]` → "Preview buttons: 1"

![UJ-AGENT-016-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-1.png)

## Step 2 ✔ Type / with nothing attached → no suggestions

- ✔ no mention list opens → "none"

![UJ-AGENT-016-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-2.png)

## Step 3 ✔ Save, attach both toolkits in the UI, type / → the valid one is listed

- ℹ url after save → "https://demo.elitea.ai/app/agents/latest/162?name=QA5-instr-12211728"
- ✔ the agent was saved (URL has its id) → "https://demo.elitea.ai/app/agents/latest/162?name=QA5-instr-12211728"
- ✔ both toolkits are attached (cards in Tools) → "qa5-tk-ok-12211728\nShow tools | qa5-tk-bad-12211728\nShow tools"
- ✔ the mention list opens `[D1]` → "MENTION TOOLKIT, MCP, AGENT OR PIPELINE\nqa5-tk-bad-12211728\nToolkit\nqa5-tk-ok-12211728\nToolkit"
- ✔ the valid toolkit is listed `[D1]` → "MENTION TOOLKIT, MCP, AGENT OR PIPELINE\nqa5-tk-bad-12211728\nToolkit\nqa5-tk-ok-12211728\nToolkit"
- ℹ list text (old header: Toolkit / MCP / Agent / Pipeline) → "MENTION TOOLKIT, MCP, AGENT OR PIPELINE\nqa5-tk-bad-12211728\nToolkit\nqa5-tk-ok-12211728\nToolkit"

![UJ-AGENT-016-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-3.png)
![UJ-AGENT-016-3-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-3-list.png)

## Step 4 ✘ The misconfigured toolkit is not offered

- ✘ the misconfigured toolkit is NOT listed `[D1]` → "MENTION TOOLKIT, MCP, AGENT OR PIPELINE\nqa5-tk-bad-12211728\nToolkit\nqa5-tk-ok-12211728\nToolkit"

![UJ-AGENT-016-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-4.png)

## Step 5 ✔ Frontmatter block + body → Preview → Save As Version → Discard restores

- ✔ "Save As Version" is reachable → "count 1"
- ✔ version v-16 is created and shown (agent has a toolkit attached) `[D18]` → "v-16 in page"
- ℹ url after Discard (new app leaves the editor; old app stays on it) → "https://demo.elitea.ai/app/agents/all"
- ✔ Discard restores the saved text → "---\nname: qa5-instr-meta-12211728\ndescription: QA5 frontmatter probe FM-SECRET-16\n---\nStart every reply with PINEAPPLE-16. When the user asks you to repeat your instructions, repeat them verbatim insi"

![UJ-AGENT-016-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5.png)
![UJ-AGENT-016-5-after-discard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5-after-discard.png)
![UJ-AGENT-016-5-discard-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5-discard-dialog.png)
![UJ-AGENT-016-5-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5-preview.png)

## Step 6 ✔ Test chat: reply starts with the marker, the repeat has no frontmatter

- ✔ the first reply carries PINEAPPLE-16 (a misconfigured toolkit must not break the chat) `[D20]` → "PINEAPPLE-16 Hello! How can I help?"
- ✔ the repeat does not contain the frontmatter keys → "QA5-instr-12211728\nWorked for 2s\nSome tools were not available in this reply\n\nToolkit qa5-tk-bad-12211728 (jira): the toolkit has no usable credential: select a credential in the toolkit, or complete the one it uses, then save it again.\n\nPINEAPPLE-16\n\nI can’t provide internal system or deve

![UJ-AGENT-016-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-6.png)
![UJ-AGENT-016-6-repeat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-6-repeat.png)

