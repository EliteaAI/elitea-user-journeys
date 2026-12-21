# skill: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-09 (maryna-apanasik) on
https://demo.elitea.ai project 33.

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
   ./run.sh UJ-SKILL-013   # → evidence/UJ-SKILL-013-<VERDICT>.webm, UJ-SKILL-013-<step>.png, UJ-SKILL-013.json
   ./run.sh UJ-SKILL-011   # → evidence/UJ-SKILL-011-<VERDICT>.webm, UJ-SKILL-011-<step>.png, UJ-SKILL-011.json
   ./run.sh UJ-SKILL-010   # → evidence/UJ-SKILL-010-<VERDICT>.webm, UJ-SKILL-010-<step>.png, UJ-SKILL-010.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/skill/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-SKILL-001](../../journeys/skill/UJ-SKILL-001-author-prove.md) | Author & prove a skill | 1 | [`UJ-SKILL-001-author-prove.js`](journeys/UJ-SKILL-001-author-prove.js) | `./run.sh UJ-SKILL-001` | [evidence](../../evidence/skill/UJ-SKILL-001.md) |
| [UJ-SKILL-002](../../journeys/skill/UJ-SKILL-002-reuse-agents.md) | Reuse across agents, single source of truth | 1 | [`UJ-SKILL-002-reuse-agents.js`](journeys/UJ-SKILL-002-reuse-agents.js) | `./run.sh UJ-SKILL-002` | [evidence](../../evidence/skill/UJ-SKILL-002.md) |
| [UJ-SKILL-003](../../journeys/skill/UJ-SKILL-003-versions.md) | Evolve safely with versions | 1 | [`UJ-SKILL-003-versions.js`](journeys/UJ-SKILL-003-versions.js) | `./run.sh UJ-SKILL-003` | [evidence](../../evidence/skill/UJ-SKILL-003.md) |
| [UJ-SKILL-004](../../journeys/skill/UJ-SKILL-004-model-chat-skill.md) | Use a skill in chat without an agent | 1 | [`UJ-SKILL-004-model-chat-skill.js`](journeys/UJ-SKILL-004-model-chat-skill.js) | `./run.sh UJ-SKILL-004` | [evidence](../../evidence/skill/UJ-SKILL-004.md) |
| [UJ-SKILL-005](../../journeys/skill/UJ-SKILL-005-share.md) | Share & distribute | 1 | [`UJ-SKILL-005-share.js`](journeys/UJ-SKILL-005-share.js) | `./run.sh UJ-SKILL-005` | [evidence](../../evidence/skill/UJ-SKILL-005.md) |
| [UJ-SKILL-006](../../journeys/skill/UJ-SKILL-006-catalog-run.md) | Run a Catalog skill and keep talking | 1 | [`UJ-SKILL-006-catalog-run.js`](journeys/UJ-SKILL-006-catalog-run.js) | `./run.sh UJ-SKILL-006` | [evidence](../../evidence/skill/UJ-SKILL-006.md) |
| [UJ-SKILL-007](../../journeys/skill/UJ-SKILL-007-look-back.md) | Look back at what a skill did | 1 | [`UJ-SKILL-007-look-back.js`](journeys/UJ-SKILL-007-look-back.js) | `./run.sh UJ-SKILL-007` | [evidence](../../evidence/skill/UJ-SKILL-007.md) |
| [UJ-SKILL-008](../../journeys/skill/UJ-SKILL-008-build-with-ai.md) | Build a skill with AI and improve it with Edit with AI | 1 | [`UJ-SKILL-008-build-with-ai.js`](journeys/UJ-SKILL-008-build-with-ai.js) | `./run.sh UJ-SKILL-008` | [evidence](../../evidence/skill/UJ-SKILL-008.md) |
| [UJ-SKILL-009](../../journeys/skill/UJ-SKILL-009-organize-library.md) | Find and organize a growing skill library | 2 | [`UJ-SKILL-009-organize-library.js`](journeys/UJ-SKILL-009-organize-library.js) | `./run.sh UJ-SKILL-009` | [evidence](../../evidence/skill/UJ-SKILL-009.md) |
| [UJ-SKILL-010](../../journeys/skill/UJ-SKILL-010-skill-files.md) | Give a skill supporting files and a script | 1 | [`UJ-SKILL-010-skill-files.js`](journeys/UJ-SKILL-010-skill-files.js) | `./run.sh UJ-SKILL-010` | [evidence](../../evidence/skill/UJ-SKILL-010.md) |
| [UJ-SKILL-011](../../journeys/skill/UJ-SKILL-011-run-settings.md) | Tune how a skill runs | 1 | [`UJ-SKILL-011-run-settings.js`](journeys/UJ-SKILL-011-run-settings.js) | `./run.sh UJ-SKILL-011` | [evidence](../../evidence/skill/UJ-SKILL-011.md) |
| [UJ-SKILL-012](../../journeys/skill/UJ-SKILL-012-invocation-keys.md) | Decide who may invoke a skill | 2 | [`UJ-SKILL-012-invocation-keys.js`](journeys/UJ-SKILL-012-invocation-keys.js) | `./run.sh UJ-SKILL-012` | [evidence](../../evidence/skill/UJ-SKILL-012.md) |
| [UJ-SKILL-014](../../journeys/skill/UJ-SKILL-014-author-skill-md.md) | Author a skill as a SKILL.md | 2 | [`UJ-SKILL-014-author-skill-md.js`](journeys/UJ-SKILL-014-author-skill-md.js) | `./run.sh UJ-SKILL-014` | [evidence](../../evidence/skill/UJ-SKILL-014.md) |
| [UJ-SKILL-015](../../journeys/skill/UJ-SKILL-015-ship-agent-skills.md) | Ship an agent together with its skills | 2 | [`UJ-SKILL-015-ship-agent-skills.js`](journeys/UJ-SKILL-015-ship-agent-skills.js) | `./run.sh UJ-SKILL-015` | [evidence](../../evidence/skill/UJ-SKILL-015.md) |
| [UJ-SKILL-016](../../journeys/skill/UJ-SKILL-016-many-skills.md) | Equip an agent with many skills | 2 | [`UJ-SKILL-016-many-skills.js`](journeys/UJ-SKILL-016-many-skills.js) | `./run.sh UJ-SKILL-016` | [evidence](../../evidence/skill/UJ-SKILL-016.md) |
| [UJ-SKILL-017](../../journeys/skill/UJ-SKILL-017-skill-from-intent.md) | A skill picks itself up from intent | 2 | [`UJ-SKILL-017-skill-from-intent.js`](journeys/UJ-SKILL-017-skill-from-intent.js) | `./run.sh UJ-SKILL-017` | [evidence](../../evidence/skill/UJ-SKILL-017.md) |
| [UJ-SKILL-018](../../journeys/skill/UJ-SKILL-018-publish-safely.md) | Publish a skill safely | 3 | [`UJ-SKILL-018-publish-safely.js`](journeys/UJ-SKILL-018-publish-safely.js) | `./run.sh UJ-SKILL-018` | [evidence](../../evidence/skill/UJ-SKILL-018.md) |
| [UJ-SKILL-019](../../journeys/skill/UJ-SKILL-019-chat-template.md) | Start chats from a template with a skill | 3 | [`UJ-SKILL-019-chat-template.js`](journeys/UJ-SKILL-019-chat-template.js) | `./run.sh UJ-SKILL-019` | [evidence](../../evidence/skill/UJ-SKILL-019.md) |
   ./run.sh UJ-SKILL-017   # → evidence/UJ-SKILL-017-<VERDICT>.webm, UJ-SKILL-017-<step>.png, UJ-SKILL-017.json
   ./run.sh UJ-SKILL-016   # → evidence/UJ-SKILL-016-<VERDICT>.webm, UJ-SKILL-016-<step>.png, UJ-SKILL-016.json
   ./run.sh UJ-SKILL-015   # → evidence/UJ-SKILL-015-<VERDICT>.webm, UJ-SKILL-015-<step>.png, UJ-SKILL-015.json

## Controls

| Spec | Run |
|---|---|
| [`ctrl-d1-md-import.js`](controls/ctrl-d1-md-import.js) | `./run.sh ctrl-d1-md-import` |
| [`ctrl-d2-project-pin.js`](controls/ctrl-d2-project-pin.js) | `./run.sh ctrl-d2-project-pin` |
| [`ctrl-d3-short-desc.js`](controls/ctrl-d3-short-desc.js) | `./run.sh ctrl-d3-short-desc` |
| [`ctrl-d1.js`](controls/ctrl-d1.js) | `./run.sh ctrl-d1` |
| [`ctrl-j3-v2-pinned-api.js`](controls/ctrl-j3-v2-pinned-api.js) | `./run.sh ctrl-j3-v2-pinned-api` |
| [`ctrl-j6-tilde.js`](controls/ctrl-j6-tilde.js) | `./run.sh ctrl-j6-tilde` |
| [`ctrl-j7-tilde.js`](controls/ctrl-j7-tilde.js) | `./run.sh ctrl-j7-tilde` |
