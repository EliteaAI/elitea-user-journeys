---
id: "UJ-MCP-006"
title: "Find an MCP in a busy list: search, type filter, card / table view, pin"
priority: "2"
area: "mcp"
feature: "mcps"
round_journey: "J6"
spec: "specs/mcp/journeys/UJ-MCP-006-find-mcp-in-list.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1941-1945, 1958"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-006 — Find an MCP in a busy list: search, type filter, card / table view, pin

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Find an MCP in a busy list: search, type filter, card / table view, pin |
| Old app path | MCPs list: search, Types filter, Card / Table, Pin to top |
| Old TMS / auto cases | ELITEA-1941-1945, 1958 |
| NG app equivalent | MCPs list and side panel |
| Spec | [`UJ-MCP-006-find-mcp-in-list.js`](../../specs/mcp/journeys/UJ-MCP-006-find-mcp-in-list.js) · `./run.sh UJ-MCP-006` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-006 evidence](../../evidence/mcp/UJ-MCP-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: search filters on Enter, Types offers Local and Remote, a Card / Table toggle exists, and Pin to top moves the card first (`old/j6-*.png`). Local filtering was not run (no local MCP client).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed 3 no-auth Remote MCPs over the API | 3 cards added ([j6-dev-list0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-dev-list0.png)) | fixtures exist | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-0.png) |
| 1 | Search a name, a non-match, clear (1941) | placeholder "Search MCPs", filters on Enter, "No MCPs yet" for no match ([j6-search-none-enter.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-search-none-enter.png)) | same results | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-1.png) |
| 2 | Types filter: Remote (1942) | Types Local + Remote, Remote keeps all Remote cards ([j6-filter-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-filter-open.png)) | Local and Remote options | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-2.png) |
| 3 | Types filter: Local option (1943) | Local option exists ([j6-filter-local.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-filter-local.png)) | Local option present | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-3.png) |
| 4 | Card / Table toggle (1944) | two buttons, Card default, Table columns ([j6-table-view.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-table-view.png)) | toggle and table | [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-4.png) |
| 5 | Badge matches the type (1958) | every card badge "Remote" | "Remote" badge | [j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-5.png) |
| 6 | Pin, then Unpin (1945) | Pin to top moves the card first, "Unpin from top", unpin returns it ([j6-pin-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-pin-1.png)) | card first; unpin returns it | [j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-6.png) |

#### J6 — TMS cases checked (dev = source of truth)
Cases in plan: 6 · Run: 6 · Same: 0 · Differs: 6 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1941 | Search by name | TMS OUTDATED: placeholder "Search MCPs"; the list filters on Enter | DIFFERS | Same results; the search box is in the "Search and filter" side panel and filters while typing | none (minor, see below) |
| ELITEA-1942 | Filter by Type: Remote | WORKS | DIFFERS | Types has one option "mcp", no Local / Remote; the option changes nothing | [#3956](https://github.com/elitea-ng/elitea-platform/issues/3956) (open) |
| ELITEA-1943 | Filter by Type: Local | PARTLY RUN: the Local option exists; filtering not run (no local MCP) | DIFFERS | No Local option | [#3956](https://github.com/elitea-ng/elitea-platform/issues/3956) (open) |
| ELITEA-1944 | View toggle Card / Table | WORKS | DIFFERS | No toggle, cards only | none (minor, see below) |
| ELITEA-1958 | Mixed types: badges and counts | PARTLY RUN: Remote half only; every card badge Remote | DIFFERS | Badges say "mcp", not Remote; no type filter to count | [#3956](https://github.com/elitea-ng/elitea-platform/issues/3956) (open) |
| ELITEA-1945 | Pin / Unpin | WORKS | DIFFERS | Pin persists (Pinned folder shows it) but the card does not move to the top of All | [#3957](https://github.com/elitea-ng/elitea-platform/issues/3957) (open) |

#### J6 — Bugs and existing issues
- Filed from this journey: [#3956](https://github.com/elitea-ng/elitea-platform/issues/3956) (open), [#3957](https://github.com/elitea-ng/elitea-platform/issues/3957) (open).
- Related: [#3793](https://github.com/elitea-ng/elitea-platform/issues/3793) (closed) (closed, pin in Pipelines), [#3916](https://github.com/elitea-ng/elitea-platform/issues/3916) (open) (open, pin in Skills).

#### J6 — Minor differences from dev (not raised as bugs)
1. Search lives in the "Search and filter" side panel and filters while typing; dev filters on Enter.
2. No Card / Table view toggle; no NG list currently has a table view.
