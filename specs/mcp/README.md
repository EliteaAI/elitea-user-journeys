# mcp: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-15 (factory) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/mcp/`](../../journeys/mcp/) |
| `controls/ctrl-*.js` | control runs that isolate a defect (not journeys) |
| `harness/lib/` | spec helpers (`_helpers.js` core, `_ng.js` NG UI), prepended to every spec by `run.sh` |
| `harness/envcheck.sh`, `harness/api.sh`, `harness/pw` | env/login probe · `/api/v2` fetch inside the logged-in page · playwright-cli on the session |
| `run.sh` | the runner: `check`, `<ID>…`, `ctrl-<x>`, `list` |
| `round.env` | target env: `BASE`, `PW_SESSION`; no project: run with your own private project, `RUN_PID=<id>` |

## Re-run a journey

1. Have playwright-cli: `npx @playwright/cli --version` (0.1.25 or later).
2. Open the browser session and log in **yourself** (the specs never type credentials):
   `npx @playwright/cli -s=demo open https://demo.elitea.ai --persistent --headed --browser=chrome`
3. From this folder:
   ```bash
   harness/envcheck.sh      # env up, session logged in, project reachable
   ./run.sh check           # syntax gate
   ./run.sh UJ-MCP-001   # → evidence/UJ-MCP-001-<VERDICT>.webm, UJ-MCP-001-<step>.png, UJ-MCP-001.json
   ```
   Give your own private project every time (there is no default): `RUN_PID=<id> ./run.sh <ID>`.
   Another env: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh <ID>`.

Each spec creates its own run-stamped fixtures in step 0. Verdicts: PASS · KNOWN (only checks tagged with a known
defect failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN · DRIFT (a locator/navigation broke before any check of
its step ran: heal with the `heal-journey-spec` skill) · UNAPPROVED (the spec's checks differ from `.baseline/`: run
refused until the area owner approves). A fixed defect prints `known Dn: not reproduced`.

## Publish a re-run

A re-run (regression check, or retest after a fix) can be published by anyone, not only the round's QA. From the
`elitea-ng` skills folder (`.claude/skills/elitea-ng/`), with `QA_ID` in `~/.config/elitea-ng/env`:

```bash
python3 _shared/scripts/publish.py --rerun <this folder> [--reason regression|retest] [--note "…"] --dry-run
python3 _shared/scripts/publish.py --rerun <this folder> [--reason retest]       # after looking at the screenshots
```

It publishes only the journeys whose `evidence/<ID>.json` has a new run stamp (ENV/LOGIN runs are skipped), through a
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/mcp/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

**Lessons of the re-run** (pod or laptop, the same way): before publishing, put this session's friction in
`LESSONS.md` here, the 7-column table of a round report's §Skill feedback
(`| # | Skill / step | What happened | Cost | Type | Change → file | Status |`, rows `F1`, `F2`…; nothing → no file).
It becomes the re-run report's §Skill feedback (the single `none` row without it); the `consolidate-lessons` skill
takes it into the skills' shared memory from there. `LESSONS.md` is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-MCP-001](../../journeys/mcp/UJ-MCP-001-connect-remote-mcp.md) | Connect a remote MCP server and load its tools | 1 | [`UJ-MCP-001-connect-remote-mcp.js`](journeys/UJ-MCP-001-connect-remote-mcp.js) | `./run.sh UJ-MCP-001` | [evidence](../../evidence/mcp/UJ-MCP-001.md) |
| [UJ-MCP-002](../../journeys/mcp/UJ-MCP-002-prove-tool-test-settings.md) | Prove a tool in Test settings | 1 | [`UJ-MCP-002-prove-tool-test-settings.js`](journeys/UJ-MCP-002-prove-tool-test-settings.js) | `./run.sh UJ-MCP-002` | [evidence](../../evidence/mcp/UJ-MCP-002.md) |
| [UJ-MCP-003](../../journeys/mcp/UJ-MCP-003-configure-every-field.md) | Configure every field and get validation on missing input | 2 | [`UJ-MCP-003-configure-every-field.js`](journeys/UJ-MCP-003-configure-every-field.js) | `./run.sh UJ-MCP-003` | [evidence](../../evidence/mcp/UJ-MCP-003.md) |
| [UJ-MCP-004](../../journeys/mcp/UJ-MCP-004-edit-and-discard.md) | Edit a remote MCP and discard changes | 1 | [`UJ-MCP-004-edit-and-discard.js`](journeys/UJ-MCP-004-edit-and-discard.js) | `./run.sh UJ-MCP-004` | [evidence](../../evidence/mcp/UJ-MCP-004.md) |
| [UJ-MCP-005](../../journeys/mcp/UJ-MCP-005-recover-unreachable-server.md) | Recover from an unreachable server | 2 | [`UJ-MCP-005-recover-unreachable-server.js`](journeys/UJ-MCP-005-recover-unreachable-server.js) | `./run.sh UJ-MCP-005` | [evidence](../../evidence/mcp/UJ-MCP-005.md) |
| [UJ-MCP-006](../../journeys/mcp/UJ-MCP-006-agent-uses-remote-mcp.md) | Give an agent the tools of a remote MCP | 1 | [`UJ-MCP-006-agent-uses-remote-mcp.js`](journeys/UJ-MCP-006-agent-uses-remote-mcp.js) | `./run.sh UJ-MCP-006` | [evidence](../../evidence/mcp/UJ-MCP-006.md) |
| [UJ-MCP-007](../../journeys/mcp/UJ-MCP-007-pipeline-mcp-node.md) | Call a remote MCP from a pipeline MCP node | 2 | [`UJ-MCP-007-pipeline-mcp-node.js`](journeys/UJ-MCP-007-pipeline-mcp-node.js) | `./run.sh UJ-MCP-007` | [evidence](../../evidence/mcp/UJ-MCP-007.md) |
