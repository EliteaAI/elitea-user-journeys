# UJ-GOVERNANCE-018 — Watch my important agents on real traffic in one place: latest run

**KNOWN** · run `12190228` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **FAIL (no equivalent)** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-018](../../journeys/governance/UJ-GOVERNANCE-018-project-monitoring.md) · spec: [UJ-GOVERNANCE-018-project-monitoring.js](../../specs/governance/journeys/UJ-GOVERNANCE-018-project-monitoring.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-018.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-018-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P2** reproduced

## Step 0 ✔ Seed fixtures (API): an agent the admin wants to watch


![UJ-GOVERNANCE-018-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-0.png)

## Step 1 ✘ Settings: the project settings list a Monitoring page

- ℹ project settings tabs → "General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage"
- ✔ the PROJECT section is shown (General, AI Providers, …) → "General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage"
- ✘ a "Monitoring" tab in PROJECT settings (old: Settings → Monitoring, for project admins) `[P2]` → "General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage"

![UJ-GOVERNANCE-018-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-1.png)
![UJ-GOVERNANCE-018-1-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-1-settings.png)

## Step 2 ✘ Settings → Monitoring (deep link): the monitoring page with Manage agents and the status tiles

- ℹ landed on → "https://demo.elitea.ai/app/settings/project-general"
- ✘ the monitoring page opens: Manage agents (cap 25), tiles Monitored / Passed / Warning / Failed / Not Evaluated (old: `old/j18-1-empty.png`) `[P2]` → {"url": "https://demo.elitea.ai/app/settings/project-general", "text": "Settings General Settings PROJECT General AI Providers Project Context Secrets Webhooks Agent workforce Security HTTP actions DB actions Analytics Usage PERSONA"}

![UJ-GOVERNANCE-018-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-2.png)
![UJ-GOVERNANCE-018-2-monitoring-link.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-2-monitoring-link.png)

## Step 3 ✘ Settings → Agent workforce: the closest page — is it a watch list with evaluation status?

- ℹ Agent workforce → "Let the project hire proposed agents and dismiss poorly performing ones by rule. Both are off until an agent manager turns them on, and every automatic action is audited and can be undone or objected to. Hire proposed agents automatically Only a low-tier, read-only proposal whose spec ran successfu
- ✔ Agent workforce opens (hire / dismiss policy) → "Let the project hire proposed agents and dismiss poorly performing ones by rule. Both are off until an agent manager turns them on, and every automatic action is audited and can be undone or objected "
- ✘ a list of picked agents with evaluation status, score and change (old Monitoring table: `old/j18-5-reason.png`) `[P2]` → "Let the project hire proposed agents and dismiss poorly performing ones by rule. Both are off until an agent manager turns them on, and every automatic action is audited and can be undone or objected "

![UJ-GOVERNANCE-018-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-3.png)
![UJ-GOVERNANCE-018-3-workforce.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-3-workforce.png)

## Step 4 ✘ Agent → Workforce tab: the per-agent scorecard — runs and failures, not an evaluation score

- ℹ Workforce tab → "Active Propose a stage No scorecard yet: it is computed once a day. Proposals"
- ✔ the Workforce tab shows the scorecard area (Runs (30 days) / Failure rate, or "No scorecard yet") → "Active Propose a stage No scorecard yet: it is computed once a day. Proposals"
- ✘ the agent shows its monitoring status, evaluation score and trend (old: Passed 80.3 −1.9, sparkline) `[P2]` → "Active Propose a stage No scorecard yet: it is computed once a day. Proposals"

![UJ-GOVERNANCE-018-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-4.png)
![UJ-GOVERNANCE-018-4-agent-workforce.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-4-agent-workforce.png)

## Step 5 ✘ Admin: no agent-monitoring page among the admin areas (Agent registry = risk tier / certification)

- ℹ admin areas → ["Home", "Users", "Access", "Identity providers", "SCIM", "Projects", "App Requests", "Providers and models", "Models and pricing", "Tool prices", "Usage", "Logs", "LLM Governance", "Budgets and alerts", "Agent registry", "Connector requests", "Delegations awaiting review", "Toolkits", "Credential i
- ℹ Agent registry columns → "Project Agent Risk tier Certification Recertify by Business / technical owner Data classes"
- ✔ Agent registry lists agents (Risk tier, Certification columns) → "Project Agent Risk tier Certification Recertify by Business / technical owner Data classes"
- ✘ an admin view of monitored agents with evaluation status (old: Settings → Monitoring; Super Admin source "Monitoring") `[P2]` → ["Home", "Users", "Access", "Identity providers", "SCIM", "Projects", "App Requests", "Providers and models", "Models and pricing", "Tool prices", "Usage", "Logs", "LLM Governance", "Budgets and alerts", "Agent registry", "Connector requests", "Delegations awaiting review", "Toolkits", "Credential i

![UJ-GOVERNANCE-018-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-5.png)
![UJ-GOVERNANCE-018-5-admin-registry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-5-admin-registry.png)

