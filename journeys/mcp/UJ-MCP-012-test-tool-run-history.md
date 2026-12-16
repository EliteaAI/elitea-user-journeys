---
id: "UJ-MCP-012"
title: "Try a tool from the Test panel and read the run history"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J5"
spec: "specs/mcp/journeys/UJ-MCP-012-test-tool-run-history.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0727, 1937-1940"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-012 — Try a tool from the Test panel and read the run history

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Try a tool from the Test panel and read the run history |
| Old app path | MCP detail > Test > Test MCP page, Run History |
| Old TMS / auto cases | ELITEA-0727, 1937-1940 |
| NG app equivalent | MCP detail > Test settings, Run history |
| Spec | [`UJ-MCP-012-test-tool-run-history.js`](../../specs/mcp/journeys/UJ-MCP-012-test-tool-run-history.js) · `./run.sh UJ-MCP-012` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-012 evidence](../../evidence/mcp/UJ-MCP-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference (Context7 MCP): the Test button opens a full "Test MCP" page with a Connected banner, Test Settings, Results, a Model selector and Run Test. The run shows `resolve-library-id (3.859s)` with the reply, and a clear button empties Results. Run History lists the run (Date, Event, Status, Duration) with a detail view. The Timeout is enforced: a 1 s run fails (`old/j5-dev-*.png`).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed two Remote MCPs (API): Timeout 300 and Timeout 1 | fixtures exist | fixtures exist | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-0.png) |
| 1 | Open the MCP; Test Settings: Tool dropdown, Model selector, tool inputs (1937) | Tool, Model + settings, query*, libraryName* ([j5-dev-tool.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-dev-tool.png)) | same | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-1.png) |
| 2 | Fill inputs, run; reply shown (1937) | `resolve-library-id (3.859s)` + result list ([j5-dev-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-dev-run.png)) | same | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-2.png) |
| 3 | Clear the results (1938) | icon empties Results ([j5-dev-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-dev-cleared.png)) | same | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-3.png) |
| 4 | Fullscreen toggle (1939) | none | none | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-4.png) |
| 5 | Run History lists the run; the row opens details (1940) | row Success 3.86 s, detail with output ([j5-dev-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-dev-history.png)) | same | [j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-5.png) |
| 6 | Timeout shown and enforced (0727) | 1 s run fails with an error | same | [j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-6.png) |

#### J5 — TMS cases checked (dev = source of truth)
Cases in plan: 5 · Run: 5 · Same: 2 · Differs: 3 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1937 | Test Settings: select and run a tool | TMS OUTDATED: Test opens a full "Test MCP" page, button "Run Test", no welcome message | DIFFERS | Tool dropdown, inputs and a reply exist, but no Model selector or Model Settings; the reply is raw JSON with no tool name or duration | [#3955](https://github.com/elitea-ng/elitea-platform/issues/3955) (open) |
| ELITEA-1938 | Test Settings: clear the results | TMS OUTDATED: the clear icon is in the Results header | DIFFERS | No Results list and no clear button | [#3955](https://github.com/elitea-ng/elitea-platform/issues/3955) (open) |
| ELITEA-1939 | Test Settings: fullscreen mode | TMS OUTDATED: no fullscreen button, the Test view is a full page | SAME | none | none |
| ELITEA-1940 | Test Settings: view run history | TMS OUTDATED: Run History is a page, not a drawer | DIFFERS | After a successful test run Run history shows "No runs yet" | [#3955](https://github.com/elitea-ng/elitea-platform/issues/3955) (open) |
| ELITEA-0727 | Tool execution timeout configurable and enforced | PARTLY RUN: Timeout persists; Timeout 1 stops the run; no validation of 0 / negative / large values (TMS outdated); per-tool override not present | SAME | none for the part run | none |

#### J5 — Bugs and existing issues
- Filed from this journey: [#3955](https://github.com/elitea-ng/elitea-platform/issues/3955) (open).
- Related closed issue: [#2124](https://github.com/elitea-ng/elitea-platform/issues/2124) (closed).
