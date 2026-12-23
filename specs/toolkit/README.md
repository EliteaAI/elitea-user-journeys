# toolkit: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-11 (SamvelSimonyan) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/toolkit/`](../../journeys/toolkit/) |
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
   ./run.sh UJ-TOOLKIT-001   # → evidence/UJ-TOOLKIT-001-<VERDICT>.webm, UJ-TOOLKIT-001-<step>.png, UJ-TOOLKIT-001.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/toolkit/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-TOOLKIT-001](../../journeys/toolkit/UJ-TOOLKIT-001-connect-once.md) | Connect a system once: a GitHub toolkit with its credential, tools, save, reopen | 1 | [`UJ-TOOLKIT-001-connect-once.js`](journeys/UJ-TOOLKIT-001-connect-once.js) | `./run.sh UJ-TOOLKIT-001` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-001.md) |
| [UJ-TOOLKIT-002](../../journeys/toolkit/UJ-TOOLKIT-002-prove-tool.md) | Prove a tool works before anyone relies on it: test a read tool, copy the result, find the run in history | 1 | [`UJ-TOOLKIT-002-prove-tool.js`](journeys/UJ-TOOLKIT-002-prove-tool.js) | `./run.sh UJ-TOOLKIT-002` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-002.md) |
| [UJ-TOOLKIT-003](../../journeys/toolkit/UJ-TOOLKIT-003-agent-chat.md) | Give an agent the toolkit and get real data in chat | 1 | [`UJ-TOOLKIT-003-agent-chat.js`](journeys/UJ-TOOLKIT-003-agent-chat.js) | `./run.sh UJ-TOOLKIT-003` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-003.md) |
| [UJ-TOOLKIT-004](../../journeys/toolkit/UJ-TOOLKIT-004-chat-toolkit.md) | Use a toolkit in chat without an agent | 1 | [`UJ-TOOLKIT-004-chat-toolkit.js`](journeys/UJ-TOOLKIT-004-chat-toolkit.js) | `./run.sh UJ-TOOLKIT-004` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-004.md) |
| [UJ-TOOLKIT-005](../../journeys/toolkit/UJ-TOOLKIT-005-least-privilege.md) | Give least privilege: tool groups, search, save; the agent can't use a tool that is off | 1 | [`UJ-TOOLKIT-005-least-privilege.js`](journeys/UJ-TOOLKIT-005-least-privilege.js) | `./run.sh UJ-TOOLKIT-005` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-005.md) |
| [UJ-TOOLKIT-006](../../journeys/toolkit/UJ-TOOLKIT-006-sensitive-writes.md) | Write tools ask before they change a real system | 1 | [`UJ-TOOLKIT-006-sensitive-writes.js`](journeys/UJ-TOOLKIT-006-sensitive-writes.js) | `ENV_FILE=<.env> ./UJ-TOOLKIT-006.sh` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-006.md) |
| [UJ-TOOLKIT-007](../../journeys/toolkit/UJ-TOOLKIT-007-index-reindex.md) | Turn a toolkit's data into an index and keep it fresh | 1 | [`UJ-TOOLKIT-007-index-reindex.js`](journeys/UJ-TOOLKIT-007-index-reindex.js) | `./run.sh UJ-TOOLKIT-007` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-007.md) |
| [UJ-TOOLKIT-008](../../journeys/toolkit/UJ-TOOLKIT-008-index-search.md) | Find answers in the indexed data, from tools and from an agent | 1 | [`UJ-TOOLKIT-008-index-search.js`](journeys/UJ-TOOLKIT-008-index-search.js) | `./run.sh UJ-TOOLKIT-008` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-008.md) |
| [UJ-TOOLKIT-009](../../journeys/toolkit/UJ-TOOLKIT-009-broken-credential.md) | Notice and fix a broken credential | 2 | [`UJ-TOOLKIT-009-broken-credential.js`](journeys/UJ-TOOLKIT-009-broken-credential.js) | `./run.sh UJ-TOOLKIT-009` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-009.md) |
| [UJ-TOOLKIT-010](../../journeys/toolkit/UJ-TOOLKIT-010-pipeline-toolkit.md) | Automate with a toolkit in a pipeline | 2 | [`UJ-TOOLKIT-010-pipeline-toolkit.js`](journeys/UJ-TOOLKIT-010-pipeline-toolkit.js) | `./run.sh UJ-TOOLKIT-010` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-010.md) |
| [UJ-TOOLKIT-011](../../journeys/toolkit/UJ-TOOLKIT-011-basic-sweep.md) | Basic sweep of other toolkit types | 3 | [`UJ-TOOLKIT-011-basic-sweep.js`](journeys/UJ-TOOLKIT-011-basic-sweep.js) | `./run.sh UJ-TOOLKIT-011` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-011.md) |
| [UJ-TOOLKIT-012](../../journeys/toolkit/UJ-TOOLKIT-012-toolkit-name-required.md) | Create a toolkit: the form refuses a missing Toolkit Name | 2 | [`UJ-TOOLKIT-012-toolkit-name-required.js`](journeys/UJ-TOOLKIT-012-toolkit-name-required.js) | `./run.sh UJ-TOOLKIT-012` | [evidence](../../evidence/toolkit/UJ-TOOLKIT-012.md) |
