# fork: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-28 (maryna-apanasik) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/fork/`](../../journeys/fork/) |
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
   RUN_PID=<your project> harness/envcheck.sh      # env up, session logged in, project reachable
   ./run.sh check                                   # syntax gate
   RUN_PID=<your project> ./run.sh UJ-FORK-008      # → evidence/UJ-FORK-008-<VERDICT>.webm, UJ-FORK-008-<step>.png, UJ-FORK-008.json
   ```
   Another env or project: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh <ID>`. A second project as the fork target:
   `SPEC_VARS="TARGET:'<project name>',TARGET_PID:'<id>'"`.

## Journeys

| ID | Journey | Priority | Spec | Run | Evidence |
|---|---|---|---|---|---|
| [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) | What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar | 2 | [`UJ-FORK-008-fork-keeps-settings.js`](journeys/UJ-FORK-008-fork-keeps-settings.js) | `./run.sh UJ-FORK-008` | [evidence](../../evidence/fork/UJ-FORK-008.md) |
