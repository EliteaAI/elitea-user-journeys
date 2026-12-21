# mcp: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-15 (bhargavipatel22) on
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
| [UJ-MCP-001](../../journeys/mcp/UJ-MCP-001-create-remote-mcp-minimal.md) | Create a Remote MCP with only the required fields and see it in the list | 1 | [`UJ-MCP-001-create-remote-mcp-minimal.js`](journeys/UJ-MCP-001-create-remote-mcp-minimal.js) | `./run.sh UJ-MCP-001` | [evidence](../../evidence/mcp/UJ-MCP-001.md) |
| [UJ-MCP-002](../../journeys/mcp/UJ-MCP-002-configure-remote-mcp-fully.md) | Configure a Remote MCP fully: authentication, secret, headers, TLS, caching, timeout, TTL, tool description length | 1 | [`UJ-MCP-002-configure-remote-mcp-fully.js`](journeys/UJ-MCP-002-configure-remote-mcp-fully.js) | `./run.sh UJ-MCP-002` | [evidence](../../evidence/mcp/UJ-MCP-002.md) |
| [UJ-MCP-003](../../journeys/mcp/UJ-MCP-003-edit-remote-mcp.md) | Edit a saved Remote MCP and save or discard the changes | 1 | [`UJ-MCP-003-edit-remote-mcp.js`](journeys/UJ-MCP-003-edit-remote-mcp.js) | `./run.sh UJ-MCP-003` | [evidence](../../evidence/mcp/UJ-MCP-003.md) |
| [UJ-MCP-004](../../journeys/mcp/UJ-MCP-004-connect-discover-tools.md) | Connect to the server and discover its tools | 1 | [`UJ-MCP-004-connect-discover-tools.js`](journeys/UJ-MCP-004-connect-discover-tools.js) | `./run.sh UJ-MCP-004` | [evidence](../../evidence/mcp/UJ-MCP-004.md) |
| [UJ-MCP-005](../../journeys/mcp/UJ-MCP-005-test-tool-run-history.md) | Try a tool from the Test panel and read the run history | 1 | [`UJ-MCP-005-test-tool-run-history.js`](journeys/UJ-MCP-005-test-tool-run-history.js) | `./run.sh UJ-MCP-005` | [evidence](../../evidence/mcp/UJ-MCP-005.md) |
| [UJ-MCP-006](../../journeys/mcp/UJ-MCP-006-find-mcp-in-list.md) | Find an MCP in a busy list: search, type filter, card / table view, pin | 2 | [`UJ-MCP-006-find-mcp-in-list.js`](journeys/UJ-MCP-006-find-mcp-in-list.js) | `./run.sh UJ-MCP-006` | [evidence](../../evidence/mcp/UJ-MCP-006.md) |
| [UJ-MCP-007](../../journeys/mcp/UJ-MCP-007-organise-remove-mcps.md) | Organise and remove MCPs: copy link, pin, delete, folders | 2 | [`UJ-MCP-007-organise-remove-mcps.js`](journeys/UJ-MCP-007-organise-remove-mcps.js) | `./run.sh UJ-MCP-007` | [evidence](../../evidence/mcp/UJ-MCP-007.md) |
| [UJ-MCP-008](../../journeys/mcp/UJ-MCP-008-use-mcp-in-agent-and-chat.md) | Use an MCP in an agent and in chat | 1 | [`UJ-MCP-008-use-mcp-in-agent-and-chat.js`](journeys/UJ-MCP-008-use-mcp-in-agent-and-chat.js) | `./run.sh UJ-MCP-008` | [evidence](../../evidence/mcp/UJ-MCP-008.md) |
| [UJ-MCP-009](../../journeys/mcp/UJ-MCP-009-authorize-mcp-names-toolkit.md) | An agent asks me to authorize an MCP and names the right toolkit | 1 | [`UJ-MCP-009-authorize-mcp-names-toolkit.js`](journeys/UJ-MCP-009-authorize-mcp-names-toolkit.js) | `./run.sh UJ-MCP-009` | [evidence](../../evidence/mcp/UJ-MCP-009.md) |
| [UJ-MCP-010](../../journeys/mcp/UJ-MCP-010-mcp-login-logout-oauth.md) | Log in and out of an OAuth MCP from its page; the status stays accurate | 1 | [`UJ-MCP-010-mcp-login-logout-oauth.js`](journeys/UJ-MCP-010-mcp-login-logout-oauth.js) | `./run.sh UJ-MCP-010` | [evidence](../../evidence/mcp/UJ-MCP-010.md) |
| [UJ-MCP-011](../../journeys/mcp/UJ-MCP-011-mcp-logout-chat-agent.md) | Log out of an MCP from chat or agent chat without breaking other toolkits or the conversation | 1 | [`UJ-MCP-011-mcp-logout-chat-agent.js`](journeys/UJ-MCP-011-mcp-logout-chat-agent.js) | `./run.sh UJ-MCP-011` | [evidence](../../evidence/mcp/UJ-MCP-011.md) |
| [UJ-MCP-012](../../journeys/mcp/UJ-MCP-012-add-mcp-node-to-pipeline.md) | Add an MCP node to a pipeline: MCP, tool, input mapping, change tool, run | 1 | [`UJ-MCP-012-add-mcp-node-to-pipeline.js`](journeys/UJ-MCP-012-add-mcp-node-to-pipeline.js) | `./run.sh UJ-MCP-012` | [evidence](../../evidence/mcp/UJ-MCP-012.md) |
| [UJ-MCP-013](../../journeys/mcp/UJ-MCP-013-pipeline-authorize-mcp-names-toolkit.md) | A pipeline run asks me to authorize an MCP and names it | 1 | [`UJ-MCP-013-pipeline-authorize-mcp-names-toolkit.js`](journeys/UJ-MCP-013-pipeline-authorize-mcp-names-toolkit.js) | `./run.sh UJ-MCP-013` | [evidence](../../evidence/mcp/UJ-MCP-013.md) |
| [UJ-MCP-014](../../journeys/mcp/UJ-MCP-014-edit-instructions-safe-patch.md) | Edit an agent's instructions from chat through the safe-patch tool | 1 | [`UJ-MCP-014-edit-instructions-safe-patch.js`](journeys/UJ-MCP-014-edit-instructions-safe-patch.js) | `./run.sh UJ-MCP-014` | [evidence](../../evidence/mcp/UJ-MCP-014.md) |
| [UJ-MCP-015](../../journeys/mcp/UJ-MCP-015-internal-mcp-update-version.md) | Update an agent version through the internal MCP with its guarantees: backup, refusal of instruction edits, tags | 2 | [`UJ-MCP-015-internal-mcp-update-version.js`](journeys/UJ-MCP-015-internal-mcp-update-version.js) | `./run.sh UJ-MCP-015` | [evidence](../../evidence/mcp/UJ-MCP-015.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-j13-llm-pipeline.js`](controls/ctrl-j13-llm-pipeline.js) | `./run.sh ctrl-j13-llm-pipeline` |
| [`ctrl-j13-noauth-mcp-node.js`](controls/ctrl-j13-noauth-mcp-node.js) | `./run.sh ctrl-j13-noauth-mcp-node` |
