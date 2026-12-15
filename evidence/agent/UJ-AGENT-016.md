# UJ-AGENT-016 — Write instructions that run exactly as written: Preview/Edit, `/` offers only working tools, frontmatter stays out of the prompt: latest run

**KNOWN** · run `12112022` · published 2026-12-11 18:11 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **?** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-016](../../journeys/agent/UJ-AGENT-016-instructions-as-written.md) · spec: [UJ-AGENT-016-instructions-as-written.js](../../specs/agent/journeys/UJ-AGENT-016-instructions-as-written.js) · report: [2026-12-09-AksanaBakovets.md](../../reports/agent/2026-12-09-AksanaBakovets.md) · [history](../../history/agent/UJ-AGENT-016.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

Known defects: **D1** reproduced · **D17** reproduced · **D18** reproduced · **D20** reproduced

## Step 0 ✔ Seed fixtures (API): valid toolkit, misconfigured toolkit

- ℹ create statuses → {"ok": 201, "bad": 201, "okBody": "{\"author_id\":37,\"created_at\":\"2026-12-11T17:22:22.714234Z\",\"description\":\"\",\"id\":\"136\",\"meta\":{},\"name\":\"qa5-tk-ok-12112022\",\"settings\":{\"bucket\":\"qa5-j16\",\"sel", "badBody": "{\"author_id\":37,\"created_at\":\"2026-12-11T17:22:22.926146Z\
- ✔ both toolkits were created (API) → "ok 136 bad 137"
- ℹ MCP fixtures not seeded (no MCP server / OAuth server available): steps 3-4 cover toolkits only → true

![UJ-AGENT-016-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-0.png)

## Step 1 ✘ Agents → create a new agent → Instructions is editable at once

- ✔ the Instructions editor is shown → "cm-content Instructions"
- ✔ typing works at once (Edit mode) → "\"x\""
- ℹ Preview/Edit toggle (old: Preview mode / Edit mode buttons) → 0
- ✘ a Preview/Edit toggle exists `[D17]` → "Preview buttons: 0"

![UJ-AGENT-016-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-1.png)

## Step 2 ✔ Type / with nothing attached → no suggestions

- ✔ no mention list opens → "none"

![UJ-AGENT-016-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-2.png)

## Step 3 ✘ Save, attach both toolkits in the UI, type / → the valid one is listed

- ℹ url after save → "https://demo.elitea.ai/app/agents/latest/381?name=QA5-instr-12112022"
- ✔ the agent was saved (URL has its id) → "https://demo.elitea.ai/app/agents/latest/381?name=QA5-instr-12112022"
- ✔ both toolkits are attached (cards in Tools) → "qa5-tk-ok-12112022\nShow tools | qa5-tk-bad-12112022\nShow tools"
- ✘ the mention list opens `[D1]` → "no list"
- ✘ the valid toolkit is listed `[D1]` → ""
- ℹ list text (old header: Toolkit / MCP / Agent / Pipeline) → ""

![UJ-AGENT-016-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-3.png)

## Step 4 ✘ The misconfigured toolkit is not offered

- ✘ the misconfigured toolkit is NOT listed `[D1]` → ""

![UJ-AGENT-016-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-4.png)

## Step 5 ✘ Frontmatter block + body → Preview → Save As Version → Discard restores

- ✔ "Save As Version" is reachable → "count 1"
- ✘ version v-16 is created and shown (agent has a toolkit attached) `[D18]` → "v-16 in page"
- ℹ url after Discard (new app leaves the editor; old app stays on it) → "https://demo.elitea.ai/app/agents/all"
- ✔ Discard restores the saved text → "---\nname: qa5-instr-meta-12112022\ndescription: QA5 frontmatter probe FM-SECRET-16\n---\nStart every reply with PINEAPPLE-16. When the user asks you to repeat your instructions, repeat them verbatim insi"

![UJ-AGENT-016-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5.png)
![UJ-AGENT-016-5-after-discard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5-after-discard.png)
![UJ-AGENT-016-5-discard-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5-discard-dialog.png)

## Step 6 ✘ Test chat: reply starts with the marker, the repeat has no frontmatter

- ✘ the first reply carries PINEAPPLE-16 (a misconfigured toolkit must not break the chat) `[D20]` → "QA5-instr-12112022\n\nThe runtime operation failed.\n\nDetails for support\n2 minutes ago"
- ✔ the repeat does not contain the frontmatter keys → "QA5-instr-12112022\n\nThe runtime operation failed.\n\nDetails for support\n2 minutes ago"

![UJ-AGENT-016-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-6.png)
![UJ-AGENT-016-6-repeat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-6-repeat.png)

