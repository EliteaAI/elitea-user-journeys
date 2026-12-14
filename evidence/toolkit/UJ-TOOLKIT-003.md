# UJ-TOOLKIT-003 — Give an agent the toolkit and get real data in chat: latest run

**KNOWN** · run `12141153` · published 2026-12-14 07:56 UTC · SamvelSimonyan · round · demo.elitea.ai 16 · journey verdict **KNOWN (D2)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-003](../../journeys/toolkit/UJ-TOOLKIT-003-agent-chat.md) · spec: [UJ-TOOLKIT-003-agent-chat.js](../../specs/toolkit/journeys/UJ-TOOLKIT-003-agent-chat.js) · report: [2026-12-11-SamvelSimonyan.md](../../reports/toolkit/2026-12-11-SamvelSimonyan.md) · [history](../../history/toolkit/UJ-TOOLKIT-003.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-003-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D2** reproduced

## Step 0 ✔ Seed (API): credential, GitHub toolkit with Read file + List branches, agent without tools


![UJ-TOOLKIT-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-0.png)

## Step 1 ✔ Agent to Tools to + Toolkit lists Create new and the project toolkits; pick the seeded one

- ✔ the picker offers "Create new" and the seeded toolkit → "Create new asasa conf conf2 github qa5-tk-j3-12141153 Sharepoint desc"
- ✔ the toolkit card appears in the agent Tools → "attach 201"

![UJ-TOOLKIT-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-1.png)
![UJ-TOOLKIT-003-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-1-menu.png)

## Step 2 ✔ Reload: the attached toolkit is still on the agent

- ✔ the card survives a reload → "qa5-tk-j3-12141153"

![UJ-TOOLKIT-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-2.png)
![UJ-TOOLKIT-003-2-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-2-reloaded.png)

## Step 3 ✔ Chat with the agent: ask for the marker line to the reply has it and shows the tool call

- ✔ the reply contains "Marker: QA5-TK-4101" → "Marker: QA5-TK-4101"
- ✔ the reply shows the tool call (read_file of the toolkit) → "Elitea Goal: Read qa5-tk/marker.md in the repository and report the Marker line exactly. · Done when: 1 check Thought for less than a second read_file \"# QA5 toolkit journeys\\n\\nMarker: QA5-TK-4101\\n\\nThis file is read by the Elitea NG toolkit user journeys (UJ-TOOLKIT-*). Do not edit.\\n\" Ma
- ℹ the reply header "Goal" line (the prompt was in English) → "Read qa5-tk/marker.md in the repository and report the Marker line exactly. · Done when: 1 check Thought for less than a second read_file \"# QA5 toolkit journey"

![UJ-TOOLKIT-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-3.png)
![UJ-TOOLKIT-003-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-3-reply.png)
![UJ-TOOLKIT-003-3-tool-call.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-3-tool-call.png)

## Step 4 ✔ Agent to + Toolkit to Create new to GitHub to name, credential, repo, Read file to Save

- ✔ Create new opens the toolkit creation page with a return link to the agent → "/app/toolkits/create?source_application_id=%2210%22&return_url=%2Fagents%2Fall%2F10%3Fname%3Dqa5-tk-j3-ag-12141153"
- ✔ the new toolkit is saved → "POST 201"

![UJ-TOOLKIT-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-4.png)
![UJ-TOOLKIT-003-4-after-save.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-4-after-save.png)

## Step 5 ✘ After Save the user is back on the agent and the new toolkit is attached

- ✘ Save returns to the agent editor (old app: back to the agent, destTab=Configuration) `[D2]` → "/app/toolkits/all/45"
- ✘ the new toolkit is attached to the agent (old app: attached on return) `[D2]` → "qa5-tk-j3-12141153 Show tools"
- ℹ cleanup agent → 204
- ℹ cleanup toolkit 45 → 204
- ℹ cleanup toolkit 44 → 204
- ℹ cleanup credential → 204

![UJ-TOOLKIT-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-5.png)
![UJ-TOOLKIT-003-5-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-5-agent.png)

