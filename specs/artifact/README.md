# artifact: journey specs (Elitea NG)

Each journey spec replays one user journey end to end in the NG UI through playwright-cli. One run records a video,
a screenshot per step and a JSON verdict into `evidence/` here. Written in the round of 2026-12-02 (dzianisslava) on
https://demo.elitea.ai project 35.

## Layout

| Path | What |
|---|---|
| `journeys/<ID>-<slug>.js` | one spec per journey; the name is the journey's ID in [`journeys/artifact/`](../../journeys/artifact/) |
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
   ./run.sh UJ-ARTIFACT-001   # → evidence/UJ-ARTIFACT-001-<VERDICT>.webm, UJ-ARTIFACT-001-<step>.png, UJ-ARTIFACT-001.json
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
PR: their latest evidence, a history row each (`kind: rerun`), a short report `reports/artifact/<date-time>-<qa>-rerun.md`
and the regenerated indexes. Journey docs and specs are not changed. `evidence/` here is ignored by git.

## Journeys

| ID | Journey | Priority | Spec | Run | Latest evidence |
|---|---|---|---|---|---|
| [UJ-ARTIFACT-001](../../journeys/artifact/UJ-ARTIFACT-001-bucket-upload.md) | Create a bucket and get files into it | 1 | [`UJ-ARTIFACT-001-bucket-upload.js`](journeys/UJ-ARTIFACT-001-bucket-upload.js) | `./run.sh UJ-ARTIFACT-001` | [evidence](../../evidence/artifact/UJ-ARTIFACT-001.md) |
| [UJ-ARTIFACT-002](../../journeys/artifact/UJ-ARTIFACT-002-preview-edit.md) | Preview and edit a file in place | 1 | [`UJ-ARTIFACT-002-preview-edit.js`](journeys/UJ-ARTIFACT-002-preview-edit.js) | `./run.sh UJ-ARTIFACT-002` | [evidence](../../evidence/artifact/UJ-ARTIFACT-002.md) |
| [UJ-ARTIFACT-003](../../journeys/artifact/UJ-ARTIFACT-003-organise-export.md) | Organise and take files out | 1 | [`UJ-ARTIFACT-003-organise-export.js`](journeys/UJ-ARTIFACT-003-organise-export.js) | `./run.sh UJ-ARTIFACT-003` | [evidence](../../evidence/artifact/UJ-ARTIFACT-003.md) |
| [UJ-ARTIFACT-004](../../journeys/artifact/UJ-ARTIFACT-004-toolkit-writes.md) | Agent creates files in a bucket | 1 | [`UJ-ARTIFACT-004-toolkit-writes.js`](journeys/UJ-ARTIFACT-004-toolkit-writes.js) | `./run.sh UJ-ARTIFACT-004` | [evidence](../../evidence/artifact/UJ-ARTIFACT-004.md) |
| [UJ-ARTIFACT-005](../../journeys/artifact/UJ-ARTIFACT-005-chat-reads.md) | Use bucket content in chat | 1 | [`UJ-ARTIFACT-005-chat-reads.js`](journeys/UJ-ARTIFACT-005-chat-reads.js) | `./run.sh UJ-ARTIFACT-005` | [evidence](../../evidence/artifact/UJ-ARTIFACT-005.md) |
| [UJ-ARTIFACT-006](../../journeys/artifact/UJ-ARTIFACT-006-html-sandbox.md) | Run an HTML mini-app from a bucket safely | 1 | [`UJ-ARTIFACT-006-html-sandbox.js`](journeys/UJ-ARTIFACT-006-html-sandbox.js) | `./run.sh UJ-ARTIFACT-006` | [evidence](../../evidence/artifact/UJ-ARTIFACT-006.md) |
| [UJ-ARTIFACT-007](../../journeys/artifact/UJ-ARTIFACT-007-preview-types.md) | Open files of different kinds in a suitable view | 1 | [`UJ-ARTIFACT-007-preview-types.js`](journeys/UJ-ARTIFACT-007-preview-types.js) | `./run.sh UJ-ARTIFACT-007` | [evidence](../../evidence/artifact/UJ-ARTIFACT-007.md) |
| [UJ-ARTIFACT-008](../../journeys/artifact/UJ-ARTIFACT-008-agent-keeps-file.md) | Have an agent maintain a file | 1 | [`UJ-ARTIFACT-008-agent-keeps-file.js`](journeys/UJ-ARTIFACT-008-agent-keeps-file.js) | `./run.sh UJ-ARTIFACT-008` | [evidence](../../evidence/artifact/UJ-ARTIFACT-008.md) |
| [UJ-ARTIFACT-009](../../journeys/artifact/UJ-ARTIFACT-009-pipeline-writes.md) | A pipeline with an Artifact node produces files | 1 | [`UJ-ARTIFACT-009-pipeline-writes.js`](journeys/UJ-ARTIFACT-009-pipeline-writes.js) | `./run.sh UJ-ARTIFACT-009` | [evidence](../../evidence/artifact/UJ-ARTIFACT-009.md) |
| [UJ-ARTIFACT-010](../../journeys/artifact/UJ-ARTIFACT-010-find-fast.md) | Find and open things fast in a bucket with many files | 2 | [`UJ-ARTIFACT-010-find-fast.js`](journeys/UJ-ARTIFACT-010-find-fast.js) | `./run.sh UJ-ARTIFACT-010` | [evidence](../../evidence/artifact/UJ-ARTIFACT-010.md) |
| [UJ-ARTIFACT-011](../../journeys/artifact/UJ-ARTIFACT-011-retention.md) | Keep storage tidy with retention | 2 | [`UJ-ARTIFACT-011-retention.js`](journeys/UJ-ARTIFACT-011-retention.js) | `./run.sh UJ-ARTIFACT-011` | [evidence](../../evidence/artifact/UJ-ARTIFACT-011.md) |
| [UJ-ARTIFACT-012](../../journeys/artifact/UJ-ARTIFACT-012-upload-hygiene.md) | Upload hygiene | 2 | [`UJ-ARTIFACT-012-upload-hygiene.js`](journeys/UJ-ARTIFACT-012-upload-hygiene.js) | `./run.sh UJ-ARTIFACT-012` | [evidence](../../evidence/artifact/UJ-ARTIFACT-012.md) |
| [UJ-ARTIFACT-013](../../journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md) | An agent reads an image and big files | 2 | [`UJ-ARTIFACT-013-agent-reads-media.js`](journeys/UJ-ARTIFACT-013-agent-reads-media.js) | `./run.sh UJ-ARTIFACT-013` | [evidence](../../evidence/artifact/UJ-ARTIFACT-013.md) |
| [UJ-ARTIFACT-014](../../journeys/artifact/UJ-ARTIFACT-014-chat-output.md) | Chat output becomes an artifact | 2 | [`UJ-ARTIFACT-014-chat-output.js`](journeys/UJ-ARTIFACT-014-chat-output.js) | `./run.sh UJ-ARTIFACT-014` | [evidence](../../evidence/artifact/UJ-ARTIFACT-014.md) |
| [UJ-ARTIFACT-015](../../journeys/artifact/UJ-ARTIFACT-015-agent-tools.md) | Agent works with files through the other Artifact tools | 2 | [`UJ-ARTIFACT-015-agent-tools.js`](journeys/UJ-ARTIFACT-015-agent-tools.js) | `./run.sh UJ-ARTIFACT-015` | [evidence](../../evidence/artifact/UJ-ARTIFACT-015.md) |
| [UJ-ARTIFACT-016](../../journeys/artifact/UJ-ARTIFACT-016-confluence-attach.md) | Send a stored file to Confluence | 3 | [`UJ-ARTIFACT-016-confluence-attach.js`](journeys/UJ-ARTIFACT-016-confluence-attach.js) | `./run.sh UJ-ARTIFACT-016` | [evidence](../../evidence/artifact/UJ-ARTIFACT-016.md) |
| [UJ-ARTIFACT-017](../../journeys/artifact/UJ-ARTIFACT-017-index-search.md) | Index a bucket and search it (Indexes tab, reindex, search from the index page and from a chat) | 2 | [`UJ-ARTIFACT-017-index-search.js`](journeys/UJ-ARTIFACT-017-index-search.js) | `./run.sh UJ-ARTIFACT-017` | [evidence](../../evidence/artifact/UJ-ARTIFACT-017.md) |
| [UJ-ARTIFACT-018](../../journeys/artifact/UJ-ARTIFACT-018-upload-conflicts.md) | Resolve upload conflicts (cancel, close, Skip, Keep both) | 1 | [`UJ-ARTIFACT-018-upload-conflicts.js`](journeys/UJ-ARTIFACT-018-upload-conflicts.js) | `./run.sh UJ-ARTIFACT-018` | [evidence](../../evidence/artifact/UJ-ARTIFACT-018.md) |
| [UJ-ARTIFACT-019](../../journeys/artifact/UJ-ARTIFACT-019-take-out-delete.md) | Take files out and delete them (every route) | 1 | [`UJ-ARTIFACT-019-take-out-delete.js`](journeys/UJ-ARTIFACT-019-take-out-delete.js) | `./run.sh UJ-ARTIFACT-019` | [evidence](../../evidence/artifact/UJ-ARTIFACT-019.md) |
| [UJ-ARTIFACT-020](../../journeys/artifact/UJ-ARTIFACT-020-toolkit-form.md) | Create an Artifact toolkit in the UI | 2 | [`UJ-ARTIFACT-020-toolkit-form.js`](journeys/UJ-ARTIFACT-020-toolkit-form.js) | `./run.sh UJ-ARTIFACT-020` | [evidence](../../evidence/artifact/UJ-ARTIFACT-020.md) |
| [UJ-ARTIFACT-021](../../journeys/artifact/UJ-ARTIFACT-021-file-types.md) | Open every supported kind of file | 2 | [`UJ-ARTIFACT-021-file-types.js`](journeys/UJ-ARTIFACT-021-file-types.js) | `./run.sh UJ-ARTIFACT-021` | [evidence](../../evidence/artifact/UJ-ARTIFACT-021.md) |
