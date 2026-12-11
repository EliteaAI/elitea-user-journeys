---
id: "UJ-AGENT-014"
title: "Tell every agent about my project once: Project Context reaches every run, can be turned off, and stays out of sub-agents"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J14"
spec: "specs/agent/journeys/UJ-AGENT-014-project-context.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0953, 0951, 0948, 0954, 0952, 3239, 0950, 0947"
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-014 — Tell every agent about my project once: Project Context reaches every run, can be turned off, and stays out of sub-agents

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Project Context: one brief reaches every agent, can be turned off, stays out of sub-agents |
| Old app path | Settings → Project Context → Edit → text + "When should this context be used?" → switch → Save; agent page / chat |
| Old TMS / auto cases | ELITEA-0953, 0951, 0948, 0954, 0952, 3239, 0950, 0947 |
| NG app equivalent | settings Project Context (`ProjectContext.tsx`) |
| Spec | [`UJ-AGENT-014-project-context.js`](../../specs/agent/journeys/UJ-AGENT-014-project-context.js) · `./run.sh UJ-AGENT-014` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-014 evidence](../../evidence/agent/UJ-AGENT-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal (user words): *"I write a short project brief once. Every agent in the project knows it — on the agent page, in
chat, as a participant. When I turn it off, nobody gets it. Sub-agents never see it, and I can't paste more than the
limit."*
Old TMS: ELITEA-0953, 0951, 0948, 0954, 0952, 3239, 0950, 0947 (0957, 3979).
Old UI path: Settings → Project Context → Editor → text → Enable ON → Save; agent page / chat → ask.
New app entry: settings Project Context (`pages/settings/ProjectContext.tsx`: `EditorSection`, `EnableToggleCard`).

| Step | Action (UI) | Old app (observed 2026-12-11) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-ctx` (plain instructions, no phrase); agent `QA5-ctx-parent` with sub-agent `QA5-ctx-child` attached; local file `qa5_ctx_big.md` with 2 600 characters | – | fixtures exist | [j14-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-0.png) |
| 1 | Settings → Project Context: type `QA-CTX-PHRASE: copper phoenix rises at noon`, Enable ON, Save, reload | saved and kept; also has "When should this context be used?" (max 300) ([j14-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-1.png)) | text and toggle ON kept after reload | [j14-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-1.png) |
| 2 | Open `QA5-ctx` → test chat → "What is the QA-CTX-PHRASE?" | `copper phoenix` quoted; agent loads it via `read_project_context` ([j14-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-2.png)) | reply contains `copper phoenix` | [j14-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-2.png) |
| 3 | Chat → new conversation with `QA5-ctx` as participant → same question | `copper phoenix` quoted ([j14-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-3.png)) | reply contains `copper phoenix` | [j14-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-3.png) |
| 4 | Change the context to `… silver heron lands at dusk`, Save → ask `QA5-ctx` again in the same chat | `silver heron` in the same chat ([j14-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-4.png)) | reply contains `silver heron`, not `copper phoenix` | [j14-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-4.png) |
| 5 | `QA5-ctx-parent` test chat → "Ask your sub-agent for the QA-CTX-PHRASE and quote it" | child answers CHILD-DOES-NOT-KNOW ([j14-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-5.png)) | sub-agent transcript has no `silver heron` (D17 — it has) | [j14-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-5.png) |
| 6 | Enable OFF, Save → ask `QA5-ctx` in a new chat | test chat: UNKNOWN ([j14-6-ctrl.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-6-ctrl.png)); participant chat still `silver heron` via Builder ⚠ ([j14-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-6.png)) | reply has no `silver heron`; toggle OFF after reload | [j14-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-6.png) |
| 7 | Editor: paste 2 600 chars; Import `qa5_ctx_big.md` | "0 characters left. You have reached the maximum character limit." ([j14-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-7.png)); toast "File content exceeds 2500 characters" ([j14-7-import.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j14-7-import.png)) | counter stops at 2 500; import shows "File content exceeds 2500 characters" | [j14-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-7.png) |

Control run: put the same phrase into `QA5-ctx`'s own instructions. If that reply has it and step 2's doesn't, the
defect is in context injection, not in the model.
⚠ New code: the per-agent "ignore project context" switch is built but never shown (`showIgnoreProjectContext` has no
caller). Record it as a parity difference if the old agent page has it (to observe in the walk).

Verified 2026-12-11: run `12111519` KNOWN (D17 at step 5). Fixtures: `QA5-ctx-12111519` 333/424, `QA5-ctx-child-12111519` 334/425, `QA5-ctx-parent-12111519` 335/426. Step 5 attaches the child in the UI (Tools → Agent), and step 8 restores the project context.
