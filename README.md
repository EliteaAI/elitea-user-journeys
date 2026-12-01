# Elitea user journeys

Business user journeys of the ELITEA platform, their status in the **old ELITEA platform** and in **Elitea NG**
(elitea-platform), the specs that reproduce them in the NG UI, and the evidence of their latest run.

Written by the QA parity rounds (`elitea-ng` skills in `EliteaAI/.claude`): one round per feature
(investigate → document journeys → verify in the NG UI), published with `publish.py <round-dir>`.
Don't edit generated files by hand. Re-publish the round instead.

**Start here: [`MAPPING.md`](MAPPING.md)**. It has one row per journey: its old-app status, NG verdict, last run, defects, spec,
latest evidence and history.

## Layout

| Path | What | Kept |
|---|---|---|
| `MAPPING.md` | the cross-feature status map (generated) | latest |
| `journeys/<feature>.md` | the journeys: goal, steps, old app observed vs NG expected, controls, fixture plan | latest |
| `specs/<feature>/` | one playwright-cli spec per journey (`jN-<slug>.js`), its helpers and runner | latest |
| `evidence/<feature>/<slug>.json` | latest run of the journey: steps, checks, defects, verdict, links to its video/screenshots | latest |
| `reports/<feature>/<date>-<qa>.md` | every round's report: verdicts, defects with root cause, parity differences | all |
| `history/runs.jsonl`, `history/<feature>.md` | every published run of every journey: date, QA, env, build, verdicts, defects | all |
| Release `evidence-<feature>` | videos and screenshots, **latest run only** (`<slug>-<step>.png`, `<slug>-<VERDICT>.webm`, `ctrl-*`, `old-*` = old app) | latest |

Binaries never go into git. Only the latest run's binaries are kept, so the repo stays small. Statuses and reports
are kept for every run.

## Statuses

| Column | Values | Source |
|---|---|---|
| Old app | WORKS · DIFFERS (works, but not as its docs say) · BROKEN · NOT OBSERVED | the old-app walk (`Old status:` in the journey) |
| NG verdict | PASS · PARTIAL · FAIL | the journey verdict in the round's report |
| Last run | PASS · KNOWN (only known defects reproduce) · FAIL · ENV · LOGIN | the spec run (`evidence/…json`) |

## Re-run a journey

See `specs/<feature>/README.md`. In short: open a logged-in playwright-cli session on the NG env, then run
`./run.sh check && ./run.sh N` from `specs/<feature>/`. Each spec seeds its own fixtures. A defect-tagged check
prints `known Dn: not reproduced` once the defect is fixed.
