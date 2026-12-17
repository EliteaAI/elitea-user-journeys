# artifact: re-run 2026-12-17-1400 (dzianisslava)

Re-run of the published specs (`specs/artifact/`), published 2026-12-17 14:00 UTC · dzianisslava · rerun. Reason: **retest** · Note: UJ-ARTIFACT-007, 008, 019 re-run on 2026-12-17 after their specs were updated. 007: step 9 follows the fixed preview-icon bug (#3385), D3/D4/D15 no longer reproduce. 019: the row delete dialog now names the file (#3384), the bulk dialog says '2 items'. 008: failed at step 4 in 3 of 8 runs on 16-17 Dec (12161540, 12171601, 12171610; 5 runs passed) with the product message 'This agent turn cannot start: the previous answer of this conversation is still being written; wait for it to finish' - NOT reproduced by hand (4 plain messages, and a failed edit followed by a delete); cause unknown. Filed as elitea-ng/elitea-platform#4048. Guess: the platform continues the turn by itself after the failed tool call ('Continued automatically (1)') and that continuation is still being written when the next message arrives. The sensitive-action card appeared in all manual tries. Videos withheld; screenshots cropped to the content pane. · Env: demo.elitea.ai. Journey docs and specs were not changed.

| ID | Journey | Previous run | This run | Run | Defects reproduced | Defects not reproduced | History |
|---|---|---|---|---|---|---|---|
| [UJ-ARTIFACT-007](../../evidence/artifact/UJ-ARTIFACT-007.md) | Open files of different kinds in a suitable view | FAIL | **Corresponds to Old app** | `12171648` | — | D15, D3, D4 | [history](../../history/artifact/UJ-ARTIFACT-007.md) |
| [UJ-ARTIFACT-008](../../evidence/artifact/UJ-ARTIFACT-008.md) | Have an agent maintain a file | FAIL | **Corresponds to Old app** | `12171633` | — | — | [history](../../history/artifact/UJ-ARTIFACT-008.md) |
| [UJ-ARTIFACT-019](../../evidence/artifact/UJ-ARTIFACT-019.md) | Take files out and delete them (every route) | FAIL | **Corresponds to Old app** | `12171655` | — | D13, D14 | [history](../../history/artifact/UJ-ARTIFACT-019.md) |

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | — | none | — | — | — | — |
