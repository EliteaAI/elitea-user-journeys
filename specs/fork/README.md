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
| `round.env` | target env: `BASE`, `PW_SESSION`; no project: run with your own private project, `RUN_PID=<id>` |

## Re-run a journey

1. Have playwright-cli: `npx @playwright/cli --version` (0.1.25 or later).
2. Open the browser session and log in **yourself** (the specs never type credentials):
   `npx @playwright/cli -s=demo open https://demo.elitea.ai --persistent --headed --browser=chrome`
3. From this folder:
   ```bash
   harness/envcheck.sh      # env up, session logged in, project reachable
   ./run.sh check           # syntax gate
   ./run.sh UJ-FORK-001   # → evidence/UJ-FORK-001-<VERDICT>.webm, UJ-FORK-001-<step>.png, UJ-FORK-001.json
   ./run.sh UJ-FORK-003   # → evidence/UJ-FORK-003-<VERDICT>.webm, UJ-FORK-003-<step>.png, UJ-FORK-003.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/fork/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

**Lessons of the re-run** (pod or laptop, the same way): before publishing, put this session's friction in
`LESSONS.md` here, the 7-column table of a round report's §Skill feedback
(`| # | Skill / step | What happened | Cost | Type | Change → file | Status |`, rows `F1`, `F2`…; nothing → no file).
It becomes the re-run report's §Skill feedback (the single `none` row without it); the `consolidate-lessons` skill
takes it into the skills' shared memory from there. `LESSONS.md` is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-FORK-001](../../journeys/fork/UJ-FORK-001-fork-chosen-version-to-team.md) | Copy my agent's chosen version into a team project and keep working on it there | 1 | [`UJ-FORK-001-fork-chosen-version-to-team.js`](journeys/UJ-FORK-001-fork-chosen-version-to-team.js) | `./run.sh UJ-FORK-001` | [evidence](../../evidence/fork/UJ-FORK-001.md) |
| [UJ-FORK-002](../../journeys/fork/UJ-FORK-002-fork-published-agent.md) | Fork a published agent into my project and keep working on it as a fork | 1 | [`UJ-FORK-002-fork-published-agent.js`](journeys/UJ-FORK-002-fork-published-agent.js) | `./run.sh UJ-FORK-002` | [evidence](../../evidence/fork/UJ-FORK-002.md) |
| [UJ-FORK-003](../../journeys/fork/UJ-FORK-003-fork-viewer-role.md) | Fork and the Viewer role | 1 | [`UJ-FORK-003-fork-viewer-role.js`](journeys/UJ-FORK-003-fork-viewer-role.js) | `./run.sh UJ-FORK-003` | [evidence](../../evidence/fork/UJ-FORK-003.md) |
| [UJ-FORK-004](../../journeys/fork/UJ-FORK-004-fork-nested-pipeline-tree.md) | Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source | 1 | [`UJ-FORK-004-fork-nested-pipeline-tree.js`](journeys/UJ-FORK-004-fork-nested-pipeline-tree.js) | `./run.sh UJ-FORK-004` | [evidence](../../evidence/fork/UJ-FORK-004.md) |
| [UJ-FORK-006](../../journeys/fork/UJ-FORK-006-fork-catalog-skill.md) | Fork a Catalog skill to edit it: read-only until forked, the fork keeps its files and works in an agent | 1 | [`UJ-FORK-006-fork-catalog-skill.js`](journeys/UJ-FORK-006-fork-catalog-skill.js) | `./run.sh UJ-FORK-006` | [evidence](../../evidence/fork/UJ-FORK-006.md) |
| [UJ-FORK-007](../../journeys/fork/UJ-FORK-007-fork-safeguards.md) | Fork safeguards: cancel leaves nothing, forking the same agent again gives another copy, a 50-skill agent forks at the skill limit | 2 | [`UJ-FORK-007-fork-safeguards.js`](journeys/UJ-FORK-007-fork-safeguards.js) | `./run.sh UJ-FORK-007` | [evidence](../../evidence/fork/UJ-FORK-007.md) |
| [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) | What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar | 2 | [`UJ-FORK-008-fork-keeps-settings.js`](journeys/UJ-FORK-008-fork-keeps-settings.js) | `./run.sh UJ-FORK-008` | [evidence](../../evidence/fork/UJ-FORK-008.md) |
| [UJ-FORK-009](../../journeys/fork/UJ-FORK-009-fork-own-skill-to-another-project.md) | Fork my own skill (a non-base version) into another project: text, tags, licence, extra frontmatter, icon, lineage | 1 | [`UJ-FORK-009-fork-own-skill-to-another-project.js`](journeys/UJ-FORK-009-fork-own-skill-to-another-project.js) | `12281656` KNOWN | [evidence](../../evidence/fork/UJ-FORK-009.md) |
| [UJ-FORK-005](../../journeys/fork/UJ-FORK-005-fork-credentials-and-toolkits.md) | Fork an agent whose toolkits hold credentials: no secret travels, the user re-enters it, the copy works | 1 | [`UJ-FORK-005-fork-credentials-and-toolkits.js`](journeys/UJ-FORK-005-fork-credentials-and-toolkits.js) | `./run.sh UJ-FORK-005` | [evidence](../../evidence/fork/UJ-FORK-005.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-fork-same-project.js`](controls/ctrl-fork-same-project.js) | `./run.sh ctrl-fork-same-project` |
| [`ctrl-forked-from-team-agent.js`](controls/ctrl-forked-from-team-agent.js) | `./run.sh ctrl-forked-from-team-agent` |
