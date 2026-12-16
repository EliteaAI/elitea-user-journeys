---
id: "UJ-MCP-020"
title: "A pipeline run asks me to authorize an MCP and names it"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J13"
spec: "specs/mcp/journeys/UJ-MCP-020-pipeline-authorize-mcp-names-toolkit.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2749"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-020 — A pipeline run asks me to authorize an MCP and names it

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | A pipeline run asks me to authorize an MCP and names it |
| Old app path | Pipeline chat, Chat page, nested pipeline |
| Old TMS / auto cases | ELITEA-2749 |
| NG app equivalent | same |
| Spec | [`UJ-MCP-020-pipeline-authorize-mcp-names-toolkit.js`](../../specs/mcp/journeys/UJ-MCP-020-pipeline-authorize-mcp-names-toolkit.js) · `./run.sh UJ-MCP-020` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-020 evidence](../../evidence/mcp/UJ-MCP-020.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference (GitHub Copilot MCP, not authorised): the pipeline's TOOLS row shows "Log in" and "Used by MCP 1". The run answers with the card "Toolkit Authorization Required … for toolkit <MCP>" (Authorize, Skip, Authorization details), both in the pipeline page chat and in the Chat page. The nested run shows the path "inner ▸ agent" before the card (`old/j13-dev-*.png`). Authorise-then-resume was not run on either app.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an OAuth MCP, a pipeline with an MCP node, an agent with the MCP, inner and outer pipelines (API) | fixtures exist | fixtures exist | [j13-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-0.png) |
| 1 | Pipeline page: the MCP shows Log in; send "Get my GitHub repositories" (2749 steps 1-5) | Log in; card names the toolkit ([j13-dev-pipe-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j13-dev-pipe-reply.png)) | same | [j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-1.png) |
| 2 | Chat page, pipeline picked with #, "Run pipeline to get GitHub data" (2749 steps 6-11) | same card ([j13-dev-chat-pipe.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j13-dev-chat-pipe.png)) | same | [j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-2.png) |
| 3 | Outer pipeline page: "Run the main workflow" (2749 steps 12-17) | path inner ▸ agent, then the card ([j13-dev-nested-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j13-dev-nested-reply.png)) | same | [j13-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-3.png) |
| 4 | Outer pipeline from the Chat page (2749 steps 18-23) | same ([j13-dev-chat-nested.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j13-dev-chat-nested.png)) | same | [j13-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-4.png) |
| 5 | Authorise, then the pipeline resumes (no case file) | not run | not run | — |

Control runs: a pipeline with a no-auth MCP node runs on NG (`ctrl-j13-noauth-mcp-node`), and so does a plain LLM pipeline (`ctrl-j13-llm-pipeline`). The refusal is specific to an unauthorised OAuth MCP node.

#### J13 — TMS cases checked (dev = source of truth)
Cases in plan: 1 (5 rows) · Run: 4 · Same: 0 · Differs: 4 · Blocked: 0 · Not run: 1

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-2749 | (a) Pipeline page chat, steps 1-5: MCP shows Log in; message names the toolkit | WORKS | DIFFERS | No Log in button on the MCP row; the run is refused PIPELINE_NODE_TYPE_NOT_AVAILABLE, no card | [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open), [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open) |
| ELITEA-2749 | (b) Same pipeline from the Chat page, steps 6-11 | WORKS | DIFFERS | The run is refused PIPELINE_NODE_TYPE_NOT_AVAILABLE, no card | [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open) |
| ELITEA-2749 | (c) Nested pipeline on the pipeline page, steps 12-17 | WORKS | DIFFERS | "Delegation refused: Agent_1 could not use <MCP> from <inner>", no card | [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open) |
| ELITEA-2749 | (d) Nested pipeline from the Chat page, steps 18-23 | WORKS | DIFFERS | "Delegation refused", no card | [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open) |
| (no case file) | (e) Authorise, then the pipeline resumes and the MCP tool runs | NOT RUN: needs a manual GitHub authorise step | NOT RUN | not run on either app | none |

#### J13 — Bugs and existing issues
- Shown here: [#3960](https://github.com/elitea-ng/elitea-platform/issues/3960) (open), [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open).
- Related: [#2158](https://github.com/elitea-ng/elitea-platform/issues/2158) (closed) (closed), [#3757](https://github.com/elitea-ng/elitea-platform/issues/3757) (open) (open).
