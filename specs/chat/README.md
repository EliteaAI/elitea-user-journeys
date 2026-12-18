# chat: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-09 (marara-h) on
https://demo.elitea.ai.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/chat/`](../../journeys/chat/) |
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
   ./run.sh UJ-CHAT-024   # → evidence/UJ-CHAT-024-<VERDICT>.webm, UJ-CHAT-024-<step>.png, UJ-CHAT-024.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/chat/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

**Lessons of the re-run** (pod or laptop, the same way): before publishing, put this session's friction in
`LESSONS.md` here, the 7-column table of a round report's §Skill feedback
(`| # | Skill / step | What happened | Cost | Type | Change → file | Status |`, rows `F1`, `F2`…; nothing → no file).
It becomes the re-run report's §Skill feedback (the single `none` row without it); the `consolidate-lessons` skill
takes it into the skills' shared memory from there. `LESSONS.md` is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-CHAT-001](../../journeys/chat/UJ-CHAT-001-keep-talking-to-a-model.md) | Ask a model and keep talking | 1 | [`UJ-CHAT-001-keep-talking-to-a-model.js`](journeys/UJ-CHAT-001-keep-talking-to-a-model.js) | `./run.sh UJ-CHAT-001` | [evidence](../../evidence/chat/UJ-CHAT-001.md) |
| [UJ-CHAT-002](../../journeys/chat/UJ-CHAT-002-team-of-participants.md) | Bring a team of AI participants into one chat | 1 | [`UJ-CHAT-002-team-of-participants.js`](journeys/UJ-CHAT-002-team-of-participants.js) | `./run.sh UJ-CHAT-002` | [evidence](../../evidence/chat/UJ-CHAT-002.md) |
| [UJ-CHAT-003](../../journeys/chat/UJ-CHAT-003-fix-a-reply.md) | Fix a reply I don't like | 1 | [`UJ-CHAT-003-fix-a-reply.js`](journeys/UJ-CHAT-003-fix-a-reply.js) | `./run.sh UJ-CHAT-003` | [evidence](../../evidence/chat/UJ-CHAT-003.md) |
| [UJ-CHAT-004](../../journeys/chat/UJ-CHAT-004-control-a-running-reply.md) | Stay in control of a running reply | 1 | [`UJ-CHAT-004-control-a-running-reply.js`](journeys/UJ-CHAT-004-control-a-running-reply.js) | `./run.sh UJ-CHAT-004` | [evidence](../../evidence/chat/UJ-CHAT-004.md) |
| [UJ-CHAT-005](../../journeys/chat/UJ-CHAT-005-ground-answer-in-files.md) | Ground an answer in my files | 1 | [`UJ-CHAT-005-ground-answer-in-files.js`](journeys/UJ-CHAT-005-ground-answer-in-files.js) | `./run.sh UJ-CHAT-005` | [evidence](../../evidence/chat/UJ-CHAT-005.md) |
| [UJ-CHAT-006](../../journeys/chat/UJ-CHAT-006-choose-who-answers.md) | Choose who answers and how | 1 | [`UJ-CHAT-006-choose-who-answers.js`](journeys/UJ-CHAT-006-choose-who-answers.js) | `./run.sh UJ-CHAT-006` | [evidence](../../evidence/chat/UJ-CHAT-006.md) |
| [UJ-CHAT-007](../../journeys/chat/UJ-CHAT-007-organise-chats.md) | Keep many chats organised and find one fast | 1 | [`UJ-CHAT-007-organise-chats.js`](journeys/UJ-CHAT-007-organise-chats.js) | `./run.sh UJ-CHAT-007` | [evidence](../../evidence/chat/UJ-CHAT-007.md) |
| [UJ-CHAT-008](../../journeys/chat/UJ-CHAT-008-chat-with-teammates.md) | Work on a chat with teammates | 1 | [`UJ-CHAT-008-chat-with-teammates.js`](journeys/UJ-CHAT-008-chat-with-teammates.js) | `./run.sh UJ-CHAT-008` | [evidence](../../evidence/chat/UJ-CHAT-008.md) |
| [UJ-CHAT-009](../../journeys/chat/UJ-CHAT-009-answer-clarifying-questions.md) | Answer the model's clarifying questions | 1 | [`UJ-CHAT-009-answer-clarifying-questions.js`](journeys/UJ-CHAT-009-answer-clarifying-questions.js) | `./run.sh UJ-CHAT-009` | [evidence](../../evidence/chat/UJ-CHAT-009.md) |
| [UJ-CHAT-010](../../journeys/chat/UJ-CHAT-010-build-entity-from-chat.md) | Build an entity from chat and finish it in Canvas | 1 | [`UJ-CHAT-010-build-entity-from-chat.js`](journeys/UJ-CHAT-010-build-entity-from-chat.js) | `./run.sh UJ-CHAT-010` | [evidence](../../evidence/chat/UJ-CHAT-010.md) |
| [UJ-CHAT-011](../../journeys/chat/UJ-CHAT-011-take-a-chat-elsewhere.md) | Take a chat elsewhere | 1 | [`UJ-CHAT-011-take-a-chat-elsewhere.js`](journeys/UJ-CHAT-011-take-a-chat-elsewhere.js) | `./run.sh UJ-CHAT-011` | [evidence](../../evidence/chat/UJ-CHAT-011.md) |
| [UJ-CHAT-012](../../journeys/chat/UJ-CHAT-012-image-and-file-in-chat.md) | Make an image and a file in chat | 1 | [`UJ-CHAT-012-image-and-file-in-chat.js`](journeys/UJ-CHAT-012-image-and-file-in-chat.js) | `./run.sh UJ-CHAT-012` | [evidence](../../evidence/chat/UJ-CHAT-012.md) |
| [UJ-CHAT-016](../../journeys/chat/UJ-CHAT-016-toolkit-health-in-chat.md) | Add a toolkit to a chat, and fix it when it breaks | 1 | [`UJ-CHAT-016-toolkit-health-in-chat.js`](journeys/UJ-CHAT-016-toolkit-health-in-chat.js) | `./run.sh UJ-CHAT-016` | [evidence](../../evidence/chat/UJ-CHAT-016.md) |
| [UJ-CHAT-022](../../journeys/chat/UJ-CHAT-022-see-what-the-agent-did.md) | See what the agent did | 1 | [`UJ-CHAT-022-see-what-the-agent-did.js`](journeys/UJ-CHAT-022-see-what-the-agent-did.js) | `./run.sh UJ-CHAT-022` | [evidence](../../evidence/chat/UJ-CHAT-022.md) |
| [UJ-CHAT-023](../../journeys/chat/UJ-CHAT-023-skill-in-chat-modes.md) | Add a skill to a chat and get its answer, with Orchestrator and To completion on or off | 1 | [`UJ-CHAT-023-skill-in-chat-modes.js`](journeys/UJ-CHAT-023-skill-in-chat-modes.js) | `./run.sh UJ-CHAT-023` | [evidence](../../evidence/chat/UJ-CHAT-023.md) |
| [UJ-CHAT-024](../../journeys/chat/UJ-CHAT-024-agent-in-chat-modes.md) | Add an agent to a chat and get its reply, with Orchestrator and To completion on or off | 1 | [`UJ-CHAT-024-agent-in-chat-modes.js`](journeys/UJ-CHAT-024-agent-in-chat-modes.js) | `./run.sh UJ-CHAT-024` | [evidence](../../evidence/chat/UJ-CHAT-024.md) |

## Controls

| Spec | Run |
|---|---|
| [`ctrl-attach-doc.js`](controls/ctrl-attach-doc.js) | `./run.sh ctrl-attach-doc` |
| [`ctrl-autoname.js`](controls/ctrl-autoname.js) | `./run.sh ctrl-autoname` |
| [`ctrl-create-in-chat.js`](controls/ctrl-create-in-chat.js) | `./run.sh ctrl-create-in-chat` |
| [`ctrl-esc-stop.js`](controls/ctrl-esc-stop.js) | `./run.sh ctrl-esc-stop` |
| [`ctrl-folder-pin.js`](controls/ctrl-folder-pin.js) | `./run.sh ctrl-folder-pin` |
| [`ctrl-fork-return.js`](controls/ctrl-fork-return.js) | `./run.sh ctrl-fork-return` |
| [`ctrl-j10-react.js`](controls/ctrl-j10-react.js) | `./run.sh ctrl-j10-react` |
| [`ctrl-j13-reader.js`](controls/ctrl-j13-reader.js) | `./run.sh ctrl-j13-reader` |
| [`ctrl-j13-reader2.js`](controls/ctrl-j13-reader2.js) | `./run.sh ctrl-j13-reader2` |
| [`ctrl-j14-broken-toolkit.js`](controls/ctrl-j14-broken-toolkit.js) | `./run.sh ctrl-j14-broken-toolkit` |
| [`ctrl-j19-skill-modes.js`](controls/ctrl-j19-skill-modes.js) | `./run.sh ctrl-j19-skill-modes` |
| [`ctrl-j6-agent-llm.js`](controls/ctrl-j6-agent-llm.js) | `./run.sh ctrl-j6-agent-llm` |
| [`ctrl-j6-dep.js`](controls/ctrl-j6-dep.js) | `./run.sh ctrl-j6-dep` |
| [`ctrl-j6-reasoning-save.js`](controls/ctrl-j6-reasoning-save.js) | `./run.sh ctrl-j6-reasoning-save` |
| [`ctrl-j6-v2-history.js`](controls/ctrl-j6-v2-history.js) | `./run.sh ctrl-j6-v2-history` |
| [`ctrl-j6-v2-temp.js`](controls/ctrl-j6-v2-temp.js) | `./run.sh ctrl-j6-v2-temp` |
| [`ctrl-playback.js`](controls/ctrl-playback.js) | `./run.sh ctrl-playback` |
| [`ctrl-queue-target.js`](controls/ctrl-queue-target.js) | `./run.sh ctrl-queue-target` |
| [`ctrl-run-brief.js`](controls/ctrl-run-brief.js) | `./run.sh ctrl-run-brief` |
| [`ctrl-skill-in-chat.js`](controls/ctrl-skill-in-chat.js) | `./run.sh ctrl-skill-in-chat` |
| [`ctrl-subagent-no-toolkit.js`](controls/ctrl-subagent-no-toolkit.js) | `./run.sh ctrl-subagent-no-toolkit` |
| [`ctrl-toolkit-blocks-agents.js`](controls/ctrl-toolkit-blocks-agents.js) | `./run.sh ctrl-toolkit-blocks-agents` |
