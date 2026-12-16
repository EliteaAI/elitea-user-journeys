---
id: "UJ-MCP-017"
title: "Log in and out of an OAuth MCP from its page; the status stays accurate"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J10"
spec: "specs/mcp/journeys/UJ-MCP-017-mcp-login-logout-oauth.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2219, 3805, 3807, 3832, 3834, 3836, 3838"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-017 — Log in and out of an OAuth MCP from its page; the status stays accurate

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Log in and out of an OAuth MCP from its page; the status stays accurate |
| Old app path | MCP detail > Login / Logout |
| Old TMS / auto cases | ELITEA-2219, 3805, 3807, 3832, 3834, 3836, 3838 |
| NG app equivalent | MCP detail > Login |
| Spec | [`UJ-MCP-017-mcp-login-logout-oauth.js`](../../specs/mcp/journeys/UJ-MCP-017-mcp-login-logout-oauth.js) · `./run.sh UJ-MCP-017` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-017 evidence](../../evidence/mcp/UJ-MCP-017.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference (GitHub Copilot MCP): the detail page shows Not Connected + Login. Login and the GitHub authorise step lead to "Connected!" + Logout, which stays Connected after reload. Logout asks "Are you sure to log out?" and returns to Not Connected + Login, removing the token from session storage ([j10-dev-connected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j10-dev-connected.png), [j10-dev-after-logout.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j10-dev-after-logout.png), [j10-dev-relogin.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j10-dev-relogin.png)). The same MCP configuration completes the token exchange on dev.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an OAuth Remote MCP (URL, client id, project secret) over the API | fixture exists | fixture exists | [j10-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-0.png) |
| 1 | Open it before login (3836, 3834) | Not Connected + Login | same | [j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-1.png) |
| 2 | Login, authorise (3836, 3805, 3838) | Connected! + Logout | same | [j10-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-2.png) |
| 3 | Reload (3834) | still Connected | same | [j10-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-3.png) |
| 4 | Logout and confirm (2219, 3832, 3838) | confirm dialog, Not Connected + Login ([j10-dev-after-logout.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j10-dev-after-logout.png)) | same | [j10-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-4.png) |
| 5 | List page status (3834) | no badge in the list | same | [j10-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-5.png) |

#### J10 — TMS cases checked (dev = source of truth)
Cases in plan: 7 · Run: 7 · Same: 0 · Differs: 3 · Blocked: 4 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-3836 | Toolkit page: Login triggers the OAuth flow | WORKS | DIFFERS | Login opens an extra "MCP Authorization" dialog, Authorize opens GitHub, then "Token exchange failed" (`mcp_oauth_proxy` answers 502); the MCP stays Not Connected (3 of 3) | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3805 | Login button triggers the OAuth / custom headers flow | PARTLY RUN: OAuth Login reaches Connected! + Logout; no custom-headers login flow exists | DIFFERS | The OAuth login does not finish (502) | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3838 | Toolkit page: OAuth login and logout, list status | PARTLY RUN: OAuth login, status, reload and logout work; TMS OUTDATED: the list shows no status badge; custom headers not run | DIFFERS | Login to Connected fails; Not Connected + Login and the list without badge match dev | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3834 | Toolkit page: status display | WORKS | BLOCKED | Not Connected + Login and the list match dev; the Connected state (and after reload) cannot be reached | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-2219 | Logout clears the MCP auth tokens | WORKS | BLOCKED | Not testable: NG never reaches Connected | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3832 | Toolkit page: Logout | WORKS | BLOCKED | No Logout button appears, because login fails | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3807 | Status indicator accuracy across chat, agent and agent page | PARTLY RUN: toolkit page part here; chat and agent locations in J11 | BLOCKED | The Connected state cannot be reached | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |

#### J10 — Bugs and existing issues
- Filed from this journey: [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) (P1).
