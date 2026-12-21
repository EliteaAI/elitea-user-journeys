---
id: "UJ-MCP-009"
title: "An agent asks me to authorize an MCP and names the right toolkit"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J9"
spec: "specs/mcp/journeys/UJ-MCP-009-authorize-mcp-names-toolkit.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2744, 2745, 2746"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-009 — An agent asks me to authorize an MCP and names the right toolkit

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | An agent asks me to authorize an MCP and names the right toolkit |
| Old app path | Agent chat and Chat page with an unauthorised OAuth MCP |
| Old TMS / auto cases | ELITEA-2744, 2745, 2746 |
| NG app equivalent | same, Toolkit Authorization card |
| Spec | [`UJ-MCP-009-authorize-mcp-names-toolkit.js`](../../specs/mcp/journeys/UJ-MCP-009-authorize-mcp-names-toolkit.js) · `./run.sh UJ-MCP-009` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-009 evidence](../../evidence/mcp/UJ-MCP-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference (GitHub Copilot MCP, not logged in): the Tools row shows "Log in". Chat answers with the card "Toolkit Authorization Required … for toolkit <name>", with Authorize / Skip and "Authorization details" (server, resource metadata, auth server, scopes). The same happens for 2 MCPs and for a nested agent (`old/j9-*.png`). The Local and Preconfigured MCP halves were not run (no local MCP client).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed 2 OAuth MCPs and agents: one MCP, two MCPs, nested, orchestrator (API) | fixtures exist | fixtures exist | [j9-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-0.png) |
| 1 | Agent with 1 unauthorised MCP: Tools shows Log in; chat "Get my GitHub repositories" (2744) | Log in; card names the toolkit; details with the GitHub scopes ([j9-agent1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j9-agent1.png), [j9-agent1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j9-agent1-reply.png), [j9-agent1-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j9-agent1-details.png)) | same | [j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-1.png), [j9-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-1-card.png), [j9-1-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-1-details.png) |
| 2 | Agent with 2 unauthorised MCPs (2745) | both Log in; card names a toolkit ([j9-multi-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j9-multi-reply.png)) | same | [j9-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-2.png) |
| 3 | Chat page, agent picked with #: same card (2746 steps 1-6) | same card | card names the toolkit | [j9-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-3.png) |
| 4 | Orchestrator with a nested agent, agent page chat (2746 steps 7-…) | card for the nested MCP at once ([j9-nested-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j9-nested-reply.png)) | same | [j9-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-4.png) |
| 5 | Orchestrator picked in the Chat page (2746, nested from Chat) | as step 4 | same | [j9-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-5.png) |

#### J9 — TMS cases checked (dev = source of truth)
Cases in plan: 3 (6 rows) · Run: 6 · Same: 2 · Differs: 3 · Blocked: 1 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2744 | Agent message names the toolkit when MCP authorization is needed | PARTLY RUN: Remote half works; Local and Preconfigured halves not run (no local MCP client) | DIFFERS | The card names the toolkit and has details, but the Tools row has no Log in button and Scopes show only `offline_access` | [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open), [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-2745 | Multiple MCPs: each shows its own toolkit name | PARTLY RUN: 2 Remote MCPs (both Log in; card names the toolkit); third (Local) MCP not run | DIFFERS | No Log in buttons; the agent with 2 OAuth MCPs answers MODEL_RESPONSE_INVALID instead of the card (3 of 3) | [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open), [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open) |
| ELITEA-2746 | Agent from the Chat page shows the toolkit name | WORKS | SAME | none | none |
| ELITEA-2746 | Nested agent from the Agent page: card names the nested MCP | WORKS | DIFFERS | First answer is "Delegation refused / DELEGATION_GRANT_MISSING"; the card appears only after the owner approves via Review delegation | [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open) |
| ELITEA-2746 | Nested agent from the Chat page: card names the nested MCP | WORKS | SAME | none once the delegation is approved | none |
| (no case file) | Authorize from the card, then retry the message | WORKS: the retried message calls the MCP and lists the repositories | BLOCKED | The authorize dialog opens GitHub, then shows "Token exchange failed" (502); the retry cannot run | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |

Case ids: the former ELITEA-2747 and 2748 (nested agent) are merged into ELITEA-2746 in the TMS.

#### J9 — Bugs and existing issues
- Filed from this journey: [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open).
- Also shown here: [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open), [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open).
- Related: [#2158](https://github.com/elitea-ng/elitea-platform/issues/2158) (closed) (closed), [#3757](https://github.com/elitea-ng/elitea-platform/issues/3757) (open) (open).
