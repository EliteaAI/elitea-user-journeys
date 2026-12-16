> Published 2026-12-09 by bhargavipatel22. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/pipeline/`](../../evidence/pipeline/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-pipeline`.

# pipelines: user journeys on demo.elitea.ai (2026-12-10)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver what the old ELITEA pipelines feature (https://dev.elitea.ai, the source of truth) delivers? Journeys, steps and the TMS case tables: `JOURNEYS.md`.
Every verdict was observed in the UI and comes from a recorded run of the journey's spec (`specs/jN-*.js`: video, a screenshot per step, JSON result in `evidence/`). Fixtures carry a marker line (`Ref: QA5-<run>-<WORD>`).

QA: bhargavipatel22 · started 2026-12-09 · Build: demo.elitea.ai (version not shown in the UI)
Filed: elitea-ng/elitea-platform [#3540](https://github.com/elitea-ng/elitea-platform/issues/3540), [#3541](https://github.com/elitea-ng/elitea-platform/issues/3541), [#3542](https://github.com/elitea-ng/elitea-platform/issues/3542), [#3543](https://github.com/elitea-ng/elitea-platform/issues/3543), [#3544](https://github.com/elitea-ng/elitea-platform/issues/3544), [#3545](https://github.com/elitea-ng/elitea-platform/issues/3545), [#3547](https://github.com/elitea-ng/elitea-platform/issues/3547), [#3548](https://github.com/elitea-ng/elitea-platform/issues/3548), [#3549](https://github.com/elitea-ng/elitea-platform/issues/3549), [#3550](https://github.com/elitea-ng/elitea-platform/issues/3550) (2026-12-11; labels pending, reporter has read access). Existing issues hit: [#2020](https://github.com/elitea-ng/elitea-platform/issues/2020) (open), [#2930](https://github.com/elitea-ng/elitea-platform/issues/2930) (closed, still reproduces), [#3425](https://github.com/elitea-ng/elitea-platform/issues/3425) (closed, same gap in the Agents form)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Build, save and run a pipeline with an LLM node (UJ-PIPELINE-001) | **PARTIAL** | Yes: System, Task, Chat history, Model and Output are set, saved, reloaded and run; the reply carries the marker on both apps. 24 TMS cases run: 11 same, 13 differ (node pickers, Editor notes, create form, toolkit clean-up). | `12101111` · `evidence/j1-PASS.webm` |
| J2 | Pass data between steps (UJ-PIPELINE-002) | **PARTIAL** (PASS with 1 Low defect) | Yes: state variables, `{` dropdown, State Modifier and Printer pass data as on dev. 16 cases: 12 same, 3 differ, 1 blocked (#2020). | `12101235` · `evidence/j2-KNOWN.webm` |
| J3 | Branch the flow with Router and Decision (UJ-PIPELINE-003) | **PARTIAL** (PASS with 1 defect) | Yes: a Router and a Decision each send an input down its own branch only. The Decision panel has no Default output field. 9 cases: 7 same, 2 differ. | `12091625` · `evidence/j3-PASS.webm` |
| J4 | Pause for a human, HITL (UJ-PIPELINE-004) | **PARTIAL** (PASS with 1 Low defect) | Yes: Approve, Edit and Reject each resume only their own branch. No run details or In progress/Stop while paused. 20 cases: 16 same, 3 differ, 1 blocked (#2020). | `12091949` · `evidence/j4-PASS.webm` |
| J5 | Call a sub-agent or sub-pipeline from an Agent node (UJ-PIPELINE-005) | **PARTIAL** | The delegation works once the child is attached under Tools. The node picker lists nothing until then, and the nesting limit and `chat_history` behave differently. 7 cases: 1 same, 6 differ. | `12101148` · `evidence/j5-KNOWN.webm` |
