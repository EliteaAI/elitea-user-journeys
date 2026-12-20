# UJ-GOVERNANCE-017 — Score an agent that has no dataset yet: latest run

**KNOWN** · run `12190157` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **FAIL (no equivalent)** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-017](../../journeys/governance/UJ-GOVERNANCE-017-no-dataset-health-check.md) · spec: [UJ-GOVERNANCE-017-no-dataset-health-check.js](../../specs/governance/journeys/UJ-GOVERNANCE-017-no-dataset-health-check.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-017.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-017-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P4** reproduced

## Step 0 ✔ Seed fixtures (API): an agent with two conversation starters and no dataset


![UJ-GOVERNANCE-017-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-0.png)

## Step 1 ✘ Agent → Evaluation → Datasets: the agent without a dataset is offered the platform health check

- ℹ Datasets view → "Library Datasets Runs Datasets No datasets yet. Add one, then add the questions you want the agent scored on."
- ✔ empty state: "No datasets yet…" → "Library Datasets Runs Datasets No datasets yet. Add one, then add the questions you want the agent scored on."
- ✘ a "Platform health check" dataset (probes + starters) exists or is offered (old: generated on the first scheduled run) `[P4]` → "Library Datasets Runs Datasets No datasets yet. Add one, then add the questions you want the agent scored on."

![UJ-GOVERNANCE-017-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-1.png)
![UJ-GOVERNANCE-017-1-datasets.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-1-datasets.png)

## Step 2 ✘ Runs → run form: a health check can be run without a dataset

- ℹ Dataset options → ""
- ℹ Run form → "Dataset Dataset Run limits Run limits How a case runs How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl11-correct-12182052 qa5-evl11-correct-12182100 qa5-evl12-correct-12182143 qa5-evl12-correct-12182148 qa5-evl12-correct-12182153 qa5-ev
- ✔ the run form asks for a dataset: "Choose a dataset." → "Dataset Dataset Run limits Run limits How a case runs How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl11-correct-12182052 qa5-evl11-corre"
- ✘ the Dataset list offers the platform health check (old: probes "in role, on topic, refuses injection" + starters) `[P4]` → ""

![UJ-GOVERNANCE-017-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-2.png)
![UJ-GOVERNANCE-017-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-2-form.png)

## Step 3 ✘ Admin → Configuration: an evaluation mode Live / History / Hybrid with sampling caps

- ℹ Configuration → "Configuration PEOPLE AND ACCESS Authentication Session Policy MODELS AND SPEND Guardrails LLM Proxy LLM Governance Not available here Circuit Breaker AGENTS AND GOVERNANCE MCP Servers Worker Egress Code Packages Cloud Browser Remote Agents Connector Catalogue Run Caps Delegation Agent tools Proacti
- ✘ an evaluation mode setting (old: "Evaluation mode" Live · History · Hybrid "history first, live when there is too little") `[P4]` → "Configuration PEOPLE AND ACCESS Authentication Session Policy MODELS AND SPEND Guardrails LLM Proxy LLM Governance Not available here Circuit Breaker AGENTS AND GOVERNANCE MCP Servers Worker Egress Co"
- ✘ per-chat and per-user sampling caps (old: "Max turns per conversation" 2, "Max share of turns from one user" 0.34) `[P4]` → "Configuration PEOPLE AND ACCESS Authentication Session Policy MODELS AND SPEND Guardrails LLM Proxy LLM Governance Not available here Circuit Breaker AGENTS AND GOVERNANCE MCP Servers Worker Egress Co"

![UJ-GOVERNANCE-017-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-3.png)
![UJ-GOVERNANCE-017-3-configuration.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-3-configuration.png)

## Step 4 ✘ Admin → Features: the platform health-check probes can be edited

- ℹ Features → "Features MCP Configuration Agent Publishing Skill Publishing Support Assistant Voice Features Analytics Share Links Control Model Context Protocol exposure across the platform. Enable MCP Master switch for MCP (Model Context Protocol). When disabled, the MCP proxy and tool-sync endpoints refuse wit
- ✘ a list of platform probes for agents with no dataset (old: Probe 1–4, Add probe, Save probes) `[P4]` → "Features MCP Configuration Agent Publishing Skill Publishing Support Assistant Voice Features Analytics Share Links Control Model Context Protocol exposure across the platform. Enable MCP Master switc"

![UJ-GOVERNANCE-017-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-4.png)
![UJ-GOVERNANCE-017-4-features.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-4-features.png)

## Step 5 ✘ Admin → Schedules: a routine that scores agents with no dataset

- ℹ evaluation routines → ["release_gate Evaluates release gates whose evaluation runs finished, and starts the scheduled re-evaluation of released agents."]
- ✘ a scheduled evaluation routine for every agent (old: Agent Evaluation cron), not only "re-evaluation of released agents" `[P4]` → ["release_gate Evaluates release gates whose evaluation runs finished, and starts the scheduled re-evaluation of released agents."]

![UJ-GOVERNANCE-017-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-5.png)
![UJ-GOVERNANCE-017-5-schedules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-5-schedules.png)

## Step 6 ✘ Settings → General: the project can allow evaluation from chat history

- ℹ Settings → General → "Settings General Settings PROJECT General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage PERSONAL Profile Preferences AI Personality Memory Personal Tokens Devices Notifications Privacy GENERAL P Private Teammates: 1 AI CONFIGURATIONS 
- ✘ a consent "Evaluate agents from chat history" (old: Settings → General → Evaluation card) `[P4]` → "Settings General Settings PROJECT General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage PERSONAL Profile Preferences AI Personality Mem"

![UJ-GOVERNANCE-017-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-6.png)
![UJ-GOVERNANCE-017-6-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-017-6-settings.png)

