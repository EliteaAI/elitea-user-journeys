---
id: "UJ-MCP-004"
title: "Edit a remote MCP and discard changes"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J4"
spec: "specs/mcp/journeys/UJ-MCP-004-edit-and-discard.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "1"
written: "2026-12-15 factory"
report: "reports/mcp/2026-12-15-factory.md"
---

# UJ-MCP-004 — Edit a remote MCP and discard changes

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | UJ-MCP-004 |
| Old app path | Edit a remote MCP and discard changes |
| Old TMS / auto cases | 1 |
| NG app equivalent | built |
| Spec | [`UJ-MCP-004-edit-and-discard.js`](../../specs/mcp/journeys/UJ-MCP-004-edit-and-discard.js) · `./run.sh UJ-MCP-004` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-004 evidence](../../evidence/mcp/UJ-MCP-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Server: none called; URL `https://mcp.example.com/mcp` is stored only.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Create and save a remote MCP `QA5-mcp-004-<stamp>` (UI) | saved at `/mcps/all/<id>` | saved MCP opens with its name | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-0.png) |
| 1 | Look at the action buttons of the untouched MCP | Save and Discard both disabled ([j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-2.png)) | Save and the cancel button disabled | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-1.png) |
| 2 | Change name, description, URL, Timeout, Enable Caching, TLS verify | Save and Discard become enabled ([j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-5.png)) | both enabled | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-2.png) |
| 3 | Click Discard / Cancel, confirm Discard | dialog "Are you sure you want to discard changes?"; after Discard every field is back, buttons disabled ([j4-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-dialog.png), [j4-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-6.png)) | same dialog; fields back to the original values; buttons disabled | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-3.png) |
| 4 | Change the fields again, Save | buttons disabled again, new name in the header ([j4-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-7.png)) | saved, new name in the header, buttons disabled | [j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-4.png) |
| 5 | Reload the page | all new values kept (name, description, URL, Timeout 600, caching and TLS off) | same values after reload | [j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-5.png) |
| 6 | Switch to Raw Json | JSON shows the saved values (as [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-6.png)) | JSON has the new name, URL and timeout | [j4-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-6.png) |

Docs vs observed: TMS 1928 has no confirmation dialog; old app asks. TMS 1925 name edit/list, 1926 URL, 1929/1930 toggles, 1927/1931/1932 (raw-JSON edit, headers, client secret) are covered only in part (see below).
Control: none needed unless a field is lost after Save: then compare with the saved values via the Raw Json view.
Not covered here: raw-JSON editing (1927), headers JSON (1931), client secret (1932).
