# agent: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-09 (AksanaBakovets) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/agent/`](../../journeys/agent/) |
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
   ./run.sh UJ-AGENT-018   # → evidence/UJ-AGENT-018-<VERDICT>.webm, UJ-AGENT-018-<step>.png, UJ-AGENT-018.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/agent/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-AGENT-001](../../journeys/agent/UJ-AGENT-001-build-prove-version.md) | Build an agent, prove it, evolve it safely | 1 | [`UJ-AGENT-001-build-prove-version.js`](journeys/UJ-AGENT-001-build-prove-version.js) | `./run.sh UJ-AGENT-001` | [evidence](../../evidence/agent/UJ-AGENT-001.md) |
| [UJ-AGENT-002](../../journeys/agent/UJ-AGENT-002-delegate-subagent.md) | Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline | 1 | [`UJ-AGENT-002-delegate-subagent.js`](journeys/UJ-AGENT-002-delegate-subagent.js) | `./run.sh UJ-AGENT-002` | [evidence](../../evidence/agent/UJ-AGENT-002.md) |
| [UJ-AGENT-003](../../journeys/agent/UJ-AGENT-003-evaluate-analytics.md) | Prove quality: evaluate the agent and read the run's analytics | 1 | [`UJ-AGENT-003-evaluate-analytics.js`](journeys/UJ-AGENT-003-evaluate-analytics.js) | `./run.sh UJ-AGENT-003` | [evidence](../../evidence/agent/UJ-AGENT-003.md) |
| [UJ-AGENT-004](../../journeys/agent/UJ-AGENT-004-publish-catalog-unpublish.md) | Release: publish an agent through validation, find it in the catalog, take it back | 1 | [`UJ-AGENT-004-publish-catalog-unpublish.js`](journeys/UJ-AGENT-004-publish-catalog-unpublish.js) | `./run.sh UJ-AGENT-004` | [evidence](../../evidence/agent/UJ-AGENT-004.md) |
| [UJ-AGENT-005](../../journeys/agent/UJ-AGENT-005-sensitive-approval.md) | Stay in control: authorize or block sensitive actions, including two parallel sub-agents | 1 | [`UJ-AGENT-005-sensitive-approval.js`](journeys/UJ-AGENT-005-sensitive-approval.js) | `./run.sh UJ-AGENT-005` | [evidence](../../evidence/agent/UJ-AGENT-005.md) |
| [UJ-AGENT-006](../../journeys/agent/UJ-AGENT-006-export-import-fork.md) | Reuse elsewhere: export an agent, import it into a project, fork a published one | 1 | [`UJ-AGENT-006-export-import-fork.js`](journeys/UJ-AGENT-006-export-import-fork.js) | `./run.sh UJ-AGENT-006` | [evidence](../../evidence/agent/UJ-AGENT-006.md) |
| [UJ-AGENT-007](../../journeys/agent/UJ-AGENT-007-compare-versions.md) | Review changes: compare versions side by side, fix one in place, check a fork against its public original | 1 | [`UJ-AGENT-007-compare-versions.js`](journeys/UJ-AGENT-007-compare-versions.js) | `./run.sh UJ-AGENT-007` | [evidence](../../evidence/agent/UJ-AGENT-007.md) |
| [UJ-AGENT-008](../../journeys/agent/UJ-AGENT-008-edit-with-ai-runtime.md) | Improve with AI: let AI rewrite the instructions, keep what you want, see every runtime follow the saved text | 1 | [`UJ-AGENT-008-edit-with-ai-runtime.js`](journeys/UJ-AGENT-008-edit-with-ai-runtime.js) | `./run.sh UJ-AGENT-008` | [evidence](../../evidence/agent/UJ-AGENT-008.md) |
| [UJ-AGENT-009](../../journeys/agent/UJ-AGENT-009-published-version-in-chat.md) | Use a published agent in chat: choose its version, and keep working when versions are unpublished | 1 | [`UJ-AGENT-009-published-version-in-chat.js`](journeys/UJ-AGENT-009-published-version-in-chat.js) | `./run.sh UJ-AGENT-009` | [evidence](../../evidence/agent/UJ-AGENT-009.md) |
| [UJ-AGENT-010](../../journeys/agent/UJ-AGENT-010-attachments.md) | Let the agent work on my files: switch attachments on, get an answer about the file, regenerate, switch off | 1 | [`UJ-AGENT-010-attachments.js`](journeys/UJ-AGENT-010-attachments.js) | `./run.sh UJ-AGENT-010` | [evidence](../../evidence/agent/UJ-AGENT-010.md) |
| [UJ-AGENT-011](../../journeys/agent/UJ-AGENT-011-viewer-agent.md) | Use a teammate's agent as a Viewer: read it, switch versions, chat — never change it | 1 | [`UJ-AGENT-011-viewer-agent.js`](journeys/UJ-AGENT-011-viewer-agent.js) | `./run.sh UJ-AGENT-011` | [evidence](../../evidence/agent/UJ-AGENT-011.md) |
| [UJ-AGENT-012](../../journeys/agent/UJ-AGENT-012-safe-publish.md) | Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog | 1 | [`UJ-AGENT-012-safe-publish.js`](journeys/UJ-AGENT-012-safe-publish.js) | `./run.sh UJ-AGENT-012` | [evidence](../../evidence/agent/UJ-AGENT-012.md) |
| [UJ-AGENT-013](../../journeys/agent/UJ-AGENT-013-welcome-starters.md) | Welcome first-time users: a welcome message and chat starters lead them into a working conversation | 1 | [`UJ-AGENT-013-welcome-starters.js`](journeys/UJ-AGENT-013-welcome-starters.js) | `./run.sh UJ-AGENT-013` | [evidence](../../evidence/agent/UJ-AGENT-013.md) |
| [UJ-AGENT-014](../../journeys/agent/UJ-AGENT-014-project-context.md) | Tell every agent about my project once: Project Context reaches every run, can be turned off, and stays out of sub-agents | 1 | [`UJ-AGENT-014-project-context.js`](journeys/UJ-AGENT-014-project-context.js) | `./run.sh UJ-AGENT-014` | [evidence](../../evidence/agent/UJ-AGENT-014.md) |
| [UJ-AGENT-015](../../journeys/agent/UJ-AGENT-015-published-model-override.md) | Run a published agent on my own model without changing it for anyone else | 1 | [`UJ-AGENT-015-published-model-override.js`](journeys/UJ-AGENT-015-published-model-override.js) | `./run.sh UJ-AGENT-015` | [evidence](../../evidence/agent/UJ-AGENT-015.md) |
| [UJ-AGENT-016](../../journeys/agent/UJ-AGENT-016-instructions-as-written.md) | Write instructions that run exactly as written: Preview/Edit, `/` offers only working tools, frontmatter stays out of the prompt | 1 | [`UJ-AGENT-016-instructions-as-written.js`](journeys/UJ-AGENT-016-instructions-as-written.js) | `./run.sh UJ-AGENT-016` | [evidence](../../evidence/agent/UJ-AGENT-016.md) |
| [UJ-AGENT-017](../../journeys/agent/UJ-AGENT-017-edit-agent-with-history.md) | Keep improving an agent people already chat with: save, version and switch without errors, keep its model | 1 | [`UJ-AGENT-017-edit-agent-with-history.js`](journeys/UJ-AGENT-017-edit-agent-with-history.js) | `./run.sh UJ-AGENT-017` | [evidence](../../evidence/agent/UJ-AGENT-017.md) |
| [UJ-AGENT-018](../../journeys/agent/UJ-AGENT-018-publish-team-refork.md) | Ship a multi-agent team: publish it with its sub-agent's skills, let colleagues read it in Agent Hub and fork it as often as they need | 1 | [`UJ-AGENT-018-publish-team-refork.js`](journeys/UJ-AGENT-018-publish-team-refork.js) | `./run.sh UJ-AGENT-018` | [evidence](../../evidence/agent/UJ-AGENT-018.md) |
| [UJ-AGENT-019](../../journeys/agent/UJ-AGENT-019-modules-builder.md) | Give the agent built-in abilities per version, see them work, and let the Builder module change it safely | 1 | [`UJ-AGENT-019-modules-builder.js`](journeys/UJ-AGENT-019-modules-builder.js) | `./run.sh UJ-AGENT-019` | [evidence](../../evidence/agent/UJ-AGENT-019.md) |
| [UJ-AGENT-020](../../journeys/agent/UJ-AGENT-020-publish-tree.md) | Publish exactly what was checked: an agent with skills and a sub-pipeline reaches the catalog clean | 1 | [`UJ-AGENT-020-publish-tree.js`](journeys/UJ-AGENT-020-publish-tree.js) | `./run.sh UJ-AGENT-020` | [evidence](../../evidence/agent/UJ-AGENT-020.md) |
| [UJ-AGENT-021](../../journeys/agent/UJ-AGENT-021-project-context-ai.md) | Let AI draft the project brief within the limit, then rely on it everywhere | 1 | [`UJ-AGENT-021-project-context-ai.js`](journeys/UJ-AGENT-021-project-context-ai.js) | `./run.sh UJ-AGENT-021` | [evidence](../../evidence/agent/UJ-AGENT-021.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-authorize-single.js`](controls/ctrl-authorize-single.js) | `./run.sh ctrl-authorize-single` |
| [`ctrl-d2-llm-pipeline.js`](controls/ctrl-d2-llm-pipeline.js) | `./run.sh ctrl-d2-llm-pipeline` |
| [`ctrl-j12-publish-block.js`](controls/ctrl-j12-publish-block.js) | `./run.sh ctrl-j12-publish-block` |
| [`ctrl-j12-validator-instructions.js`](controls/ctrl-j12-validator-instructions.js) | `./run.sh ctrl-j12-validator-instructions` |
| [`ctrl-j15-model-identity.js`](controls/ctrl-j15-model-identity.js) | `./run.sh ctrl-j15-model-identity` |
| [`ctrl-j16-save-version.js`](controls/ctrl-j16-save-version.js) | `./run.sh ctrl-j16-save-version` |
| [`ctrl-j17-first-send.js`](controls/ctrl-j17-first-send.js) | `./run.sh ctrl-j17-first-send` |
| [`ctrl-j17-model-switch-send.js`](controls/ctrl-j17-model-switch-send.js) | `./run.sh ctrl-j17-model-switch-send` |
| [`ctrl-j17-slow-create.js`](controls/ctrl-j17-slow-create.js) | `./run.sh ctrl-j17-slow-create` |
| [`ctrl-j17-switch-send.js`](controls/ctrl-j17-switch-send.js) | `./run.sh ctrl-j17-switch-send` |
| [`ctrl-j18-delegate.js`](controls/ctrl-j18-delegate.js) | `./run.sh ctrl-j18-delegate` |
| [`ctrl-j18-long-welcome.js`](controls/ctrl-j18-long-welcome.js) | `./run.sh ctrl-j18-long-welcome` |
| [`ctrl-j9-cleanup.js`](controls/ctrl-j9-cleanup.js) | `./run.sh ctrl-j9-cleanup` |
| [`ctrl-j9-existing-agent.js`](controls/ctrl-j9-existing-agent.js) | `./run.sh ctrl-j9-existing-agent` |
| [`ctrl-j9-unpublish-251.js`](controls/ctrl-j9-unpublish-251.js) | `./run.sh ctrl-j9-unpublish-251` |
| [`ctrl-pipeline-direct.js`](controls/ctrl-pipeline-direct.js) | `./run.sh ctrl-pipeline-direct` |
| [`ctrl-set-default.js`](controls/ctrl-set-default.js) | `./run.sh ctrl-set-default` |
| [`ctrl-viewer-owner.js`](controls/ctrl-viewer-owner.js) | `./run.sh ctrl-viewer-owner` |
