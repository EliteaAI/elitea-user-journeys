# guardrail: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-09 (dzianisslava) on
https://demo.elitea.ai project 35.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/guardrail/`](../../journeys/guardrail/) |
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
   ./run.sh UJ-GUARDRAIL-001   # → evidence/UJ-GUARDRAIL-001-<VERDICT>.webm, UJ-GUARDRAIL-001-<step>.png, UJ-GUARDRAIL-001.json
   ```
   Another env or project: `RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh <ID>`.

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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/guardrail/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-GUARDRAIL-001](../../journeys/guardrail/UJ-GUARDRAIL-001-authorize-sensitive-tool.md) | Authorize a sensitive tool call: the agent asks first and deletes only after Authorize | 1 | [`UJ-GUARDRAIL-001-authorize-sensitive-tool.js`](journeys/UJ-GUARDRAIL-001-authorize-sensitive-tool.js) | `./run.sh UJ-GUARDRAIL-001` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-001.md) |
| [UJ-GUARDRAIL-002](../../journeys/guardrail/UJ-GUARDRAIL-002-block-sensitive-tool.md) | Block a sensitive tool call: the tool does not run, the agent says so and still uses other tools | 1 | [`UJ-GUARDRAIL-002-block-sensitive-tool.js`](journeys/UJ-GUARDRAIL-002-block-sensitive-tool.js) | `./run.sh UJ-GUARDRAIL-002` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-002.md) |
| [UJ-GUARDRAIL-003](../../journeys/guardrail/UJ-GUARDRAIL-003-block-with-comment.md) | Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons | 1 | [`UJ-GUARDRAIL-003-block-with-comment.js`](journeys/UJ-GUARDRAIL-003-block-with-comment.js) | `./run.sh UJ-GUARDRAIL-003` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-003.md) |
| [UJ-GUARDRAIL-004](../../journeys/guardrail/UJ-GUARDRAIL-004-input-guardrail-block.md) | A message with a credential is blocked before it reaches the model, and the user sees the reason | 1 | [`UJ-GUARDRAIL-004-input-guardrail-block.js`](journeys/UJ-GUARDRAIL-004-input-guardrail-block.js) | `./run.sh UJ-GUARDRAIL-004` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-004.md) |
| [UJ-GUARDRAIL-005](../../journeys/guardrail/UJ-GUARDRAIL-005-input-guardrail.md) | A message with a credential or personal data is warned or masked: the user sees a notice, and the model gets what the policy says | 1 | [`UJ-GUARDRAIL-005-input-guardrail.js`](journeys/UJ-GUARDRAIL-005-input-guardrail.js) | `./run.sh UJ-GUARDRAIL-005` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-005.md) |
| [UJ-GUARDRAIL-006](../../journeys/guardrail/UJ-GUARDRAIL-006-blocked-toolkit-and-tool.md) | Blocked toolkit and blocked tool: the toolkit is gone from the catalogue, the agent cannot use the tool, no restart | 1 | [`UJ-GUARDRAIL-006-blocked-toolkit-and-tool.js`](journeys/UJ-GUARDRAIL-006-blocked-toolkit-and-tool.js) | `./run.sh UJ-GUARDRAIL-006` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-006.md) |
| [UJ-GUARDRAIL-007](../../journeys/guardrail/UJ-GUARDRAIL-007-block-agent-publishing.md) | An admin blocks agent publishing: Publish is refused for an ordinary user outside the exception projects, and works again when the block is off | 2 | [`UJ-GUARDRAIL-007-block-agent-publishing.js`](journeys/UJ-GUARDRAIL-007-block-agent-publishing.js) | `./run.sh UJ-GUARDRAIL-007` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-007.md) |
| [UJ-GUARDRAIL-008](../../journeys/guardrail/UJ-GUARDRAIL-008-pipeline-sensitive-tool.md) | A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent | 2 | [`UJ-GUARDRAIL-008-pipeline-sensitive-tool.js`](journeys/UJ-GUARDRAIL-008-pipeline-sensitive-tool.js) | `./run.sh UJ-GUARDRAIL-008` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-008.md) |
| [UJ-GUARDRAIL-009](../../journeys/guardrail/UJ-GUARDRAIL-009-several-sensitive-tools.md) | Several sensitive calls in one turn are asked one after another, and the chat input stays locked while a card is open | 2 | [`UJ-GUARDRAIL-009-several-sensitive-tools.js`](journeys/UJ-GUARDRAIL-009-several-sensitive-tools.js) | `./run.sh UJ-GUARDRAIL-009` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-009.md) |
| [UJ-GUARDRAIL-010](../../journeys/guardrail/UJ-GUARDRAIL-010-scheduled-sensitive-tool.md) | A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs | 2 | [`UJ-GUARDRAIL-010-scheduled-sensitive-tool.js`](journeys/UJ-GUARDRAIL-010-scheduled-sensitive-tool.js) | `./run.sh UJ-GUARDRAIL-010` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-010.md) |
| [UJ-GUARDRAIL-011](../../journeys/guardrail/UJ-GUARDRAIL-011-scheduled-notify-and-wait.md) | A scheduled run set to "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another | 2 | [`UJ-GUARDRAIL-011-scheduled-notify-and-wait.js`](journeys/UJ-GUARDRAIL-011-scheduled-notify-and-wait.js) | `./run.sh UJ-GUARDRAIL-011` | [evidence](../../evidence/guardrail/UJ-GUARDRAIL-011.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-input-lock.js`](controls/ctrl-input-lock.js) | `./run.sh ctrl-input-lock` |
| [`ctrl-pipeline-gate.js`](controls/ctrl-pipeline-gate.js) | `./run.sh ctrl-pipeline-gate` |
