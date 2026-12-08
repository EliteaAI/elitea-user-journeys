---
id: "UJ-AGENT-001"
title: "Build an agent, prove it, evolve it safely"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J1"
spec: "specs/agent/journeys/UJ-AGENT-001-build-prove-version.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0145, 0065, 1872, 1874, 1888, 0098, 3259–3262 · auto `test_agent_save_as_version.py`, `test_agent_embedded_chat_send_message.py`, `test_agent_version_selector_order.py`"
written: "2026-12-08 aliaksandr-valadzko"
report: "reports/agent/2026-12-08-aliaksandr-valadzko.md"
---

# UJ-AGENT-001 — Build an agent, prove it, evolve it safely

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Build an agent, prove it, evolve it safely — "I create an assistant from instructions, see in chat that it follows them, then change it as a new version while the original version keeps working" |
| Old app path | Agents → `/agents/create` → Save → **Test Agent** panel → edit Instructions → **Save As Version** → `VERSION:` dropdown |
| Old TMS / auto cases | ELITEA-0145, 0065, 1872, 1874, 1888, 0098, 3259–3262 · auto `test_agent_save_as_version.py`, `test_agent_embedded_chat_send_message.py`, `test_agent_version_selector_order.py` |
| NG app equivalent | **New agent** (`/app/agents/create`) → `agent-save-button` → permanent `agent-test-chat` → **Save As Version** → `version-selector-trigger` |
| Spec | [`UJ-AGENT-001-build-prove-version.js`](../../specs/agent/journeys/UJ-AGENT-001-build-prove-version.js) · `./run.sh UJ-AGENT-001` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-001 evidence](../../evidence/agent/UJ-AGENT-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed: nothing (J1 creates in the UI) | — | — | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-0.png) |
| 1 | Agents → **New agent**: form opens, Save disabled | `/agents/create`: General (Name\*, Description\*, Tags), Instructions (Edit mode), Welcome message, Chat starters 0/4; **Save disabled** (`old/j1-1.yml`) | create form with Name and Description; Save disabled | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-1.png) |
| 2 | Fill Name `QA5-release-scribe-<run>`, Description, Instructions `…Start every reply with the line: Ref: SCRIBE-1. Then give a heading 'What changed'…` | Save enabled once Name + Description filled ([j1-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j1-1-form.png)) | Save becomes enabled | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-2.png) |
| 3 | **Save** | redirect to `/agents/all/<id>`; header *Agents / QA5-release-scribe-…*, `VERSION: base`, Save/Discard disabled, Save As Version enabled ([j1-2-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j1-2-saved.png)) | agent page opens, the name is in the header, version selector shows the first version | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-3.png) |
| 4 | Test chat: send *"We fixed login timeouts and added dark mode."* | **Test Agent** opens the right panel, model *Bedrock-GPT-6-Luna*; reply: `Ref: SCRIBE-1`, heading **What changed**, bullets *Fixed login timeouts.* / *Added dark mode.* ([j1-5-test-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j1-5-test-reply.png)) | reply contains `Ref: SCRIBE-1` | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-4.png) |
| 5 | Instructions → Edit; replace with `…Ref: SCRIBE-2. Then give a heading 'WHAT CHANGED' in capitals…` | saved instructions open in **Preview**; Edit toggle; Save and Discard become enabled (`old/j1-6.yml`) | Save / Discard become enabled | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-5.png) |
| 6 | **Save As Version** → name `v2-caps` → Save | dialog *Create version*, Name, Save disabled while empty; redirect to `/agents/all/<id>/<versionId>`, `VERSION: v2-caps` ([j1-8-version.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j1-8-version.png)) | version selector shows `v2-caps` | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-6.png) |
| 7 | Test chat on v2-caps: send the same message | reply `Ref: SCRIBE-2. WHAT CHANGED`, bullets ([j1-9-v2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j1-9-v2-reply.png)) | reply contains `Ref: SCRIBE-2` | [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-7.png) |
| 8 | Open version selector | listbox: *v2-caps Dec 08, 2026, 11:59 · by …* (selected), *base … Default version* ([j1-10-versions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j1-10-versions.png)) | both versions listed; `base`/first version carries the default marker | [j1-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-8.png) |
| 9 | Select the first version | `VERSION: base`, Instructions show `Ref: SCRIBE-1` text ([j1-11-base.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j1-11-base.png)) | instructions show `SCRIBE-1`, not `SCRIBE-2` | [j1-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-9.png) |

Docs vs observed: none for the journey's path. Side note: the old *Create version* dialog kept Save enabled for `v2 caps`
(space) with no inline error — not submitted, not part of J1 (new docs: no spaces/underscores, ≤48).
⚠ new docs: the test chat is a permanent right panel that starts on first click into the box (no **Test Agent** button).
(Corrected: the new first version is named `base` too.) New first-version name is "latest" per new docs ("creates the agent's first ("latest") version") — step 3/8 assert
"the first version", not the literal `base`.

Control run for J1: if step 4 or 7 has no marker, start a plain chat with the same agent as participant (Chat → New chat
→ add agent, same message). Marker there but not in the test panel → test-panel defect; no marker anywhere → runtime /
model, re-run once with another model. If step 7 still shows `SCRIBE-1`, reload the version URL and re-send: a marker
then → stale test-chat session after version switch (defect); still SCRIBE-1 → Save As Version saved the old text.
