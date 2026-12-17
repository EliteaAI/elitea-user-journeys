# UJ-GUARDRAIL-011 — A scheduled run set to "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another: published runs

Generated from `runs.jsonl` by `publish.py`, newest first. Kind: round = published by a parity round, rerun = the published spec re-run later (regression or retest).

Journey: [UJ-GUARDRAIL-011](../../journeys/guardrail/UJ-GUARDRAIL-011-scheduled-notify-and-wait.md) · latest evidence: [UJ-GUARDRAIL-011](../../evidence/guardrail/UJ-GUARDRAIL-011.md) · spec: [UJ-GUARDRAIL-011-scheduled-notify-and-wait.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-011-scheduled-notify-and-wait.js) · all guardrail runs: [guardrail.md](../guardrail.md)

| Published (UTC) | Kind | QA | Env | Build | Run | NG run verdict | Journey verdict | Defects | Report |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 10:18 UTC | rerun (retest) | dzianisslava | demo.elitea.ai | ? | `12171203` | Corresponds to Old app | PASS (run 12111255, 2026-12-11) — schedules carry on_approval_required = notify_and_wait (API only; the platform default stays fail) | — | [report](../../reports/guardrail/2026-12-17-1018-dzianisslava-rerun.md) |
| 2026-12-16 15:25 UTC | rerun (regression) | dzianisslava | demo.elitea.ai | ? | `12161642` | FAIL | PASS (run 12111255, 2026-12-11) — schedules carry on_approval_required = notify_and_wait (API only; the platform default stays fail) | — | [report](../../reports/guardrail/2026-12-16-1525-dzianisslava-rerun.md) |
| 2026-12-11 09:59 UTC | round | dzianisslava | demo.elitea.ai | not shown in the UI | `12111255` | Corresponds to Old app | PASS (run 12111255, 2026-12-11) — schedules carry on_approval_required = notify_and_wait (API only; the platform default stays fail) | — | [report](../../reports/guardrail/2026-12-09-dzianisslava.md) |
