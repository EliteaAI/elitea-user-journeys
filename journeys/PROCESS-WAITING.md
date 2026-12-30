# Journey status convention: BLOCKED and WAITING DEMO

Proposed 2026-12-30 after a review of our journey process; not yet agreed with the lead. This file is not generated. Every journey doc (journeys/<area>/UJ-*.md) carries one status line while the journey cannot run.

## Statuses

- `BLOCKED: waits for <product fix or feature>, with issue number`
  Example: `BLOCKED: waits for Import chat in the new app, elitea-ng/elitea-platform#4834`.
  Use when the journey cannot run because the product lacks the feature or the fix. Always name the issue, or the source when no issue exists yet.
  No issue exists yet when the team has only said a feature is not implemented; write the source (team answer, date) instead of a number.
- `WAITING DEMO: needs demo >= <version> (check the account menu)`
  Example: `WAITING DEMO: needs demo >= 9.0.1 (check the account menu)`.
  Use when the journey needs a demo build that is not deployed yet. The gate is the demo version shown in the account menu; /api/v2/version answers 404 (checked 2026-12-29 and 12-30), so the account menu is what we read.

## Rule

- A journey in `WAITING DEMO` is not rerun until the demo version gate is met. Before a run batch, read the demo version once (account menu) and skip every journey whose gate is higher than the deployed version.
- Record the version and the time in the report field of the run, so every verdict says which demo build it belongs to.
- A `BLOCKED` journey stays out of the run queue until the named issue is fixed and shipped, or the source confirms the feature exists; then re-check the demo version and update the status line.
- The area READMEs are generated from the journey docs; never edit a README by hand.