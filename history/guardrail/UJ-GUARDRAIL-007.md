# UJ-GUARDRAIL-007 — An admin blocks agent publishing: Publish is refused for an ordinary user outside the exception projects, and works again when the block is off: published runs

Generated from `runs.jsonl` by `publish.py`, newest first. Kind: round = published by a parity round, rerun = the published spec re-run later (regression or retest).

Journey: [UJ-GUARDRAIL-007](../../journeys/guardrail/UJ-GUARDRAIL-007-block-agent-publishing.md) · latest evidence: [UJ-GUARDRAIL-007](../../evidence/guardrail/UJ-GUARDRAIL-007.md) · spec: [UJ-GUARDRAIL-007-block-agent-publishing.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-007-block-agent-publishing.js) · all guardrail runs: [guardrail.md](../guardrail.md)

| Published (UTC) | Kind | QA | Env | Build | Run | NG run verdict | Journey verdict | Defects | Report |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 15:25 UTC | rerun (regression) | dzianisslava | demo.elitea.ai | ? | `12161631` | Corresponds to Old app | PASS on demo (run 12111236; re-run 2026-12-11 after the admin console was read: Admin › Features › Agent Publishing has Block Agent Publishing ON, allowed projects empty) | — | [report](../../reports/guardrail/2026-12-16-1525-dzianisslava-rerun.md) |
| 2026-12-11 09:43 UTC | round | dzianisslava | demo.elitea.ai | not shown in the UI | `12111236` | Corresponds to Old app | PASS on demo (run 12111236; re-run 2026-12-11 after the admin console was read: Admin › Features › Agent Publishing has Block Agent Publishing ON, allowed projects empty) | — | [report](../../reports/guardrail/2026-12-09-dzianisslava.md) |
| 2026-12-10 14:09 UTC | round | dzianisslava | demo.elitea.ai | not shown in the UI | `12101622` | Corresponds to Old app | NOT CONFIRMED on demo (run 12101622; the spec only records what the user sees) — demo is not blocked for project 35, demo policy unknown (not called a defect); dev walked in both states with the setting switched by the user | — | [report](../../reports/guardrail/2026-12-09-dzianisslava.md) |
