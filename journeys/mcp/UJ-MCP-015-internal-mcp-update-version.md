---
id: "UJ-MCP-015"
title: "Update an agent version through the internal MCP with its guarantees: backup, refusal of instruction edits, tags"
priority: "2"
area: "mcp"
feature: "mcps"
round_journey: "J15"
spec: "specs/mcp/journeys/UJ-MCP-015-internal-mcp-update-version.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3100-3103, 3111, 3112, 3117-3120, 3123-3127"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-015 — Update an agent version through the internal MCP with its guarantees: backup, refusal of instruction edits, tags

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Update an agent version through the internal MCP with its guarantees: backup, refusal of instruction edits, tags |
| Old app path | Internal MCP `update_version` / safe patch, agent REST API |
| Old TMS / auto cases | ELITEA-3100-3103, 3111, 3112, 3117-3120, 3123-3127 |
| NG app equivalent | same |
| Spec | [`UJ-MCP-015-internal-mcp-update-version.js`](../../specs/mcp/journeys/UJ-MCP-015-internal-mcp-update-version.js) · `./run.sh UJ-MCP-015` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-015 evidence](../../evidence/mcp/UJ-MCP-015.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: every guarantee holds through the internal MCP and REST. The only UI step (3102) saves instructions with no backup ([j15-dev-3102-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j15-dev-3102-saved.png), [j15-dev-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j15-dev-agent.png)). The API rows have no old screenshot; the result is in the Dev column below.

| Step | Action (UI or API) | Old app — observed (dev.elitea.ai) | New app — expected (observable) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a parent agent (toolkit, nested agent, variable, 2 tags) and a sub-agent over the API | fixtures created | fixtures exist | [j15-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-0.png) |
| 1 | MCP `update_version` with llm_settings only (3100, API) | succeeds, `mcp_backup_version`, one backup | same | [j15-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-1.png) |
| 2 | MCP update with `instructions` (3101, API) | rejected, the message names the safe-patch tool, nothing changes | same | [j15-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-2.png) |
| 3 | Edit instructions in the agent editor and Save (3102, UI + REST) | saved, no backup ([j15-dev-3102-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j15-dev-3102-saved.png)) | same | [j15-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-3.png), [j15-3-typed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-3-typed.png) |
| 4 | REST PUT with a spoofed internal-MCP header (3103, REST) | ignored: saved, no backup | same | [j15-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-4.png) |
| 5 | MCP edit with invalid llm_settings, then other bad payloads (3111, API) | temperature 99 rejected (400, at most 1); no backup left | same | [j15-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-5.png) |
| 6 | Safe patch on a nonexistent version / application (3112, API) | "Application version not found", no data | same | [j15-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-6.png) |
| 7 | Safe patch with a short, long, non-hex hash (3117, API) | rejected before any change | same | [j15-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-7.png) |
| 8 | Backup of a safe-patch edit keeps toolkit, nested agent, variable, tags (3118, API) | identical snapshot | same | [j15-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-8.png) |
| 9 | Backup status is draft (3120, API) | draft | same | [j15-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-9.png) |
| 10 | Update omitting `tags` keeps them (3123, API) | kept, backup made | same | [j15-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-10.png) |
| 11 | Update with a new tags list replaces the set (3125, API) | exactly the new list | same | [j15-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-11.png) |
| 12 | Update with `tags: []` clears them (3124, API) | cleared | same | [j15-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-12.png) |
| 13 | One safe-patch edit makes exactly one backup and a new hash (3127, first half, API) | one backup, new hash | same | [j15-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-13.png) |
| 14 | 3119 and 3126: need a shared-origin version and a truncated reply | not run | not run | [j15-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-14.png) |

#### J15 — TMS cases checked (dev = source of truth)
Cases in plan: 15 · Run: 13 · Same: 9 · Differs: 4 · Blocked: 0 · Not run: 2

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-3100 | update_version with llm_settings only: auto-backup | WORKS | SAME | none | none |
| ELITEA-3101 | update_version with `instructions` is rejected, no side effects | WORKS | DIFFERS | Same message, returned as `{"error": "..."}` JSON instead of bare text | none (minor, see below) |
| ELITEA-3102 | Normal (non-MCP) instruction edit is unaffected | WORKS | SAME | none | none |
| ELITEA-3103 | Spoofed internal-MCP header is ignored | WORKS | SAME | none | none |
| ELITEA-3111 | Failed edit leaves no orphan backup | PARTLY RUN: bad temperature, agent type, tags, variables and tools all rejected, versions unchanged (API level) | DIFFERS | The TMS failing payload (temperature 99) is accepted on NG (saved, a backup is made); dev rejects it with 400. The other bad payloads are rejected and leave no backup | see below |
| ELITEA-3112 | Safe patch on a nonexistent version / application | WORKS | DIFFERS | Same message, JSON-wrapped | none (minor, see below) |
| ELITEA-3117 | Malformed sha256 (short / long / non-hex) is rejected | WORKS | DIFFERS | Rejected too, with a different text in `{"error": ...}` | none (minor, see below) |
| ELITEA-3118 | Backup keeps toolkit, nested agent, variable, tag | WORKS | SAME | none | none |
| ELITEA-3119 | Backup shared_id / shared_owner_id are None for a shared-origin source | NOT RUN: no shared-origin version can be created (publish not available) | NOT RUN | not run on either app | none |
| ELITEA-3120 | Backup status is draft | WORKS | SAME | none | none |
| ELITEA-3123 | Omitting `tags` does not wipe the tags | TMS OUTDATED: marked blocked by 3100, which passes now | SAME | none | none |
| ELITEA-3124 | `tags: []` clears the tags | TMS OUTDATED: as 3123 | SAME | none | none |
| ELITEA-3125 | A non-empty `tags` list replaces the set | TMS OUTDATED: as 3123 | SAME | none | none |
| ELITEA-3126 | "Continue" does not resume a truncated mutation | NOT RUN: a reply cut off mid tool call cannot be forced | NOT RUN | not run on either app | none |
| ELITEA-3127 | "Continue" after a completed edit adds no second backup | PARTLY RUN: first half (one edit = one backup, new hash) | SAME | none for the part run | none |

#### J15 — Bugs and existing issues
- Not raised in this MCP round: agent version `llm_settings` validation (temperature 99 accepted on NG, rejected on dev). It is an agent-version validation defect that the internal-MCP case 3111 happens to use; it belongs to the Agents area.

#### J15 — Minor differences from dev (not raised as bugs)
1. Internal-MCP rejection messages are returned wrapped as `{"error": "..."}` JSON; dev returns the bare text (as in J14).
