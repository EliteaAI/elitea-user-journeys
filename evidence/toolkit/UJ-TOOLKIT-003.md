# UJ-TOOLKIT-003 — Give an agent the toolkit and get real data in chat: latest run

**Corresponds to Old app** · run `12181618` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D2)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-003](../../journeys/toolkit/UJ-TOOLKIT-003-agent-chat.md) · spec: [UJ-TOOLKIT-003-agent-chat.js](../../specs/toolkit/journeys/UJ-TOOLKIT-003-agent-chat.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-003.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-003-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D2** not reproduced

## Step 0 ✔ Seed (API): credential, GitHub toolkit with Read file + List branches, agent without tools


![UJ-TOOLKIT-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-0.png)

## Step 1 ✔ Agent to Tools to + Toolkit lists Create new and the project toolkits; pick the seeded one

- ✔ the picker offers "Create new" and the seeded toolkit → "Create new Artifact Toolkit2 qa5-del-test qa5-gh-public QA5-multi-tk-12161635 qa5-tk-j3-12181618"
- ✔ the toolkit card appears in the agent Tools → "attach 201"

![UJ-TOOLKIT-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-1.png)
![UJ-TOOLKIT-003-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-1-menu.png)

## Step 2 ✔ Reload: the attached toolkit is still on the agent

- ✔ the card survives a reload → "qa5-tk-j3-12181618"

![UJ-TOOLKIT-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-2.png)
![UJ-TOOLKIT-003-2-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-2-reloaded.png)

## Step 3 ✔ Chat with the agent: ask for the marker line to the reply has it and shows the tool call

- ✔ the reply contains "Marker: QA5-TK-4101" → "Marker: QA5-TK-4101"
- ✔ the reply shows the tool call (read_file of the toolkit) → "Elitea Goal: Read qa5-tk/marker.md in the repository and report the Marker line exactly. · Done when: 1 check Worked for <1s Toolkit call: qa5-tk-j3-12181618 · read_file Marker: QA5-TK-4101 1 minute ago"
- ℹ the reply header "Goal" line (the prompt was in English) → "Read qa5-tk/marker.md in the repository and report the Marker line exactly. · Done when: 1 check Worked for <1s Toolkit call: qa5-tk-j3-12181618 · read_file Mar"

![UJ-TOOLKIT-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-3.png)
![UJ-TOOLKIT-003-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-3-reply.png)
![UJ-TOOLKIT-003-3-tool-call.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-3-tool-call.png)

## Step 4 ✔ Agent to + Toolkit to Create new to GitHub to name, credential, repo, Read file to Save

- ✔ Create new opens the toolkit creation page with a return link to the agent → "/app/toolkits/create?source_application_id=%22248%22&return_url=%2Fagents%2Fall%2F248%3Fname%3Dqa5-tk-j3-ag-12181618"
- ✔ the new toolkit is saved → "POST 201"

![UJ-TOOLKIT-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-4.png)
![UJ-TOOLKIT-003-4-after-save.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-4-after-save.png)

## Step 5 ✔ After Save the user is back on the agent and the new toolkit is attached

- ✔ Save returns to the agent editor (old app: back to the agent, destTab=Configuration) `[D2]` → "/app/agents/all/248?name=qa5-tk-j3-ag-12181618"
- ✔ the new toolkit is attached to the agent (old app: attached on return) `[D2]` → "qa5-tk-j3-12181618 Show tools · qa5-tk-j3-new-12181618 Show tools"
- ℹ cleanup agent → 204
- ℹ cleanup toolkit 242 → 204
- ℹ cleanup toolkit 241 → 204
- ℹ cleanup credential → 204

![UJ-TOOLKIT-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-5.png)
![UJ-TOOLKIT-003-5-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-5-agent.png)

