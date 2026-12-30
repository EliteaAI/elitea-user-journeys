# Journey status convention: BLOCKED and WAITING DEMO

Agreed 2026-12-30 after the journey-process review (proposal: /tmp/journey-review-2026-12-30.md, option O1). This file is not generated. Every journey doc (journeys/<area>/UJ-*.md) carries one status line while the journey cannot run.

## Statuses

- `BLOCKED: waits for <product fix or feature>, with issue number`
  Example: `BLOCKED: waits for toolkit Export, elitea-ng/elitea-platform#4830`.
  Use when the journey cannot run because the product lacks the feature or the fix. Always name the issue.
- `WAITING DEMO: needs demo >= <version> (check the account menu)`
  Example: `WAITING DEMO: needs demo >= 9.0.1 (check the account menu)`.
  Use when the journey needs a demo build that is not deployed yet. The gate is the demo version shown in the account menu — the only place it is readable (/api/v2/version answers 404).

## Rule

- A journey in `WAITING DEMO` is not rerun until the demo version gate is met. Before a run batch, read the demo version once (account menu) and skip every journey whose gate is higher than the deployed version.
- Record the version and the time in the report field of the run, so every verdict says which demo build it belongs to.
- A `BLOCKED` journey stays out of the run queue until the named issue is fixed and shipped; then re-check the demo version and update the status line.
- The generated area READMEs mirror these statuses; never edit a README by hand.