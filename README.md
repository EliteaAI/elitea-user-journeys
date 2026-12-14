# Elitea user journeys

Business user journeys of the ELITEA platform, their status in the **old ELITEA platform** and in **Elitea NG**
(elitea-platform), the specs that reproduce them in the NG UI, and the evidence of their latest run.

Written by the QA parity rounds (`elitea-ng` skills in `EliteaAI/.claude`): one round per feature
(investigate → document journeys → verify in the NG UI), published with `publish.py <round-dir>`; later re-runs of the specs, by anyone, with `publish.py --rerun <specs/<area>>`.
Don't edit generated files by hand. Re-publish the round (or the re-run) instead.

**Start here: [`MAPPING.md`](MAPPING.md)**. It has one row per journey: its old-app status, NG verdict, last run, defects, spec,
latest evidence and history.

## Layout

| Path | What | Kept |
|---|---|---|
| `MAPPING.md` | the cross-feature status map (generated) | latest |
| `journeys/<area>/<ID>-<slug>.md` | one journey per file: front matter (id, title, priority, area, spec, old status, TMS cases), goal, steps (old app observed vs NG expected), control | latest |
| `journeys/<area>/README.md` | the area's journeys table: last run, when it was published (UTC · QA · round/rerun), links to spec, evidence and history; why these journeys were chosen | latest |
| `specs/<area>/` | `journeys/<ID>-<slug>.js` one playwright-cli spec per journey · `controls/` defect controls · `harness/` helpers and tools · `run.sh` | latest |
| `reports/<area>/<date>-<qa>.md` | every round's report: verdicts, defects with root cause, parity differences | all |
| `reports/<area>/<date-time>-<qa>-rerun.md` | every re-run's short report: previous vs new verdict, reason | all |
| `evidence/<area>/<ID>.json` | latest run of the journey: steps, checks, defects, verdict, links to its video/screenshots | latest |
| `bugs/ng-bugs.json`, `bugs/README.md` | NG bugs of [elitea-ng/elitea-platform](https://github.com/elitea-ng/elitea-platform/issues) that name a journey (`Reproduce with journey UJ-…` in their Notes), open and closed; open ones show in the **Related NG Bugs** column | latest snapshot |
| `history/runs.jsonl`, `history/<area>.md`, `history/<area>/<ID>.md` | every published run of every journey: publish time (UTC), round/rerun, QA, env, build, verdicts, defects | all |
| Release `evidence-<area>` | videos and screenshots, **latest run only** (`<ID>-<step>.png`, `<ID>-<VERDICT>.webm`, `ctrl-*`, `old-*` = old app) | latest |

`journeys/`, `specs/`, `reports/` and `evidence/` use the same `<area>/` folders (`skill`, `agent`, …). A journey's ID
(`UJ-<AREA>-NNN`) never changes and is never reused. Priority 1 = core business value, 2 = important, 3 = edge.

Binaries never go into git. Only the latest run's binaries are kept, so the repo stays small. Statuses and reports
are kept for every run.

## Statuses

| Column | Values | Source |
|---|---|---|
| Old app | WORKS · **WORKS. Minor deviations from TMS** (works, but not as its docs/TMS say; stored as `DIFFERS`) · BROKEN · NOT OBSERVED | the old-app walk (`Old status:` in the journey) |
| NG verdict | PASS · PARTIAL · FAIL | the journey verdict in the round's report |
| NG Last run | **Corresponds to Old app** (every check passed; stored as `PASS`) · KNOWN (only known defects reproduce) · FAIL | the latest published NG spec run, round or rerun (`evidence/…json`) |
| Published | `YYYY-MM-DD HH:MM UTC · <qa> · round\|rerun` | when that run was published (PR time) |
| Related NG Bugs | every bug of elitea-ng/elitea-platform that names the journey, open first, then by priority: `#3540 (P2) open`, `#3541 closed`, `#3544 (P2) closed, but reproduced` (the journey's latest run failed after the bug was closed); the priority shows only when the bug has one; hover a link for the title | `bugs/ng-bugs.json`; GitHub is the source of truth, the snapshot is refreshed on every publish |

## Re-run a journey

See `specs/<area>/README.md`. In short: open a logged-in playwright-cli session on the NG env, then run
`./run.sh check && ./run.sh <ID>` from `specs/<area>/`. Each spec seeds its own fixtures. A defect-tagged check
prints `known Dn: not reproduced` once the defect is fixed. Publish the result with `publish.py --rerun` from the
`elitea-ng` skills (see `specs/<area>/README.md` §Publish a re-run); `evidence/` in `specs/<area>/` is gitignored.
