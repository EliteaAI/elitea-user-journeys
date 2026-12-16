# mcp: user journeys

One file per journey (`UJ-MCP-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = every bug of elitea-ng/elitea-platform that names the journey, open first, with its status (open · closed · closed, but reproduced = the journey failed again after the close) ([all](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-MCP-001](UJ-MCP-001-connect-remote-mcp.md) | Connect a remote MCP server and load its tools | 1 | WORKS | KNOWN | 2026-12-16 07:25 UTC · factory · round | [spec](../../specs/mcp/journeys/UJ-MCP-001-connect-remote-mcp.js) | [evidence](../../evidence/mcp/UJ-MCP-001.md) | [history](../../history/mcp/UJ-MCP-001.md) | — |
| [UJ-MCP-002](UJ-MCP-002-prove-tool-test-settings.md) | Prove a tool in Test settings | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-16 07:37 UTC · factory · round | [spec](../../specs/mcp/journeys/UJ-MCP-002-prove-tool-test-settings.js) | [evidence](../../evidence/mcp/UJ-MCP-002.md) | [history](../../history/mcp/UJ-MCP-002.md) | — |
| [UJ-MCP-004](UJ-MCP-004-edit-and-discard.md) | Edit a remote MCP and discard changes | 1 | WORKS. Minor deviations from TMS | Corresponds to Old app | 2026-12-16 08:08 UTC · factory · round | [spec](../../specs/mcp/journeys/UJ-MCP-004-edit-and-discard.js) | [evidence](../../evidence/mcp/UJ-MCP-004.md) | [history](../../history/mcp/UJ-MCP-004.md) | — |
| [UJ-MCP-006](UJ-MCP-006-agent-uses-remote-mcp.md) | Give an agent the tools of a remote MCP | 1 | WORKS | Corresponds to Old app | 2026-12-16 08:42 UTC · factory · round | [spec](../../specs/mcp/journeys/UJ-MCP-006-agent-uses-remote-mcp.js) | [evidence](../../evidence/mcp/UJ-MCP-006.md) | [history](../../history/mcp/UJ-MCP-006.md) | — |
| [UJ-MCP-003](UJ-MCP-003-configure-every-field.md) | Configure every field and get validation on missing input | 2 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-16 07:55 UTC · factory · round | [spec](../../specs/mcp/journeys/UJ-MCP-003-configure-every-field.js) | [evidence](../../evidence/mcp/UJ-MCP-003.md) | [history](../../history/mcp/UJ-MCP-003.md) | — |
| [UJ-MCP-005](UJ-MCP-005-recover-unreachable-server.md) | Recover from an unreachable server | 2 | WORKS | Corresponds to Old app | 2026-12-16 08:15 UTC · factory · round | [spec](../../specs/mcp/journeys/UJ-MCP-005-recover-unreachable-server.js) | [evidence](../../evidence/mcp/UJ-MCP-005.md) | [history](../../history/mcp/UJ-MCP-005.md) | — |
| [UJ-MCP-007](UJ-MCP-007-pipeline-mcp-node.md) | Call a remote MCP from a pipeline MCP node | 2 | WORKS | FAIL | 2026-12-16 09:06 UTC · factory · round | [spec](../../specs/mcp/journeys/UJ-MCP-007-pipeline-mcp-node.js) | [evidence](../../evidence/mcp/UJ-MCP-007.md) | [history](../../history/mcp/UJ-MCP-007.md) | — |

## Why these journeys (round 2026-12-15, factory)

Plan approved on issue #159 (7 journeys, one per session). Env: https://demo.elitea.ai. Built so far: J1–J6.

| # | ID | Journey | Priority | Status |
|---|---|---|---|---|
| J1 | UJ-MCP-001 | Connect a remote MCP server and load its tools | 1 | built |
| J2 | UJ-MCP-002 | Prove a tool in Test settings | 1 | built |
| J3 | UJ-MCP-003 | Configure every field and get validation on missing input | 2 | built |
| J4 | UJ-MCP-004 | Edit a remote MCP and discard changes | 1 | built |
| J5 | UJ-MCP-005 | Recover from an unreachable server | 2 | built |
| J6 | UJ-MCP-006 | Give an agent the tools of a remote MCP | 1 | built |
| J7 | UJ-MCP-007 | Call a remote MCP from a pipeline MCP node | 2 | planned |
