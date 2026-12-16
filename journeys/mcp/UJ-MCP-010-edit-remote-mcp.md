---
id: "UJ-MCP-010"
title: "Edit a saved Remote MCP and save or discard the changes"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J3"
spec: "specs/mcp/journeys/UJ-MCP-010-edit-remote-mcp.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1925-1932"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-010 — Edit a saved Remote MCP and save or discard the changes

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Edit a saved Remote MCP and save or discard the changes |
| Old app path | MCP detail page, Form / Raw Json, Save / Discard |
| Old TMS / auto cases | ELITEA-1925-1932 |
| NG app equivalent | MCP detail page, Save / Cancel |
| Spec | [`UJ-MCP-010-edit-remote-mcp.js`](../../specs/mcp/journeys/UJ-MCP-010-edit-remote-mcp.js) · `./run.sh UJ-MCP-010` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-010 evidence](../../evidence/mcp/UJ-MCP-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: every edit saves and persists ([j3-1925-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1925-saved.png), [j3-1926-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1926-raw.png), [j3-1929-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1929-reload.png), [j3-1930-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1930-raw.png), [j3-1931-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1931-edited.png), [j3-1932-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1932-options.png)). On dev the Headers editor enables Save only after it loses focus.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed one Remote MCP over the API | MCP exists | same | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-0.png) |
| 1 | Change the name, Save, list, reload (1925) | header, list card and reload show the new name ([j3-1925-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1925-saved.png)) | same | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-1.png) |
| 2 | Change the URL, Save, reload, Raw Json (1926) | URL persists, Raw Json `url` updated ([j3-1926-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1926-raw.png)) | same | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-2.png) |
| 3 | Edit the description in Raw Json (1927) | Raw Json has name, description, settings; Form and reload show the edit | same, `description` key present | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-3.png) |
| 4 | Edit the description, Discard (1928) | "Are you sure you want to discard changes?", reverts, buttons disabled ([j3-1928-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1928-dialog.png)) | same | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-4.png) |
| 5 | Toggle Enable Caching (1929) | persists, Raw Json `false` ([j3-1929-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1929-raw.png)) | same | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-5.png) |
| 6 | Toggle Ssl Verify (1930) | persists, Raw Json `false` ([j3-1930-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1930-raw.png)) | same | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-6.png) |
| 7 | Edit Headers JSON (1931) | Save enables after the editor loses focus; persists, in Raw Json ([j3-1931-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1931-edited.png)) | same | [j3-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-7.png) |
| 8 | Client Secret: Secret mode, pick a project secret (1932) | Password default; Secret mode and the secret persist ([j3-1932-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j3-1932-options.png)) | same | [j3-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-8.png) |

#### J3 — TMS cases checked (dev = source of truth)
Cases in plan: 8 · Run: 8 · Same: 5 · Differs: 3 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1925 | Edit Remote MCP, change the name | WORKS | SAME | none | none |
| ELITEA-1926 | Edit Remote MCP, change the URL | WORKS | SAME | none | none |
| ELITEA-1927 | Edit Remote MCP configuration in Raw Json | WORKS | DIFFERS | Raw Json has no `description` (and no `max_tool_description_length`) key; a description typed there is saved and shows in the Form, but never in Raw Json | [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open) |
| ELITEA-1928 | Edit Remote MCP, discard changes | WORKS | DIFFERS | The button is named "Cancel" (dev: "Discard"); confirmation, revert and disabled buttons are the same | [#3953](https://github.com/elitea-ng/elitea-platform/issues/3953) (open) |
| ELITEA-1929 | Edit Remote MCP, toggle Enable Caching | WORKS | SAME | none | none |
| ELITEA-1930 | Edit Remote MCP, toggle Ssl Verify | WORKS | DIFFERS | The checkbox is labelled "Verify TLS Certificates" (dev: "Ssl Verify"); toggle, save, reload and Raw Json value are the same | [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open) |
| ELITEA-1931 | Edit Remote MCP, modify Headers JSON | TMS OUTDATED: Save enables only after the Headers editor loses focus | SAME | none | none |
| ELITEA-1932 | Edit Remote MCP, Client Secret with Secret / Password toggle | WORKS | SAME | none | none |

#### J3 — Bugs and existing issues
- Shown here: [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open), [#3953](https://github.com/elitea-ng/elitea-platform/issues/3953) (open).
