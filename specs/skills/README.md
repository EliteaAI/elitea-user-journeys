# skills (new app): journey repro specs

Each `specs/jN-*.js` file replays one user journey from `JOURNEYS.md` in the new Elitea app, through playwright-cli.
`REPORT.md` holds the verdicts and defects of the round that wrote the specs (2026-12-01, aliaksandr-valadzko, https://demo.elitea.ai project 15).

## Re-run a case

1. Have playwright-cli: `npx @playwright/cli --version` (0.1.25 or later).
2. Open the browser session and log in **yourself**. The specs never type credentials.
   ```bash
   npx @playwright/cli -s=demo open https://demo.elitea.ai --persistent --headed --browser=chrome
   ```
3. Run it from this folder:
   ```bash
   ./envcheck.sh          # env up, session logged in, project reachable
   ./run.sh check         # syntax gate
   ./run.sh 4             # replay journey 4 → evidence/j4-<VERDICT>.webm, j4-<step>.png, j4.json
   ```
   For another env or project: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 4`. That session must be logged in there.

Each spec creates its own fixtures in step 0, with names ending in the run stamp, so a run never depends on an
earlier one. A spec's header lists what the project must already have (for example a chat model).

## Read the result

| Verdict | Meaning |
|---------|---------|
| PASS | the journey works as JOURNEYS.md expects |
| KNOWN | only checks tagged with a known defect failed (`[Dn]` in the output): that defect still reproduces |
| FAIL | something else broke: open the PNG of the failing step, then the video |
| ENV | the env was down or unstable; nothing was judged |
| LOGIN | the session is logged out; log in and re-run |

Once a defect is fixed, the output line `known Dn: not reproduced` shows it.

## Journeys

| N | Spec | Journey | Last verdict | Known defects |
|---|------|---------|--------------|---------------|
| 1 | `specs/j1-author-prove.js` | Author & prove a skill | KNOWN | D1, D2 |
| 2 | `specs/j2-reuse-agents.js` | Reuse across agents | PASS | — |
| 3 | `specs/j3-versions.js` | Evolve with versions | KNOWN | D3 |
| 4 | `specs/j4-model-chat-skill.js` | Skill in a model chat | PASS | — |
| 5 | `specs/j5-share.js` | Export/import/publish/Marketplace | PASS | — |
| ctrl | `specs/ctrl-j3-v2-pinned-api.js` (`./run.sh ctrl-j3-v2-pinned-api`) | D3 control: v2 pinned over the API | needs agent 28 | — |
