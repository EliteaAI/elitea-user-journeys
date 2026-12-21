---
id: "UJ-MCP-001"
title: "Create a Remote MCP with only the required fields and see it in the list"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J1"
spec: "specs/mcp/journeys/UJ-MCP-001-create-remote-mcp-minimal.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1921, 1923, 1924, 1949, 1960, 1961"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-001 — Create a Remote MCP with only the required fields and see it in the list

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Create a Remote MCP with only the required fields and see it in the list |
| Old app path | MCPs > + New > Remote MCP > Save |
| Old TMS / auto cases | ELITEA-1921, 1923, 1924, 1949, 1960, 1961 |
| NG app equivalent | MCPs > New MCP > Remote MCP |
| Spec | [`UJ-MCP-001-create-remote-mcp-minimal.js`](../../specs/mcp/journeys/UJ-MCP-001-create-remote-mcp-minimal.js) · `./run.sh UJ-MCP-001` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-001 evidence](../../evidence/mcp/UJ-MCP-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: name + URL creates the MCP, the detail page opens and the list card shows a Remote badge ([j1-1921-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1921-list.png)).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Prepare run-stamped fixture names (the MCPs are created in the UI) | n/a | names exist | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-0.png) |
| 1 | Open MCPs > New: type page, Local message, Documentation link, Local / Remote filters (1949) | heading, "Still no local MCP available", link to the local (stdio) MCP guide, each filter shows one section ([j1-1949-local.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1949-local.png), [j1-1949-remote.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1949-remote.png)) | same text and filters | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-1.png) |
| 2 | Click the Remote MCP card, read the empty form | tab "New Remote MCP", Save disabled ([j1-form-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-form-empty.png)) | same | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-2.png) |
| 3 | Fill URL only, click Save (1924) | Save enabled, "Field is required", nothing created ([j1-1924-missing-name.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1924-missing-name.png)) | same | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-3.png) |
| 4 | Fill name only, click Save (1923) | "Field is required" under URL, nothing created ([j1-1923-missing-url.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1923-missing-url.png)) | same | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-4.png) |
| 5 | Fill both, Cancel, Discard (1960) | dialog "cancel creation of this toolkit", Discard opens "Choose the MCP type", MCP not created ([j1-1960-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1960-dialog.png), [j1-1960-after-discard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1960-after-discard.png)) | same | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-5.png) |
| 6 | Fill name + URL, Save, open the list (1921) | detail page opens, list card shows the Remote badge ([j1-1921-detail.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1921-detail.png), [j1-1921-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1921-list.png)) | same | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-6.png) |
| 7 | Open the card, use the MCPs breadcrumb (1961) | breadcrumb returns to the list; search text clears ([j1-1961-detail.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-1961-detail.png)) | same | [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-7.png) |

Docs vs observed: TMS 1924 says Save stays disabled with only a URL; dev enables it and shows "Field is required". TMS 1960 says Discard leaves the form for the list; dev opens the type page. TMS 1961 names an arrow back button; dev has the MCPs breadcrumb. The spec asserts dev's behaviour. Note on the recorded run: the spec's step-5 check still expects the MCP list after Discard (the TMS text); dev and NG both open the type page, so that check failure is not a defect.

#### J1 — TMS cases checked (dev = source of truth)
Cases in plan: 6 · Run: 6 · Same: 3 · Differs: 3 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1921 | Create Remote MCP with the required fields only, see it in the list | WORKS | DIFFERS | Save is enabled on the empty form; the list card shows "mcp" instead of the Remote badge. Create, redirect to the detail page and presence in the list are the same | [#3950](https://github.com/elitea-ng/elitea-platform/issues/3950) (open), [#3956](https://github.com/elitea-ng/elitea-platform/issues/3956) (open) |
| ELITEA-1949 | Type page: Local vs Remote display | PARTLY RUN: type page and both filters; creating a Local MCP not run (no local MCP client) | DIFFERS | Same heading, texts, Remote card and filters; the Documentation link opens the Remote MCP guide instead of the local (stdio) guide | none (minor, see below) |
| ELITEA-1923 | Validation error on missing URL | WORKS | DIFFERS | Dev shows "Field is required" and creates nothing; NG creates an MCP with an empty URL and opens its detail page (2 of 2) | [#3950](https://github.com/elitea-ng/elitea-platform/issues/3950) (open) |
| ELITEA-1924 | Validation error on missing name | TMS OUTDATED: Save is enabled with a URL only; "Field is required" under the name, nothing created | SAME | none | none |
| ELITEA-1960 | Cancel during creation | TMS OUTDATED: Discard opens the type page | SAME | none: same dialog and destination (NG says "this MCP" instead of "this toolkit") | none |
| ELITEA-1961 | Back navigation from the detail page to the list | TMS OUTDATED: no arrow back button; the MCPs breadcrumb returns to the list | SAME | none | none |

#### J1 — Bugs and existing issues
- Filed from this journey: [#3950](https://github.com/elitea-ng/elitea-platform/issues/3950) (open).
- Also shown here: [#3956](https://github.com/elitea-ng/elitea-platform/issues/3956) (open) (type badge).

#### J1 — Minor differences from dev (not raised as bugs)
1. The type page Documentation link opens the Remote MCP guide; dev links the local (stdio) MCP guide.
2. The create form has no "New Remote MCP" tab and keeps the URL of the type page.
3. The cancel dialog says "this MCP"; dev says "this toolkit".
