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
   ./run.sh <ID>   # → evidence/<ID>-<VERDICT>.webm, <ID>-<step>.png, <ID>.json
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
| [UJ-AGENT-010](../../journeys/agent/UJ-AGENT-010-attachments.md) | Let the agent work on my files: switch attachments on, get an answer about the file, regenerate, switch off | 1 | [`UJ-AGENT-010-attachments.js`](journeys/UJ-AGENT-010-attachments.js) | `./run.sh UJ-AGENT-010` | [evidence](../../evidence/agent/UJ-AGENT-010.md) |
| [UJ-AGENT-011](../../journeys/agent/UJ-AGENT-011-viewer-agent.md) | Use a teammate's agent as a Viewer: read it, switch versions, chat — never change it | 1 | [`UJ-AGENT-011-viewer-agent.js`](journeys/UJ-AGENT-011-viewer-agent.js) | `./run.sh UJ-AGENT-011` | [evidence](../../evidence/agent/UJ-AGENT-011.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-viewer-owner.js`](controls/ctrl-viewer-owner.js) | `./run.sh ctrl-viewer-owner` |
