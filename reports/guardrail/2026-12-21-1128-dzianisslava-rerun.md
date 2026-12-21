# guardrail: re-run 2026-12-21-1128 (dzianisslava)

Re-run of the published specs (`specs/guardrail/`), published 2026-12-21 11:28 UTC · dzianisslava · rerun. Reason: **retest** · Env: demo.elitea.ai. Journey docs and specs were not changed.

| ID | Journey | Previous run | This run | Run | Defects reproduced | Defects not reproduced | History |
|---|---|---|---|---|---|---|---|
| [UJ-GUARDRAIL-006](../../evidence/guardrail/UJ-GUARDRAIL-006.md) | Blocked toolkit and blocked tool: the toolkit is gone from the catalogue, the agent cannot use the tool, no restart | FAIL | **FAIL** | `12181817` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-006.md) |
| [UJ-GUARDRAIL-009](../../evidence/guardrail/UJ-GUARDRAIL-009.md) | Several sensitive calls in one turn are asked one after another, and the chat input stays locked while a card is open | KNOWN | **Corresponds to Old app** | `12181331` | — | D10 | [history](../../history/guardrail/UJ-GUARDRAIL-009.md) |
| [UJ-GUARDRAIL-010](../../evidence/guardrail/UJ-GUARDRAIL-010.md) | A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs | Corresponds to Old app | **Corresponds to Old app** | `12181407` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-010.md) |

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | — | none | — | — | — | — |
