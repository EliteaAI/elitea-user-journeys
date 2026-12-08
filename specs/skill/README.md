# skill: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-01 (aliaksandr-valadzko) on
https://demo.elitea.ai project 15.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/skill/`](../../journeys/skill/) |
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
   ./run.sh UJ-SKILL-001   # → evidence/UJ-SKILL-001-<VERDICT>.webm, UJ-SKILL-001-<step>.png, UJ-SKILL-001.json
   ```
   Another env or project: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh <ID>`.

Each spec creates its own run-stamped fixtures in step 0. Verdicts: PASS · KNOWN (only checks tagged with a known
defect failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN. A fixed defect prints `known Dn: not reproduced`.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-SKILL-001](../../journeys/skill/UJ-SKILL-001-author-prove.md) | Author & prove a skill | 1 | [`UJ-SKILL-001-author-prove.js`](journeys/UJ-SKILL-001-author-prove.js) | `./run.sh UJ-SKILL-001` | [evidence](../../evidence/skill/UJ-SKILL-001.md) |
| [UJ-SKILL-002](../../journeys/skill/UJ-SKILL-002-reuse-agents.md) | Reuse across agents, single source of truth | 1 | [`UJ-SKILL-002-reuse-agents.js`](journeys/UJ-SKILL-002-reuse-agents.js) | `./run.sh UJ-SKILL-002` | [evidence](../../evidence/skill/UJ-SKILL-002.md) |
| [UJ-SKILL-003](../../journeys/skill/UJ-SKILL-003-versions.md) | Evolve safely with versions | 1 | [`UJ-SKILL-003-versions.js`](journeys/UJ-SKILL-003-versions.js) | `./run.sh UJ-SKILL-003` | [evidence](../../evidence/skill/UJ-SKILL-003.md) |
| [UJ-SKILL-004](../../journeys/skill/UJ-SKILL-004-model-chat-skill.md) | Use a skill in chat without an agent | 1 | [`UJ-SKILL-004-model-chat-skill.js`](journeys/UJ-SKILL-004-model-chat-skill.js) | `./run.sh UJ-SKILL-004` | [evidence](../../evidence/skill/UJ-SKILL-004.md) |
| [UJ-SKILL-005](../../journeys/skill/UJ-SKILL-005-share.md) | Share & distribute | 1 | [`UJ-SKILL-005-share.js`](journeys/UJ-SKILL-005-share.js) | `./run.sh UJ-SKILL-005` | [evidence](../../evidence/skill/UJ-SKILL-005.md) |
| [UJ-SKILL-009](../../journeys/skill/UJ-SKILL-009-organize-library.md) | Find and organize a growing skill library | 2 | [`UJ-SKILL-009-organize-library.js`](journeys/UJ-SKILL-009-organize-library.js) | `./run.sh UJ-SKILL-009` | [evidence](../../evidence/skill/UJ-SKILL-009.md) |
| [UJ-SKILL-006](../../journeys/skill/UJ-SKILL-006-catalog-run.md) | Run a Catalog skill and keep talking | 1 | [`UJ-SKILL-006-catalog-run.js`](journeys/UJ-SKILL-006-catalog-run.js) | `./run.sh UJ-SKILL-006` | [evidence](../../evidence/skill/UJ-SKILL-006.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-j3-v2-pinned-api.js`](controls/ctrl-j3-v2-pinned-api.js) | `./run.sh ctrl-j3-v2-pinned-api` |
| [`ctrl-j6-tilde.js`](controls/ctrl-j6-tilde.js) | `./run.sh ctrl-j6-tilde` |
| [`ctrl-d2-project-pin.js`](controls/ctrl-d2-project-pin.js) | `./run.sh ctrl-d2-project-pin` |
| [`ctrl-d3-short-desc.js`](controls/ctrl-d3-short-desc.js) | `./run.sh ctrl-d3-short-desc` |
