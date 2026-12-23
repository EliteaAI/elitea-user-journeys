---
id: "UJ-MCP-002"
title: "Configure a Remote MCP fully: authentication, secret, headers, TLS, caching, timeout, TTL, tool description length"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J2"
spec: "specs/mcp/journeys/UJ-MCP-002-configure-remote-mcp-fully.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0726, 1922, 1948, 1956, 1957, 3186, 3188"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-002 — Configure a Remote MCP fully: authentication, secret, headers, TLS, caching, timeout, TTL, tool description length

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Configure a Remote MCP fully: authentication, secret, headers, TLS, caching, timeout, TTL, tool description length |
| Old app path | Remote MCP form, Raw Json, Client Secret dropdown |
| Old TMS / auto cases | ELITEA-0726, 1922, 1948, 1956, 1957, 3186, 3188 |
| NG app equivalent | Remote MCP form, Raw Json |
| Spec | [`UJ-MCP-002-configure-remote-mcp-fully.js`](../../specs/mcp/journeys/UJ-MCP-002-configure-remote-mcp-fully.js) · `./run.sh UJ-MCP-002` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-002 evidence](../../evidence/mcp/UJ-MCP-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: dev saves every value (headers, the secret as a secret reference, scopes, timeout, TTL, TLS verify off, max tool description length 300). Raw Json mirrors the form, Discard reverts both views, and a negative max length is blocked with "Value must be at least 0" (`old/j2-*.png`).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Prepare the run-stamped fixture name | n/a | name exists | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-0.png) |
| 1 | Open the Remote form, read the defaults (1922, 3188) | caching and SSL checked, timeout 300, TTL 300, max length 0 ([j2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-form.png)) | same | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-1.png) |
| 2 | Fill every field, uncheck SSL, Save (1922) | detail opens ([j2-1922-detail.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-1922-detail.png)) | same | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-2.png) |
| 3 | Raw Json holds all values (1922) | name, description, url, timeout, cache_ttl, ssl_verify false, client_secret reference, max length ([j2-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-raw.png)) | same | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-3.png) |
| 4 | Edit in Raw Json, see it in Form, Discard (1948) | both views revert ([j2-1948-discard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-1948-discard.png)) | same | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-4.png) |
| 5 | Timeout tooltip, set 60, reload, Raw Json, restore (1956) | tooltip "Request timeout in seconds (1-3600)" ([j2-tooltips.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-tooltips.png)) | same | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-5.png) |
| 6 | Cache TTL tooltip, set 600, reload, Raw Json (1957) | tooltip "0 disables; otherwise 60-3600" | same | [j2-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-6.png) |
| 7 | Max tool description length: field present, 300 kept (3188) | field, tooltip, 300 kept after reload | same | [j2-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-7.png) |
| 8 | Negative value rejected (3186) | "Value must be at least 0" ([j2-save-neg.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-save-neg.png)) | same | [j2-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-8.png) |
| 9 | Secret dropdown: CREATE, New Private Secret, new tab (0726) | CREATE heading, option, saved secrets, Settings > Secrets opens in a new tab ([j2-0726-dropdown.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j2-0726-dropdown.png)) | same | [j2-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-9.png) |

Docs vs observed: TMS 3188 says the field is empty by default; dev shows 0. TMS 1948 says Discard reverts at once; dev asks to confirm first.

#### J2 — TMS cases checked (dev = source of truth)
Cases in plan: 7 · Run: 7 · Same: 0 · Differs: 7 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1922 | Create Remote MCP with all fields populated | WORKS | DIFFERS | The form opens with empty / unchecked defaults (it still saves 300 / true); TLS verify shown unchecked is saved as true; the Client Secret and the description are missing from Raw Json | [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open) |
| ELITEA-1948 | Form / Raw Json toggle consistency | TMS OUTDATED: Discard asks to confirm, then both views revert | DIFFERS | The button is named Cancel; after the discard Raw Json keeps the edit while the Form reverts | [#3953](https://github.com/elitea-ng/elitea-platform/issues/3953) (open) |
| ELITEA-1956 | Timeout configuration | WORKS | DIFFERS | Save, reload, Raw Json and restore work; no info tooltip | [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open) |
| ELITEA-1957 | Cache TTL configuration | WORKS | DIFFERS | Value kept and in Raw Json; no info tooltip | [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open) |
| ELITEA-3186 | Negative max tool description length rejected | TMS OUTDATED: field defaults to 0; Save blocked with "Value must be at least 0" | DIFFERS | The field does not exist, nothing to enter | [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open) |
| ELITEA-3188 | Max tool description length field visible and saves | TMS OUTDATED: field defaults to 0, not empty | DIFFERS | Field, tooltip and saved value are all missing | [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open) |
| ELITEA-0726 | Secret dropdown shows the New Secret shortcut | WORKS | DIFFERS | Option, saved secrets, refresh and new tab work; no CREATE heading | [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open) |

#### J2 — Bugs and existing issues
- Filed from this journey: [#3951](https://github.com/elitea-ng/elitea-platform/issues/3951) (open), [#3952](https://github.com/elitea-ng/elitea-platform/issues/3952) (open), [#3953](https://github.com/elitea-ng/elitea-platform/issues/3953) (open).
- Related closed issue: [#2126](https://github.com/elitea-ng/elitea-platform/issues/2126) (closed) (Client Secret cleared after refresh).
