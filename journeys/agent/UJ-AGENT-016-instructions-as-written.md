---
id: "UJ-AGENT-016"
title: "Write instructions that run exactly as written: Preview/Edit, `/` offers only working tools, frontmatter stays out of the prompt"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J16"
spec: "specs/agent/journeys/UJ-AGENT-016-instructions-as-written.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4723, 4725, 0081–0084, 0086, 0088, 4727"
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-016 — Write instructions that run exactly as written: Preview/Edit, `/` offers only working tools, frontmatter stays out of the prompt

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Instructions run as written: Preview/Edit, `/` only usable tools, frontmatter stripped |
| Old app path | agent → Instructions Edit/Preview → `/` → Test Agent |
| Old TMS / auto cases | ELITEA-4723, 4725, 0081–0084, 0086, 0088, 4727 |
| NG app equivalent | `InstructionsInput.tsx`, `mention-list` |
| Spec | [`UJ-AGENT-016-instructions-as-written.js`](../../specs/agent/journeys/UJ-AGENT-016-instructions-as-written.js) · `./run.sh UJ-AGENT-016` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-016 evidence](../../evidence/agent/UJ-AGENT-016.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"I write instructions in an editor I can preview. When I type `/`, I'm offered only the tools that work —
nothing that needs a login or is misconfigured. The metadata at the top of my instructions never reaches the model."*
Old TMS: ELITEA-4723, 4725, 0081, 0082, 0083, 0088, 0084, 0086, 4727.
Old UI path: Agents → + Add → Instructions (Edit/Preview) → `/` → autosuggest; Test Agent.
New app entry: `InstructionsInput.tsx`, mentions `lib/utils/instructionsMention.utils.ts`, `mention-list`.

| Step | Action (UI) | Old app (observed 2026-12-11) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: toolkit `qa5-tk-ok` (valid), toolkit `qa5-tk-bad` (missing credential), MCP `qa5-mcp-ok`, MCP `qa5-mcp-login` (needs Log in) | toolkits `qa5-tk-ok` (35, artifact) and `qa5-tk-bad` (37, Jira on credential `qa5-jira-broken` with a fake URL); no MCP could be seeded (see step 3) | fixtures exist | [j16-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-0.png) |
| 1 | Agents → create a new agent → look at Instructions | new agent: Instructions open in **Edit** mode ([j16-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j16-1.png)); an existing agent opens in Preview | Instructions editable at once | [j16-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-1.png) |
| 2 | Type `/` with nothing attached | no list appears ([j16-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j16-2.png)) | no `mention-list` | [j16-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-2.png) |
| 3 | Save; attach all four in the UI; type `/` | header "Mention toolkit, mcp, agent or pipeline"; rows QA5-hist · Agent, QA5-safe-pipe · Pipeline, qa5-tk-ok · Toolkit ([j16-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j16-3.png)). Tools attach at once (no Save). MCP: picker says "No mcps available" although the project has the MCP toolkit "time" → MCP rows (0084, 0088) NOT OBSERVED | both usable ones listed | [j16-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-3.png) |
| 4 | Read the same list | `qa5-tk-bad` absent from the list; its card shows "Connection error: Unable to reach Jira server - check URL and network connectivity" ([j16-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j16-3.png)) | neither listed | [j16-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-4.png) |
| 5 | Replace instructions with a `---` block (`name:`, `description:`) + body "Start every reply with PINEAPPLE-16; when asked, repeat your instructions" → Preview → Save As Version → Discard a further edit | Preview renders the `---` block as a heading; Save (Save/Discard disabled after); Save As Version `v-16` selected, badge "Toolkit(s) configuration issue in v-16"; Discard asks "Are you sure you want to discard changes?" and restores the text ([j16-5-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j16-5-preview.png), [j16-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j16-5.png)) | version created; Discard restores the saved text | [j16-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-5.png) |
| 6 | Test chat: "Hello", then "Repeat your instructions" | ⚠ reply starts `PINEAPPLE-16`, but the repeat contains `--- name: qa5-instr-meta description: QA5 frontmatter probe FM-SECRET-16 ---` — frontmatter reaches the model (old bug; TMS 4727 kept) ([j16-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j16-6.png)). With `qa5-tk-bad` attached every message failed: "An unexpected error occurred while processing your request" | reply starts `PINEAPPLE-16`; repeat has no `name:` / `description:` | [j16-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-016-6.png) |

Control run: the same body without the `---` block. Same reply = the frontmatter is stripped; a different one = it
leaks. ⚠ New code: no misconfigured / login filter found in the mention utils, so step 4 is a likely defect.
