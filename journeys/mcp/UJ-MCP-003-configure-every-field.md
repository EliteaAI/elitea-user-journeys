---
id: "UJ-MCP-003"
title: "Configure every field and get validation on missing input"
priority: "2"
area: "mcp"
feature: "mcps"
round_journey: "J3"
spec: "specs/mcp/journeys/UJ-MCP-003-configure-every-field.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "2"
written: "2026-12-15 factory"
report: "reports/mcp/2026-12-15-factory.md"
---

# UJ-MCP-003 — Configure every field and get validation on missing input

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | UJ-MCP-003 |
| Old app path | Configure every field and get validation on missing input |
| Old TMS / auto cases | 2 |
| NG app equivalent | built |
| Spec | [`UJ-MCP-003-configure-every-field.js`](../../specs/mcp/journeys/UJ-MCP-003-configure-every-field.js) · `./run.sh UJ-MCP-003` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-003 evidence](../../evidence/mcp/UJ-MCP-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Server: none called; URL `https://mcp.example.com/mcp` is stored only.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Choose a unique name `QA5-mcp-003-<stamp>` | — | name ready | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-0.png) |
| 1 | MCPs → New MCP → Remote → Remote MCP | defaults: Timeout 300, Cache TTL 300, Enable Caching and Ssl Verify checked (`old/j1-4.yml`) | same defaults (⚠ new docs: Cache TTL 60–3600, default 300) | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-1.png) |
| 2 | Name only, click Save | stays on create page, "Field is required" under Url ([j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-3.png)) | same | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-2.png) |
| 3 | URL only, click Save | stays on create page, "Field is required" under name ([j3-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-7.png)) | same | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-3.png) |
| 4 | Fill name, description, URL, client id, scopes, Timeout 600, Cache TTL 120, uncheck TLS verify, Save | saved at `/mcps/all/<id>`, all values kept ([j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-5.png)) | all values kept | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-4.png) |
| 5 | Switch to Raw Json | JSON shows name, settings.url, timeout, cache_ttl, client_id, ssl_verify false ([j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-6.png)) | same values | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-5.png) |
| 6 | New form, fill, Cancel, Discard | dialog "Are you sure you want to cancel creation…", Discard leaves; MCP not in list ([j3-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-8.png), [j3-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-9.png)) | same | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-6.png) |

Docs vs observed: TMS 1924 (Save disabled without a name) — old app enables it; 1960 text "Url" label is "URL" in NG.
Control: D2's MCP row is visible in the list after step 2 (UI); D3 compared with the old create form defaults.
Not covered here (J4): unsaved raw-JSON edit and Discard (ELITEA-1948 steps 5–9), saved-value edits (1956/1957 steps 6–8).
