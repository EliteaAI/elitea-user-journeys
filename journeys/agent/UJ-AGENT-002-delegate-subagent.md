---
id: "UJ-AGENT-002"
title: "Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J2"
spec: "specs/agent/journeys/UJ-AGENT-002-delegate-subagent.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0046, 0066, 0069, 0080–0089, 0035 · auto 4793, 1887, 1951"
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets-j2.md"
---

# UJ-AGENT-002 — Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline — "I attach a specialist agent and a pipeline to my agent, reference them, and the agent hands work to them and gives me their result" |
| Old app path | agent → Tools → **+ Agent / + Pipeline** → Instructions `/` → Save → Test Agent chat → Thoughts chips |
| Old TMS / auto cases | ELITEA-0046, 0066, 0069, 0080–0089, 0035 · auto 4793, 1887, 1951 |
| NG app equivalent | agent → Configuration → Tools → **Agent / Pipeline** quick-add → approval window → test chat |
| Spec | [`UJ-AGENT-002-delegate-subagent.js`](../../specs/agent/journeys/UJ-AGENT-002-delegate-subagent.js) · `./run.sh UJ-AGENT-002` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-002 evidence](../../evidence/agent/UJ-AGENT-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal (user words): *"I attach a specialist agent and a pipeline to my main agent, reference them in its instructions, and
when I ask, the main agent hands the work off to them and gives me their result."*
Old TMS / auto: ELITEA-0069, 0066, 0087, 0085, 0080, 0089, 0035, 0044/0046/0050.
Old UI path: agent → Configuration → TOOLS → quick-add **+ Agent / + Pipeline** → Instructions `/` autosuggest → Save →
Test Agent chat → Thoughts chips.
New app entry: `/app/agents/<id>` → `edit-application-tab-configuration` → `agent-toolkits-section` → the **same quick-add
row as the old app**: `ToolMenu` with **Toolkit / MCP / Agent / Pipeline** buttons, each opening a search dropdown
("Search agents...", "Search pipelines...") (`ToolMenu.tsx:312-357`).
The buttons are disabled until the agent is saved (tooltip "Save the agent first, then add agents") → `mention-list` in Instructions →
`agent-save-button` → `agent-test-chat` → sub-agent transcript pill `chat-subagent-open-transcript-pill`.
Decision (user, 2026-12-09): the new app **must** offer the same "+ Agent / + Pipeline" quick-add as the old one. If it's missing
or doesn't attach, that is a **defect**, not a parity difference.

| Step | Action (UI) | Old app (expected from docs/TMS — not walked) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures (API): sub-agent `QA5-planner-<run>` (+1 GitHub toolkit, ends with `Ref: DLG-PLAN-<run>`), pipeline `qa5-summarizer-<run>` (printer prints `Ref: DLG-PIPE-<run>`), parent `QA5-orch-<run>`, `QA5-swarm-<run>` (Swarm Mode on) | – | fixtures exist | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-0.png) |
| 1 | Open the parent → Tools: the quick-add row is visible | 4 buttons Toolkit / MCP / Agent / Pipeline (tms 0046) | the same 4 buttons, enabled on the saved agent | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-1.png) |
| 2 | Click Agent → search the planner → pick it → Approve and attach | card with the sub-agent, no dialog | approval window opens → **Approve and attach** → card, row "Delegation approved" | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-2.png) |
| 2b | Click Pipeline → search the summarizer → pick it | pipeline card | pipeline card shown | [j2-2b.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-2b.png) |
| 3 | In Instructions type / → both are listed | list of attached agent and pipeline with type labels (tms 0085, 0087) | "Mention toolkit, mcp, agent or pipeline" list shows both | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-3.png) |
| 4 | Pick the planner, add the delegation line, Save → reload keeps it | saved without errors (tms 0035) | after reload the line and both cards remain | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-4.png) |
| 5 | Test chat: ask for a plan → the planner answers through the parent | sub-agent chip in Thoughts; reply has the marker | reply contains `Ref: DLG-PLAN-<run>`; delegation visible | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-5.png) |
| 6 | Open the sub-agent transcript → only the delegated task, no chat history | input = task only, no `chat_history` (tms 0069) | the expanded thoughts name the planner call (no transcript pill in the new test chat, I1) | [j2-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-6.png) |
| 7 | Test chat: ask for a summary → the pipeline answers through the parent | pipeline chip; reply has the marker | reply contains `Ref: DLG-PIPE-<run>` | [j2-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-7.png) |
| 8 | Click Agent → search the Swarm Mode agent → it is listed but not selectable | listed, disabled, tooltip with the reason (docs menus/agents.mdx:420) | listed, disabled with a reason; nothing attached | [j2-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-8.png) |

Decisions (user, 2026-12-09): step 2 goes through the **approval window**. `QA5-planner` is seeded with one toolkit so the
window appears; click **Approve and attach** and expect row status "Delegation approved". Step 8 (Swarm Mode) is added.

Control run: ask `QA5-planner` the same question directly in its own test chat. If its reply has the marker but the
parent's reply doesn't, the defect is in delegation, not in the sub-agent or the model.
Expected new-app difference to check: attaching an agent can open a **delegation dialog** that the old app doesn't have ("Approve and
attach" / "Attach without approving" / "Request approval" for governed agents, `ToolMenu.tsx:374`).
It's an extra confirmation, not a defect, as long as the attach completes. Record it as a parity difference.
Status: J2 confirmed (user, 2026-12-09).

Docs vs observed: old app not walked; the new app differs from the old docs in step 2 (approval window, documented in
the new docs) and step 8 (Swarm Mode refused only after the click, D3).
Control run for J2: `specs/ctrl-pipeline-direct.js` runs the same summarizer pipeline on its own → it prints its marker
(PASS), but a printer node then pauses for a user reply. Re-test `specs/ctrl-d2-llm-pipeline.js`: an LLM-node pipeline is
called fine through the parent, so D2 is limited to pipelines that pause (generic error, no reason).
