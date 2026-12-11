# agent: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-11 (AksanaBakovets) on
https://demo.elitea.ai project 18.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/agent/`](../../journeys/agent/) |
| `controls/ctrl-*.js` | control runs that isolate a defect (not journeys) |
| `harness/lib/` | spec helpers (`_helpers.js` core, `_ng.js` NG UI), prepended to every spec by `run.sh` |
| `harness/envcheck.sh`, `harness/api.sh`, `harness/pw` | env/login probe · `/api/v2` fetch inside the logged-in page · playwright-cli on the session |
| `run.sh` | the runner: `check`, `<ID>…`, `ctrl-<x>`, `list` |
| `round.env` | target env: `BASE`, `PID`, `PW_SESSION` |

## Re-run a journey

1. Have playwright-cli: `npx @playwright/cli --version` (0.1.25 or later).
2. Open the browser session and log in **yourself** (the specs never type credentials):
   `npx @playwright/cli -s=demo open https://demo.elitea.ai --persistent --headed --browser=chrome`
3. From this folder:
   ```bash
   harness/envcheck.sh      # env up, session logged in, project reachable
   ./run.sh check           # syntax gate
   ./run.sh UJ-AGENT-012   # → evidence/UJ-AGENT-012-<VERDICT>.webm, UJ-AGENT-012-<step>.png, UJ-AGENT-012.json
   ```
   Another env or project: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh <ID>`.

Each spec creates its own run-stamped fixtures in step 0. Verdicts: PASS · KNOWN (only checks tagged with a known
defect failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN. A fixed defect prints `known Dn: not reproduced`.

## Publish a re-run

A re-run (regression check, or retest after a fix) can be published by anyone, not only the round's QA. From the
`elitea-ng` skills folder (`.claude/skills/elitea-ng/`), with `QA_ID` in `~/.config/elitea-ng/env`:

```bash
python3 _shared/scripts/publish.py --rerun <this folder> [--reason regression|retest] [--note "…"] --dry-run
python3 _shared/scripts/publish.py --rerun <this folder> [--reason retest]       # after looking at the screenshots
```

It publishes only the journeys whose `evidence/<ID>.json` has a new run stamp (ENV/LOGIN runs are skipped), through a
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/agent/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-AGENT-012](../../journeys/agent/UJ-AGENT-012-safe-publish.md) | Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog | 1 | [`UJ-AGENT-012-safe-publish.js`](journeys/UJ-AGENT-012-safe-publish.js) | `./run.sh UJ-AGENT-012` | [evidence](../../evidence/agent/UJ-AGENT-012.md) |
| [UJ-AGENT-013](../../journeys/agent/UJ-AGENT-013-welcome-starters.md) | Welcome first-time users: a welcome message and chat starters lead them into a working conversation | 1 | [`UJ-AGENT-013-welcome-starters.js`](journeys/UJ-AGENT-013-welcome-starters.js) | `./run.sh UJ-AGENT-013` | [evidence](../../evidence/agent/UJ-AGENT-013.md) |
| [UJ-AGENT-017](../../journeys/agent/UJ-AGENT-017-edit-agent-with-history.md) | Keep improving an agent people already chat with: save, version and switch without errors, keep its model | 1 | [`UJ-AGENT-017-edit-agent-with-history.js`](journeys/UJ-AGENT-017-edit-agent-with-history.js) | `./run.sh UJ-AGENT-017` | [evidence](../../evidence/agent/UJ-AGENT-017.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-j12-validator-instructions.js`](controls/ctrl-j12-validator-instructions.js) | `./run.sh ctrl-j12-validator-instructions` |
| [`ctrl-j17-first-send.js`](controls/ctrl-j17-first-send.js) | `./run.sh ctrl-j17-first-send` |
| [`ctrl-j17-model-switch-send.js`](controls/ctrl-j17-model-switch-send.js) | `./run.sh ctrl-j17-model-switch-send` |
| [`ctrl-j17-slow-create.js`](controls/ctrl-j17-slow-create.js) | `./run.sh ctrl-j17-slow-create` |
| [`ctrl-j17-switch-send.js`](controls/ctrl-j17-switch-send.js) | `./run.sh ctrl-j17-switch-send` |
