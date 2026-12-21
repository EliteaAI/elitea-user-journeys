---
id: "UJ-MCP-014"
title: "Edit an agent's instructions from chat through the safe-patch tool"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J14"
spec: "specs/mcp/journeys/UJ-MCP-014-edit-instructions-safe-patch.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3096-3099, 3104-3110, 3113, 3129, 3131"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-014 — Edit an agent's instructions from chat through the safe-patch tool

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Edit an agent's instructions from chat through the safe-patch tool |
| Old app path | Agent editor chat with Agent & Pipeline Builder; internal MCP safe-patch tool |
| Old TMS / auto cases | ELITEA-3096-3099, 3104-3110, 3113, 3129, 3131 |
| NG app equivalent | same |
| Spec | [`UJ-MCP-014-edit-instructions-safe-patch.js`](../../specs/mcp/journeys/UJ-MCP-014-edit-instructions-safe-patch.js) · `./run.sh UJ-MCP-014` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-014 evidence](../../evidence/mcp/UJ-MCP-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: in the agent editor chat with the Agent & Pipeline Builder tool on, the assistant read the agent, proposed and applied the edit, and left one `mcp-backup-…` version ([j14-dev-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j14-dev-chat.png)). The patch tool rejects every bad edit with no side effects. Dev cannot publish a version for this account ("User token not found"), so 3110 has no reference.

| Step | Action (UI or API) | Old app — observed (dev.elitea.ai) | New app — expected (observable) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: a parent agent (tag, variable, nested agent), a sub-agent, a chat agent | agents exist | same | [j14-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-0.png) |
| 1 | 3096 (API): read the version through the MCP, compare `instructions_sha256` with the sha256 of the text | 64 hex, equal | same | [j14-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-1.png) |
| 2 | 3097 (UI): in the agent editor switch on Agent & Pipeline Builder, Save, ask the chat to change "Rule one: be brief." | the Builder reads and applies the edit; instructions edited, 1 backup ([j14-dev-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j14-dev-chat.png)) | same | [j14-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-2.png), [j14-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-2-reply.png) |
| 3 | 3098 (API): patch with the current hash | exactly one `mcp-backup-<id>-<ts>`, pre-edit config kept, draft updated | same | [j14-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-3.png) |
| 4 | 3099 (API): read the patch response | `mcp_backup_version` and the new hash | same | [j14-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-4.png) |
| 5 | 3113 (API): diff before / after | only the phrase changed | same | [j14-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-5.png) |
| 6 | 3129 (API): nested agent link after the edit | still linked | same | [j14-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-6.png) |
| 7 | 3104 (API): stale hash | refused "changed after they were read", no change, no backup | same | [j14-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-7.png) |
| 8 | 3105 (API): old_text absent | "found 0 matches" | same | [j14-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-8.png) |
| 9 | 3106 (API): old_text twice | "found 2 matches" | same | [j14-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-9.png) |
| 10 | 3107 (API): no old_text, no replace_all | "old_text is required unless replace_all is true" | same | [j14-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-10.png) |
| 11 | 3108 (API): replace_all with an empty / blank replacement | "Refusing to replace non-empty instructions with empty content" | same | [j14-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-11.png) |
| 12 | 3109 (API): no-op replacement | "The patch would not change the instructions" | same | [j14-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-12.png) |
| 13 | 3110: patch a published / embedded version | not observable: dev cannot publish for this account | not run | [j14-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-13.png) |
| 14 | 3131 (API): state after every attempt | one well-formed text, one backup | same | [j14-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-14.png) |

#### J14 — TMS cases checked (dev = source of truth)
Cases in plan: 14 · Run: 13 · Same: 7 · Differs: 6 · Blocked: 0 · Not run: 1

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-3096 | get_version_details returns instructions_sha256 matching sha256(instructions) | WORKS | SAME | none (the empty-instructions variant was not run on either app) | none |
| ELITEA-3097 | Chat-driven instruction edit uses the safe-patch tool | WORKS | SAME | none: the chat applies the edit and saves one backup | none |
| ELITEA-3098 | Successful safe-patch creates exactly one backup and updates the draft | WORKS | SAME | none | none |
| ELITEA-3099 | Safe-patch response includes mcp_backup_version and the new hash | WORKS | SAME | none | none |
| ELITEA-3104 | Stale expected hash is rejected with no side effects | WORKS | DIFFERS | Rejected, no change, no backup on both; NG returns the message wrapped as `{"error": "..."}`, dev as bare text | none (minor, see below) |
| ELITEA-3105 | old_text found 0 times is rejected | WORKS | DIFFERS | Same message and no side effects; JSON-wrapped on NG | none (minor, see below) |
| ELITEA-3106 | old_text found 2+ times is rejected with the match count | WORKS | DIFFERS | Same message and no side effects; JSON-wrapped on NG | none (minor, see below) |
| ELITEA-3107 | Omitting old_text without replace_all is rejected | WORKS | DIFFERS | Rejected on both, no side effects; NG message is JSON-wrapped, dev returns the validation list | none (minor, see below) |
| ELITEA-3108 | replace_all with an empty / blank replacement is rejected | WORKS | DIFFERS | Both refused on both, no change; JSON-wrapped on NG | none (minor, see below) |
| ELITEA-3109 | No-op replacement is rejected | WORKS | DIFFERS | Same message and no side effects; JSON-wrapped on NG | none (minor, see below) |
| ELITEA-3110 | Safe-patch against a published or embedded version is rejected | NOT RUN: dev cannot publish a version for this account ("User token not found") | NOT RUN | no dev reference | none |
| ELITEA-3113 | Exact single replacement leaves the surrounding text byte-identical | WORKS | SAME | none | none |
| ELITEA-3129 | Nested agent link survives a safe-patch edit | WORKS | SAME | none | none |
| ELITEA-3131 | No mixed or broken state after any attempt | WORKS | SAME | none | none |

#### J14 — Minor differences from dev (not raised as bugs)
1. The safe-patch tool returns its rejection messages wrapped as `{"error": "..."}` JSON; dev returns the bare text. The message, the rejection and the absence of side effects are the same.
