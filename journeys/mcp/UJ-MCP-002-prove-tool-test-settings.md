---
id: "UJ-MCP-002"
title: "Prove a tool in Test settings"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J2"
spec: "specs/mcp/journeys/UJ-MCP-002-prove-tool-test-settings.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "1"
written: "2026-12-15 factory"
report: "reports/mcp/2026-12-15-factory.md"
---

# UJ-MCP-002 — Prove a tool in Test settings

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | UJ-MCP-002 |
| Old app path | Prove a tool in Test settings |
| Old TMS / auto cases | 1 |
| NG app equivalent | built |
| Spec | [`UJ-MCP-002-prove-tool-test-settings.js`](../../specs/mcp/journeys/UJ-MCP-002-prove-tool-test-settings.js) · `./run.sh UJ-MCP-002` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-002 evidence](../../evidence/mcp/UJ-MCP-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Server: `https://mcp.deepwiki.com/mcp`. Tool `read_wiki_structure`, parameter `repoName` = `facebook/react`.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Create and save a remote MCP with 3 tools (UI, as J1) | MCP `QA5-mcp-001-deepwiki` | saved, Tools 3/3 | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-0.png) |
| 1 | Open the MCP: Test settings panel, open the Tool list, pick `Read wiki structure` | Test button → page "Test MCP", tool list, then Tool + Model + repoName ([j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-3.png), [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-4.png)) | panel with the three tools; repoName field shown | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-1.png) |
| 2 | Type `facebook/react`, run | Result card "read_wiki_structure (2.8 s)", "Available pages for facebook/react" ([j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-5.png)) | result lists the repository pages | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-2.png) |
| 3 | Look at the icons below the result | Copy markdown + Copy text; click → toast "Text copied to clipboard." ([j2-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-7.png)) | both icons visible | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-3.png) |
| 4 | Clear the chat | trash button clears the results and is disabled ([j2-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-8.png)) | clear control exists after a run | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-4.png) |
| 5 | Open run history | page "Run History": one row read_wiki_structure, Success, 2.8 s ([j2-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-9.png)) | the entry is listed | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-5.png) |

Docs vs observed: TMS ELITEA-1937 expects a welcome message and Fullscreen (1939): the old app shows neither; "Run Test" not "RUN TOOL". ⚠ new docs: not checked.
Not covered (no equivalent in either app): fullscreen toggle (ELITEA-1939).

Control for J2: the refusal text comes from the platform route (`toolkitrun/response.go`, `RunStatusEffectRefused`): the worker never trusts a remote tool's `readOnlyHint` (`direct_tool.rs:495`), so every tool of a remote MCP counts as "changes data". Product behaviour, not an env fault.
