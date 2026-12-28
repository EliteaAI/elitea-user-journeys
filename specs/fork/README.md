# fork: journey specs (Elitea NG)

Each spec replays one user journey in the NG UI through playwright-cli (`./run.sh <ID>` from a clone of a layout like `specs/pipeline/`; use your own project: `RUN_PID=<id>`). Needs the harness of `specs/pipeline/` (`run.sh`, `harness/`, `round.env`) plus `cleanShots()` from the current `_ng.js`.

| ID | Journey | Priority | Spec | Run | Evidence |
|---|---|---|---|---|---|
| [UJ-FORK-004](../../journeys/fork/UJ-FORK-004-fork-nested-pipeline-tree.md) | Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source | 1 | [`UJ-FORK-004-fork-nested-pipeline-tree.js`](journeys/UJ-FORK-004-fork-nested-pipeline-tree.js) | `./run.sh UJ-FORK-004` | [evidence](../../evidence/fork/UJ-FORK-004.md) |
