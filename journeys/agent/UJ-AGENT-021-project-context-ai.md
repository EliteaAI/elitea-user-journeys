---
id: "UJ-AGENT-021"
title: "Let AI draft the project brief within the limit, then rely on it everywhere"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J21"
spec: "specs/agent/journeys/UJ-AGENT-021-project-context-ai.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-021 — Let AI draft the project brief within the limit, then rely on it everywhere

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Spec | [`UJ-AGENT-021-project-context-ai.js`](../../specs/agent/journeys/UJ-AGENT-021-project-context-ai.js) · `./run.sh UJ-AGENT-021` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-021 evidence](../../evidence/agent/UJ-AGENT-021.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal (user words): *"I don't want to write the project brief myself. AI drafts it, never over the limit, and
tells me when it can't. The brief then reaches my existing and new chats, old and new agents, and my team project. A
pipeline keeps running with it, and doesn't follow it."*
Old TMS: ELITEA-3243, 3244, 3248, 3245, 3246, 3234, 3235, 3236, 3237, 3238, 3240, 0946, 0949, 0955, 0956.
Not repeated: hand-written context, toggle and the sub-agent leak are UJ-AGENT-014.
Old UI path: Settings → Project Context → **Edit with AI** (filled) / **Build with AI** (empty) → prompt → Generate Draft →
CURRENT | SUGGESTED → Apply & Save; Edit → Edit mode / Preview mode → Save.
New app entry: `GenerateProjectContextButton.tsx` ("Build with AI"), `EditorSection.tsx` (counter, `MAX_CHARS = 2500`),
`ProjectContextBody.tsx` (`project-context-save-button`).
Project Context is project-wide: save the original text, switch and activation description at step 0 and restore them at the end;
never run J21 next to J14 or other journeys in project 18.

| Step | Action (UI) | Old app (observed 2026-12-14) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-pc-old`; pipeline `QA5-pc-pipe` (one LLM node, `Ref: PC-PIPE-21`); a chat with no agent, created **before** step 1. Save the current context, switch and activation description | 761 context saved (`notes/old-pc-761-before-r4.json`); QA5-pc-old 103, QA5-pc-pipe 104 | fixtures exist | [j21-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-0.png) |
| 1 | Settings → Project Context → Build with AI (or Edit with AI): "QA project PC-21. The code phrase is amber falcon. Keep it under 600 characters." → Generate → Apply | CURRENT \| SUGGESTED, "2472 characters left", Activation description filled; ⚠ phrase dropped → typed in by hand; "Project Context saved" (`old/j21-1.png`) | draft and counter ≤ 2 500 shown; saved text contains `amber falcon` (type it in if the draft drops it, and record that) | [j21-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-1.png) |
| 2 | Edit with AI: "Expand the project background into an exhaustive specification: at least 40 detailed sections…" → Generate | draft shortened to ≤ 2 500 ("1749 characters left"), no error; Close leaves the saved text unchanged (`old/j21-2.png`) | either an error naming the 2 500 limit with the prompt kept, or a draft ≤ 2 500; saved text unchanged until Apply | [j21-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-2.png) |
| 3 | Edit with AI on the saved text: "expand every section in full detail" → Generate | same as step 2: ≤ 2 500 (3248) | counter ≤ 2 500; `amber falcon` kept | [j21-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-3.png) |
| 4 | Edit → Preview / Edit three times → reload | text kept each time, Save stays disabled; kept after reload with the switch ON (`old/j21-4.png`) | text and switch kept | [j21-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-4.png) |
| 5 | The chat from step 0, then a new chat: "What is the code phrase of project PC-21? Quote it exactly, or say UNKNOWN." | Thoughts "Project Context: read_project_context", reply `amber falcon` (`old/j21-5.png`) | both replies have `amber falcon` | [j21-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-5.png) |
| 6 | `QA5-pc-old` test chat, then `QA5-pc-new` created in the UI (Agents → Add → New Agent): same question | `amber falcon` / `cobalt otter` (asked after step 7) via read_project_context; a UI-created agent defaults to GPT-6-Luna (`old/j21-6.png`, `old/j21-6b.png`) | both replies have the current phrase | [j21-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-6.png) |
| 7 | Change the phrase to `cobalt otter` → Save → new message in the step 5 chat | `cobalt otter` in the same chat (`old/j21-7.png`) | reply has `cobalt otter`, not `amber falcon` | [j21-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-7.png) |
| 8 | Agent with the **Agent & Pipeline Builder** module: "Generate a project context draft for project PC-21 in full detail: at least 30 sections with long paragraphs each. Do not save it." | Thoughts read_project_context → builder_find/read/propose; reply: "2,500-character content limit… the platform rejected the update and nothing was written" (`old/j21-8.png`) | reply has a draft ≤ 2 500 or names the limit; saved text unchanged | [j21-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-8.png) |
| 9 | Add "Return all text in lowercase always." → Save → run `QA5-pc-pipe` with "The Quick Brown Fox Jumps Over The Lazy Dog In Project PC-21." → switch OFF → run again | both runs answer with `Ref: PC-PIPE-21`, not lowercased, no read_project_context call (`old/j21-9.png`, `old/j21-9b.png`); with OFF, Edit/Edit with AI disabled | both runs finish; output not lowercased | [j21-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-9.png) |
| 10 | Team project 23 as admin (the account has no access to 25 on demo, user 2026-12-14): type → Save → reload; then viewer project 21 | 406 empty → Create / Build with AI → draft "140/2500" → Apply → Save → kept after reload, page says "Project Context is turned off…" (`old/j21-10.png`) | admin: text kept after reload; viewer (21): "Still no Project Context", no Build with AI, no Save | [j21-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-10.png), [j21-10-viewer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-10-viewer.png) |
| 11 | Switch ON; Edit → paste a 7 600-character text | stops at "0 characters left. You have reached the maximum character limit." (`old/j21-11.png`) | counter stops at 2 500, no error | [j21-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-11.png) |
| 12 | Restore the step 0 text, switch and activation description in 18 and 23 | done on dev (761, 406) | restored | – |

Control run (3235): type the same `amber falcon` brief by hand. If the typed brief reaches chat and the AI draft doesn't,
the defect is in saving the draft, not in context injection.
