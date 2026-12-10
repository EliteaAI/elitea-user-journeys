# agent: user journeys

One file per journey (`UJ-AGENT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-AGENT-001](UJ-AGENT-001-build-prove-version.md) | Build an agent, prove it, evolve it safely | 1 | WORKS | KNOWN | 2026-12-08 13:23 UTC · dzianisslava · rerun | [spec](../../specs/agent/journeys/UJ-AGENT-001-build-prove-version.js) | [evidence](../../evidence/agent/UJ-AGENT-001.md) | [history](../../history/agent/UJ-AGENT-001.md) | — |
| [UJ-AGENT-003](UJ-AGENT-003-evaluate-analytics.md) | Prove quality: evaluate the agent and read the run's analytics | 1 | NOT OBSERVED | KNOWN | 2026-12-09 20:40 UTC · AksanaBakovets · round | [spec](../../specs/agent/journeys/UJ-AGENT-003-evaluate-analytics.js) | [evidence](../../evidence/agent/UJ-AGENT-003.md) | [history](../../history/agent/UJ-AGENT-003.md) | — |
| [UJ-AGENT-008](UJ-AGENT-008-edit-with-ai-runtime.md) | Improve with AI: let AI rewrite the instructions, keep what you want, see every runtime follow the saved text | 1 | WORKS | Corresponds to Old app | 2026-12-10 06:23 UTC · AksanaBakovets · round | [spec](../../specs/agent/journeys/UJ-AGENT-008-edit-with-ai-runtime.js) | [evidence](../../evidence/agent/UJ-AGENT-008.md) | [history](../../history/agent/UJ-AGENT-008.md) | — |

## Why these journeys (round 2026-12-10, AksanaBakovets)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 18, 2026-12-09.
Scope: UJ-AGENT-008 (plan `JOURNEYS-PLAN-TOP5.md` J8, user decisions D-A…D-D of 2026-12-09).
Old walk: dev.elitea.ai project 761 (owner) and 282 (Viewer), 2026-12-09, build 2.0.8 ("What's New in ELITEA 2.0.8").

Business value of agents: *an agent packages instructions, a model and tools into a reusable assistant that a user can
make act through other agents, pipelines and toolkits, and whose quality they can measure before reusing it.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J8 | **Improve with AI: keep only the suggestions you want, every runtime follows the saved text** | Instructions → **Edit with AI** → Generate Draft → wizard General / Instructions / Summary → Save | ELITEA-2753, 2755, 2756, 3950, 2758, 4722, 4726 | `ai-edit-instructions-button` → `AiEditReviewForm` |

Selection rationale for J4–J8: `JOURNEYS-PLAN-TOP5.md` §Ranking (92 remaining critical cases; Compare versions replaced the
model-override journey, user 2026-12-09). For J2: after "build and version" (UJ-AGENT-001), orchestration through sub-agents and sub-pipelines is the
cluster with the most remaining critical TMS cases (≈19) and crosses pipelines, toolkits and chat. Left out this round:
evaluation (UJ-AGENT-003, next), Edit with AI, export/fork, chat starters, modules.
