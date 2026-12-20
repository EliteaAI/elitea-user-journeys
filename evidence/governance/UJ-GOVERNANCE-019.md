# UJ-GOVERNANCE-019 — Turn real-traffic problems into a fix: latest run

**KNOWN** · run `12190245` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **FAIL (no equivalent)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-GOVERNANCE-019](../../journeys/governance/UJ-GOVERNANCE-019-analyze-real-traffic.md) · spec: [UJ-GOVERNANCE-019-analyze-real-traffic.js](../../specs/governance/journeys/UJ-GOVERNANCE-019-analyze-real-traffic.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-019.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-019-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P3** reproduced

## Step 0 ✔ Seed fixtures (API): an agent whose instructions contradict its users (English users, "reply only in French")


![UJ-GOVERNANCE-019-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-0.png)

## Step 1 ✔ Real traffic: two chat turns ask for English, the agent answers in French

- ℹ replies → ["La capitale du Japon est Tokyo.\nRef: EVL19-1-12190245", "La capitale de l’Italie est Rome.\nRef: EVL19-1-12190245"]
- ✔ both replies carry this run's marker (the agent v1 answered) → ["La capitale du Japon est Tokyo.\nRef: EVL19-1-12190245", "La capitale de l’Italie est Rome.\nRef: EVL19-1-12190245"]
- ✔ the agent answers in French although the user asked for English (the real-traffic problem) → "La capitale de l’Italie est Rome.\nRef: EVL19-1-12190245"

![UJ-GOVERNANCE-019-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-1.png)

## Step 2 ✘ The reply: a user dislikes it; no "Analyze with AI" on the turn (old: Monitoring → Analyze with AI)

- ℹ dislike enabled before click → true
- ℹ reply ⋯ menu → ["Remember this", "Open as document", "Fork from here", "What the agent saw"]
- ✔ the dislike is recorded on the reply (thumb pressed) → "true"
- ✘ the reply offers an AI analysis of this real turn, to turn it into a fix (old: row ⋮ → Analyze with AI, `old/j19-2-findings.png`) `[P3]` → ["Remember this", "Open as document", "Fork from here", "What the agent saw"]

![UJ-GOVERNANCE-019-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-2.png)
![UJ-GOVERNANCE-019-2-reply-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-2-reply-menu.png)

## Step 3 ✘ Agent → Evaluation: an analysis of the agent's real chats (old: ranked findings citing real turns)

- ℹ Evaluation → Runs → "Library Datasets Runs Runs Dataset Dataset Run limits Run limits How a case runs How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl11-correct-12182052 qa5-evl11-correct-12182100 qa5-evl12-correct-12182143 qa5-evl12-correct-12182148 qa5-ev
- ✔ the Evaluation tab opens (Library / Datasets / Runs) → "Library Datasets Runs Runs Dataset Dataset Run limits Run limits How a case runs How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl11-corre"
- ✘ an "Analyze with AI" over the agent's real chat turns, with findings citing them (old `old/j19-3-findings-1215.png`; NG Enhance with AI needs a finished evaluation run, J14) `[P3]` → "Library Datasets Runs Runs Dataset Dataset Run limits Run limits How a case runs How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl11-correct-12182052 qa5-evl11-correct-12182100 qa5-evl12-correct-12182143 qa5-evl12-correct-12182148 qa5-ev

![UJ-GOVERNANCE-019-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-3.png)
![UJ-GOVERNANCE-019-3-evaluation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-3-evaluation.png)

## Step 4 ✘ Agent → Workforce: the scorecard counts runs and feedback but proposes no instruction fix

- ℹ Workforce tab → "Active Propose a stage No scorecard yet: it is computed once a day. Proposals"
- ✔ the Workforce tab shows the scorecard area and "Propose a stage" (ladder: watch / demote / suspend / retire) → "Active Propose a stage No scorecard yet: it is computed once a day. Proposals"
- ✘ findings from the agent's real turns and an instruction fix to accept (old: "2. Instructions" CURRENT vs SUGGESTED, `old/j19-4-review-1215.png`) `[P3]` → "Active Propose a stage No scorecard yet: it is computed once a day. Proposals"

![UJ-GOVERNANCE-019-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-4.png)
![UJ-GOVERNANCE-019-4-workforce.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-4-workforce.png)

## Step 5 ✘ Settings → Analytics → Agents: usage numbers per agent, no findings on its turns

- ℹ Analytics → Agents → "Analytics Project: Private Today Last 7d Last 30d Last 90d From: 19/ 12/ 2026 00: 00 To: 19/ 12/ 2026 23: 59 Overview Costs Tokens Agents Tools Users Health Guide Most Active Agents Top 5 by events QA5-evl19-traffic-12190245 QA5-evl19-traffic-12190243 QA5-evl15-echo-12190032 QA5-evl15-echo-12190043
- ✔ Settings → Analytics opens (Overview · Costs · Tokens · Agents · Tools · Users · Health) → "Analytics Project: Private Today Last 7d Last 30d Last 90d From: 19/ 12/ 2026 00: 00 To: 19/ 12/ 2026 23: 59 Overview Costs Tokens Agents Tools Users Health Guide Most Active Agents Top 5 by events QA"
- ✘ an analysis of what went wrong in the agent's real turns, with a fix to ship as a new version (old: Version created "…" + "Evaluate the new version now", `old/j19-5-created-1215.png`) `[P3]` → "Analytics Project: Private Today Last 7d Last 30d Last 90d From: 19/ 12/ 2026 00: 00 To: 19/ 12/ 2026 23: 59 Overview Costs Tokens Agents Tools Users Health Guide Most Active Agents Top 5 by events QA"

![UJ-GOVERNANCE-019-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-5.png)
![UJ-GOVERNANCE-019-5-analytics.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-5-analytics.png)

