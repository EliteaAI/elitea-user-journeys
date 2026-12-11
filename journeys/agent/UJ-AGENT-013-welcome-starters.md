---
id: "UJ-AGENT-013"
title: "Welcome first-time users: a welcome message and chat starters lead them into a working conversation"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J13"
spec: "specs/agent/journeys/UJ-AGENT-013-welcome-starters.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0060, 4844, 4848, 4849, 4851, 0219, 0092"
written: "2026-12-11 AksanaBakovets"
report: "reports/agent/2026-12-11-AksanaBakovets-j13.md"
---

# UJ-AGENT-013 — Welcome first-time users: a welcome message and chat starters lead them into a working conversation

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | Welcome first-time users: a welcome message and chat starters lead them into a working conversation |
| Old app path | not observed |
| Old TMS / auto cases | ELITEA-0060, 4844, 4848, 4849, 4851, 0219, 0092 |
| NG app equivalent | agent editor Welcome message + Chat starters; new chat with the agent |
| Spec | [`UJ-AGENT-013-welcome-starters.js`](../../specs/agent/journeys/UJ-AGENT-013-welcome-starters.js) · `./run.sh UJ-AGENT-013` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-013 evidence](../../evidence/agent/UJ-AGENT-013.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"I write a welcome message and a few starters for my agent. A colleague opening a new chat sees the welcome,
sees the starters (and 'Show more' if there are many), clicks one, and gets a proper answer."*
Old TMS: ELITEA-0060, 4844, 4848, 4849, 4851, 0219, 0092 (0090 is API-only → turned into the 0092 UI check).
Old UI path: agent → Welcome message + Chat Starters (counter "4/5 starters added.", + Starter disabled at limit) →
Save → Chat → New chat → select agent → starter rows / "Show N more" → click → reply.
New app entry: `WelcomeMessageInput.tsx`, `ConversationStartersEditor.tsx` (`agent-conversation-starter-input`,
`-counter`, `-delete`).
⚠ old limit is admin-configurable 1–10 (default 5, 4840–4843); new code has a fixed `MAX_CONVERSATION_STARTERS = 4`
(`shared/lib/limits.ts:24`) — parity difference unless the new docs say otherwise.

| Step | Action (UI) | Old app (to observe) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-greeter` (instructions end with `Ref: GREET-1`), no starters | – | fixture exists | [j13-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-0.png) |
| 1 | Write welcome message `Hi from qa5 greeter` and add starters until the limit | counter + disabled "+ Starter" at the limit, tooltip (4844) | counter reaches the limit; add is disabled | [j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-1.png) |
| 2 | Save → reload | saves with valid welcome + starters (0060) | welcome and all starters kept | [j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-2.png) |
| 3 | Chat → New chat → select `QA5-greeter` | welcome shown; starter rows; "Show N more" when > 4 (4848, 4851) | welcome text and the starters visible | [j13-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-3.png) |
| 4 | Click a starter | conversation starts, no LLM override error (0219) | the starter is sent; reply contains `Ref: GREET-1` | [j13-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-4.png) |
| 5 | Add the agent as a participant in an existing chat | 3 starter tiles + "+N more" (4849) | starters offered in the participant chat | [j13-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-5.png) |
| 6 | Open agent `QA5-greeter-legacy` (seeded over API with a non-string starter) | the UI does not crash (0092) | editor opens; the bad starter is shown or dropped, no error page | [j13-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-013-6.png) |

Control run: type the starter's text by hand in a new chat with the agent. If that reply has the marker and step 4's
doesn't, the defect is in the starter click path.

New app (run 12111132, 2026-12-11, demo.elitea.ai project 18): steps 0–2 and 6 pass; steps 3–5 show no welcome message and no starter tiles (D16, elitea-ng/elitea-platform#3551). Fixtures per run: `QA5-greeter-<run>`, `QA5-greeter-legacy-<run>` (ids in `evidence/j13.json`). Step 6 uses string starters because the new API refuses non-string ones (400).
