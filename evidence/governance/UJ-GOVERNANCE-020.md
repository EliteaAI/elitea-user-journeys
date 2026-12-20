# UJ-GOVERNANCE-020 — Control who the agent acts for and with which credentials: latest run

**KNOWN** · run `12190313` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-020](../../journeys/governance/UJ-GOVERNANCE-020-credential-governance.md) · spec: [UJ-GOVERNANCE-020-credential-governance.js](../../specs/governance/journeys/UJ-GOVERNANCE-020-credential-governance.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-020.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-020-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P6** reproduced

## Step 0 ✔ Seed fixtures (API): slow-tool toolkit, slow agent, lead agent with the slow agent as sub-agent (pending delegation), throwaway PAT


![UJ-GOVERNANCE-020-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-0.png)

## Step 1 ✘ Admin console: governance areas — and a credential governance mode Off / Audit only / Enforce

- ℹ admin areas → ["Home", "Users", "Access", "Identity providers", "SCIM", "Projects", "App Requests", "Providers and models", "Models and pricing", "Tool prices", "Usage", "Logs", "LLM Governance", "Budgets and alerts", "Agent registry", "Connector requests", "Delegations awaiting review", "Toolkits", "Credential i
- ℹ LLM Governance page → "LLM Governance Credentials / Personal data New entry Budgets, rate limits, model and MCP allowlists, credential rate policy and CEL routing rules. The LLM gateway enforces these on every request. A saved definition takes effect within the gateway’s refresh interval (30 seconds by default), not imme
- ✔ the admin console lists Agent registry, Delegations awaiting review, Credential inventory and Kill switch → ["Home", "Users", "Access", "Identity providers", "SCIM", "Projects", "App Requests", "Providers and models", "Models and pricing", "Tool prices", "Usage", "Logs", "LLM Governance", "Budgets and alerts", "Agent registry", "Connector requests", "Delegations awaiting review", "Toolkits", "Credential i
- ✘ a credential governance mode can be switched: Off / Audit only / Enforce, with a policy revision and a change note (old: `old/j20-1-overview.png`) `[P6]` → "LLM Governance Credentials / Personal data New entry Budgets, rate limits, model and MCP allowlists, credential rate policy and CEL routing rules. The LLM gateway enforces these on every request. A sa"

![UJ-GOVERNANCE-020-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-1.png)
![UJ-GOVERNANCE-020-1-admin-governance.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-1-admin-governance.png)

## Step 2 ✘ Agent registry: each agent version has its own agent identity (state, approval)

- ℹ registry columns → "Project Agent Risk tier Certification Recertify by Business / technical owner Data classes"
- ✔ the registry lists this project's new agents (risk tier, certification) → "Project Agent Risk tier Certification Recertify by Business / technical owner Data classes 15 joker #1 low uncertified — 31 / 31 — 15 #2 low uncertified — 31 / 31 — 15 #3 low uncertified — 31 / 31 — 1"
- ✘ each agent version shows its agent identity (Draft / Pending approval / Active) and a Create identity action (old: `old/j20-3-identity-draft.png`) `[P6]` → "Project Agent Risk tier Certification Recertify by Business / technical owner Data classes"

![UJ-GOVERNANCE-020-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-2.png)
![UJ-GOVERNANCE-020-2-registry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-2-registry.png)

## Step 3 ✔ Delegations awaiting review: the lead agent's pending grant is listed and opens on the agent

- ℹ project row → "project_user_31#15 2 0 0 #51 1 to approve, 0 to re-approve QA5-evl20-lead-12190313 1 to approve, 0 to re-approve"
- ℹ delegation mode notice → "No mode was ever saved, so delegation enforces: a delegation without an approved grant is refused, and the chat shows the refusal with Review delegation. To keep these calls running while owners review, save the mode as report for a window of about 14 days on the Delegation settings, then return to
- ✔ project 15 row lists QA5-evl20-lead-12190313 with "1 to approve" → "project_user_31#15 2 0 0 #51 1 to approve, 0 to re-approve QA5-evl20-lead-12190313 1 to approve, 0 to re-approve"
- ℹ grant status → "pending · Delegation not approved Review delegation"
- ✔ the lead agent shows the delegation as pending with Review delegation → "pending · Delegation not approved Review delegation"

![UJ-GOVERNANCE-020-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-3.png)
![UJ-GOVERNANCE-020-3-agent-grant.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-3-agent-grant.png)
![UJ-GOVERNANCE-020-3-delegation-review.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-3-delegation-review.png)

## Step 4 ✘ Four-eyes: the proposer opens the grant — a different approver must decide it

- ℹ review dialog → "What QA5-evl20-slow-12190313 will be able to use When this agent is used as a tool, it can use the following even if the agent using it does not hold them. You approve only what you can access yourself. qa5-evl20-delay-12190313 Tools: waitSeconds Cancel Approve"
- ℹ dialog buttons → ["", "Cancel", "Approve"]
- ✔ the review lists what the sub-agent can use (Tools: waitSeconds) → "What QA5-evl20-slow-12190313 will be able to use When this agent is used as a tool, it can use the following even if the agent using it does not hold them. You approve only what you can access yoursel"
- ✘ the proposer cannot approve their own grant: "A different approver decides this" and no Approve button (old: "Approve & activate" disabled — "another operator must approve it", `old/j20-4-four-eyes.png`) `[P6]` → {"text": "What QA5-evl20-slow-12190313 will be able to use When this agent is used as a tool, it can use the following even if the agent using it does not hold them. You ", "btns": ["", "Cancel", "Approve"]}

![UJ-GOVERNANCE-020-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-4.png)
![UJ-GOVERNANCE-020-4-review-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-4-review-dialog.png)

## Step 5 ✘ Grant decided: the delegation is approved; no agent × credential × person grant can be created in the UI

- ℹ grant status after → "approved · Delegation approved Review delegation"
- ✔ the delegation reads approved on the lead agent → "approved · Delegation approved Review delegation"
- ✘ a credential grant (agent identity × toolkit × credential × user, valid until) can be created and sent for approval (old: Create grant, `old/j20-5-create-grant.png`) `[P6]` → "Credential inventory Every credential an agent can use, with its owner, last use and the agents that use it. Stale: unused for 90 days (policy: flag). Kind Kind Project id Project id Stale Any Stale K"

![UJ-GOVERNANCE-020-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-5.png)
![UJ-GOVERNANCE-020-5-approved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-5-approved.png)
![UJ-GOVERNANCE-020-5-inventory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-5-inventory.png)

## Step 6 ✔ Credential inventory: revoke the throwaway PAT (reason + typed name) — the row is revoked

- ℹ PAT row → "Personal access token qa5-evl20-pat-12190313 31 — all projects of the owner 12/19/2026 12/19/2026 — — Revoke"
- ✔ the inventory lists qa5-evl20-pat-12190313 as a Personal access token with Revoke → "Personal access token qa5-evl20-pat-12190313 31 — all projects of the owner 12/19/2026 12/19/2026 — — Revoke"
- ℹ revoke dialog → "Revoke credential Dangerous action Revoke qa5-evl20-pat-12190313? Agents and tools that use it stop working with it. The revocation is audited. Projects reached: unknown Reason Choose a reason Incident Request Maintenance Correction Offboarding Other Reason Why (recorded in the audit log) Why (reco
- ℹ PAT row after → "(row gone)"
- ✔ the revoked PAT no longer offers Revoke (revoked / gone from the active list) → "(row gone)"

![UJ-GOVERNANCE-020-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-6.png)
![UJ-GOVERNANCE-020-6-revoke-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-6-revoke-dialog.png)
![UJ-GOVERNANCE-020-6-revoked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-6-revoked.png)

## Step 7 ✔ Kill switch on my own agent: start a slow chat, Stop agent — the run in flight is cancelled

- ℹ chat running before stop → true
- ℹ agent chip → "Agent stopped"
- ✔ the agent page shows "Agent stopped" with Resume agent → "Agent stopped"
- ℹ kill switch row → "Agent Project 15, agent 91 QA5 J20 kill switch test 12/19/2026, 3:15:04 AM 1 Any administrator Resume"
- ✔ Kill switch lists Agent · Project 15, agent 91 · the reason · Runs cancelled 1 → "Agent Project 15, agent 91 QA5 J20 kill switch test 12/19/2026, 3:15:04 AM 1 Any administrator Resume"

![UJ-GOVERNANCE-020-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-7.png)
![UJ-GOVERNANCE-020-7-kill-switch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-7-kill-switch.png)
![UJ-GOVERNANCE-020-7-stop-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-7-stop-dialog.png)
![UJ-GOVERNANCE-020-7-stopped.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-7-stopped.png)

## Step 8 ✔ The stopped agent: its chat run ended and a new message is refused

- ℹ interrupted reply → "QA5-evl20-slow-12190313 Goal: Run the check now. Worked for <1s An administrator stopped this run. The task may be incomplete. EXECUTION_SUSPENDED Details for support less than a minute ago"
- ✔ the in-flight reply did not finish (no marker, no "done") → "QA5-evl20-slow-12190313 Goal: Run the check now. Worked for <1s An administrator stopped this run. The task may be incomplete. EXECUTION_SUSPENDED Details for support less than a minute ago"
- ℹ refusal → "Elitea This agent is suspended. Refusals are reported to your administrators. Details for support less than a minute ago"
- ✔ the new turn is refused, naming the stop/suspension → "Elitea This agent is suspended. Refusals are reported to your administrators. Details for support less than a minute ago"

![UJ-GOVERNANCE-020-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-8.png)
![UJ-GOVERNANCE-020-8-refused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-8-refused.png)

## Step 9 ✔ Turn the kill switch back off: Resume agent — the agent runs again

- ✔ Stop agent is offered again (no "Agent stopped" chip) → 0

![UJ-GOVERNANCE-020-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-9.png)
![UJ-GOVERNANCE-020-9-resumed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-020-9-resumed.png)

