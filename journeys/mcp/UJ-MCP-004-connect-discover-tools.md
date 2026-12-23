---
id: "UJ-MCP-004"
title: "Connect to the server and discover its tools"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J4"
spec: "specs/mcp/journeys/UJ-MCP-004-connect-discover-tools.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0728, 1933-1936, 3183-3185, 3189"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-004 — Connect to the server and discover its tools

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Connect to the server and discover its tools |
| Old app path | MCP detail > Load Tools, tool chips, status |
| Old TMS / auto cases | ELITEA-0728, 1933-1936, 3183-3185, 3189 |
| NG app equivalent | MCP detail > Load Tools |
| Spec | [`UJ-MCP-004-connect-discover-tools.js`](../../specs/mcp/journeys/UJ-MCP-004-connect-discover-tools.js) · `./run.sh UJ-MCP-004` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-004 evidence](../../evidence/mcp/UJ-MCP-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference (Context7 MCP): Load Tools finds 2 tools and shows Connected. An unresolvable URL gives a DNS toast. Tool chips toggle the selection, which persists after Save. Max Tool Description Length exists and persists (`old/j4-*.png`). The cap's effect on descriptions in an agent (3183-3185, 3189) and the login / disconnect parts of 1936 and 0728 were not run on either app.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a reachable and an unresolvable Remote MCP (API) | fixtures exist ([j4-detail-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-detail-empty.png)) | fixtures exist | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-0.png) |
| 1 | Open the MCP, Load Tools, read tools, status, Raw Json (1933) | "No tools to display" first; 2 tools, Connected; Raw Json objects with label / value / args_schema ([j4-1933-loaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-1933-loaded.png), [j4-1933-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-1933-raw.png)) | same | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-1.png) |
| 2 | Load Tools on `https://nonexistent.invalid/mcp` (1934) | toast "Failed to sync MCP tools: DNS resolution failed. Please check the server hostname in the URL.", Not Connected ([j4-1934-toast.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-1934-toast.png)) | same | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-2.png) |
| 3 | Deselect a tool, Save, reload, select again (1935) | 1/2 after reload, 2/2 after re-select ([j4-1935-deselected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-1935-deselected.png)) | same | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-3.png) |
| 4 | List and detail status (1936) | list has no badge; detail Not Connected + Login ([j4-1936-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-1936-list.png)) | same | [j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-4.png) |
| 5 | Reload, status stays accurate (0728) | Connected after reload | same | [j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-5.png) |
| 6 | Max Tool Description Length: field, 240, persists (3183, 3184, 3185, 3189) | field present, 240 persists ([j4-3184-240.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j4-3184-240.png)) | same | [j4-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-6.png) |

#### J4 — TMS cases checked (dev = source of truth)
Cases in plan: 9 · Run: 9 · Same: 3 · Differs: 6 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1933 | Load Tools (tool discovery) | TMS OUTDATED: a tool chip toggles the selection instead of showing details | DIFFERS | Both tools are listed (0/2) before Load Tools with no empty-state text; Raw Json `available_mcp_tools` is a list of names with schemas in a separate key. Load Tools itself (2/2, Connected) is the same | [#3954](https://github.com/elitea-ng/elitea-platform/issues/3954) (open), [#3953](https://github.com/elitea-ng/elitea-platform/issues/3953) (open) |
| ELITEA-1934 | Load Tools from an invalid URL | WORKS | DIFFERS | Toast "Could not load the tools of this MCP server: MCP tool discovery failed", no DNS hint; status Not Connected is the same | [#3954](https://github.com/elitea-ng/elitea-platform/issues/3954) (open) |
| ELITEA-1935 | Deselect / select specific tools | WORKS | SAME | none | none |
| ELITEA-1936 | Connection status indicator | PARTLY RUN: TMS OUTDATED (the list has no status badge); detail Not Connected + Login. Login flow covered by J10 | SAME | none for the part run | none |
| ELITEA-0728 | Connection status updates after state changes | PARTLY RUN: Connected after reload, list and detail agree; disconnect / agent / chat steps not run (no Disconnect control on a no-auth MCP) | SAME | none for the part run | none |
| ELITEA-3183 | Default max tool description length keeps full descriptions | PARTLY RUN: field present and empty; stored descriptions full. Effect in an agent not run | DIFFERS | No Max Tool Description Length field in the form or Raw Json; stored descriptions are the same | [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open) |
| ELITEA-3184 | Cap 240 shortens at a clean boundary | PARTLY RUN: 240 accepted and persists; effect not run | DIFFERS | The value cannot be set in the UI (no field) | [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open) |
| ELITEA-3185 | Short description under the cap stays unchanged | PARTLY RUN: 500 accepted; effect not run | DIFFERS | The value cannot be set in the UI (no field) | [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open) |
| ELITEA-3189 | Changing the cap applies on next discovery | PARTLY RUN: set and persisted; re-discovery effect not run | DIFFERS | The value cannot be set in the UI (no field) | [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open) |

#### J4 — Bugs and existing issues
- Filed from this journey: [#3954](https://github.com/elitea-ng/elitea-platform/issues/3954) (open).
- Also shown here: [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open), [#3953](https://github.com/elitea-ng/elitea-platform/issues/3953) (open).
- Related closed issues: [#381](https://github.com/elitea-ng/elitea-platform/issues/381) (closed), [#2093](https://github.com/elitea-ng/elitea-platform/issues/2093) (closed).
