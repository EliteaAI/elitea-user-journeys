# fork: journey specs (Elitea NG)

Each spec replays one user journey in the NG UI through playwright-cli (`./run.sh <ID>` from a clone of a layout like `specs/skill/`; use your own project: `RUN_PID=<id>`). Needs the harness of `specs/skill/` (`run.sh`, `harness/`, `round.env`); put the spec in its `journeys/` and the control in its `controls/`.

| ID | Journey | Priority | Spec | Run | Evidence |
|---|---|---|---|---|---|
| [UJ-FORK-006](../../journeys/fork/UJ-FORK-006-fork-catalog-skill.md) | Fork a Catalog skill to edit it: read-only until forked, the fork keeps its files and works in an agent | 1 | [`UJ-FORK-006-fork-catalog-skill.js`](journeys/UJ-FORK-006-fork-catalog-skill.js) | `./run.sh UJ-FORK-006` | [evidence](../../evidence/fork/UJ-FORK-006.md) |
