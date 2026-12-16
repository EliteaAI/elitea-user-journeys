# guardrail: re-run 2026-12-16-1525 (dzianisslava)

Re-run of the published specs (`specs/guardrail/`), published 2026-12-16 15:25 UTC · dzianisslava · rerun. Reason: **regression** · Note: 11 Guardrail journeys attempted: 7 PASS, 3 FAIL, 1 ENV. UJ-GUARDRAIL-009 hit HTTP 502 and is excluded from evidence publication; recordings remain private. · Env: demo.elitea.ai. Journey docs and specs were not changed.

| ID | Journey | Previous run | This run | Run | Defects reproduced | Defects not reproduced | History |
|---|---|---|---|---|---|---|---|
| [UJ-GUARDRAIL-001](../../evidence/guardrail/UJ-GUARDRAIL-001.md) | Authorize a sensitive tool call: the agent asks first and deletes only after Authorize | Corresponds to Old app | **Corresponds to Old app** | `12161621` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-001.md) |
| [UJ-GUARDRAIL-002](../../evidence/guardrail/UJ-GUARDRAIL-002.md) | Block a sensitive tool call: the tool does not run, the agent says so and still uses other tools | Corresponds to Old app | **Corresponds to Old app** | `12161623` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-002.md) |
| [UJ-GUARDRAIL-003](../../evidence/guardrail/UJ-GUARDRAIL-003.md) | Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons | Corresponds to Old app | **Corresponds to Old app** | `12161624` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-003.md) |
| [UJ-GUARDRAIL-004](../../evidence/guardrail/UJ-GUARDRAIL-004.md) | A message with a credential is blocked before it reaches the model, and the user sees the reason | Corresponds to Old app | **Corresponds to Old app** | `12161626` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-004.md) |
| [UJ-GUARDRAIL-005](../../evidence/guardrail/UJ-GUARDRAIL-005.md) | A message with a credential or personal data is warned or masked: the user sees a notice, and the model gets what the policy says | Corresponds to Old app | **Corresponds to Old app** | `12161627` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-005.md) |
| [UJ-GUARDRAIL-006](../../evidence/guardrail/UJ-GUARDRAIL-006.md) | Blocked toolkit and blocked tool: the toolkit is gone from the catalogue, the agent cannot use the tool, no restart | FAIL | **FAIL** | `12161629` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-006.md) |
| [UJ-GUARDRAIL-007](../../evidence/guardrail/UJ-GUARDRAIL-007.md) | An admin blocks agent publishing: Publish is refused for an ordinary user outside the exception projects, and works again when the block is off | Corresponds to Old app | **Corresponds to Old app** | `12161631` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-007.md) |
| [UJ-GUARDRAIL-008](../../evidence/guardrail/UJ-GUARDRAIL-008.md) | A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent | Corresponds to Old app | **Corresponds to Old app** | `12161633` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-008.md) |
| [UJ-GUARDRAIL-010](../../evidence/guardrail/UJ-GUARDRAIL-010.md) | A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs | Corresponds to Old app | **FAIL** | `12161636` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-010.md) |
| [UJ-GUARDRAIL-011](../../evidence/guardrail/UJ-GUARDRAIL-011.md) | A scheduled run set to "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another | Corresponds to Old app | **FAIL** | `12161642` | — | — | [history](../../history/guardrail/UJ-GUARDRAIL-011.md) |

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | — | none | — | — | — | — |
