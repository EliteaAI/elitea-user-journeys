# fork: user journeys

One file per journey (`UJ-FORK-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = every bug of elitea-ng/elitea-platform that names the journey, open first, with its status (open · closed · closed, but reproduced = the journey failed again after the close) ([all](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

<!-- notes -->
<!-- /notes -->

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-FORK-001](UJ-FORK-001-fork-chosen-version-to-team.md) | Copy my agent's chosen version into a team project and keep working on it there | 1 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-28 14:03 UTC · maryna-apanasik · round | [spec](../../specs/fork/journeys/UJ-FORK-001-fork-chosen-version-to-team.js) | [evidence](../../evidence/fork/UJ-FORK-001.md) | [history](../../history/fork/UJ-FORK-001.md) | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950 "[BUG] Agents: Fork is enabled with no project picked, the dialog preselects the source project invisibly") (P2) open<br>[#4951](https://github.com/elitea-ng/elitea-platform/issues/4951 "[BUG] Agents: Fork shows no 'Fork Complete' and does not open the copy") (P2) open |
| [UJ-FORK-004](UJ-FORK-004-fork-nested-pipeline-tree.md) | Fork a pipeline with nested pipelines and agents, run it in the target, independent of the source | 1 | WORKS | KNOWN | 2026-12-29 17:58 UTC · maryna-apanasik · round | [spec](../../specs/fork/journeys/UJ-FORK-004-fork-nested-pipeline-tree.js) | [evidence](../../evidence/fork/UJ-FORK-004.md) | [history](../../history/fork/UJ-FORK-004.md) | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open), [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open), [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open) |
| [UJ-FORK-007](UJ-FORK-007-fork-safeguards.md) | Fork safeguards: cancel leaves nothing, forking the same agent again gives another copy, a 50-skill agent forks at the skill limit | 2 | WORKS. Minor deviations from TMS | KNOWN | 2026-12-28 07:00 UTC · maryna-apanasik · round | [spec](../../specs/fork/journeys/UJ-FORK-007-fork-safeguards.js) | [evidence](../../evidence/fork/UJ-FORK-007.md) | [history](../../history/fork/UJ-FORK-007.md) | none filed |
| [UJ-FORK-009](UJ-FORK-009-fork-own-skill-to-another-project.md) | Fork my own skill (a non-base version) into another project: text, tags, licence, extra frontmatter, icon, lineage | 1 | WORKS | FAIL (KNOWN) | 2026-12-28 · maryna-apanasik · round | [spec](../../specs/fork/journeys/UJ-FORK-009-fork-own-skill-to-another-project.js) | [evidence](../../evidence/fork/UJ-FORK-009.md) | [history](../../history/fork/UJ-FORK-009.md) | — |

## Why these journeys (round 2026-12-28, maryna-apanasik)

Written by `document-user-journeys`. Env: https://demo.elitea.ai, 2026-12-28. Old app walked on https://dev.elitea.ai (build 2.0.8 family, project "Private", target "Bugs & Features").

Business value of forking: *take a working agent (the version I choose) into another project I can edit, and keep working on the copy there without touching the original.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Copy my agent's chosen version into a team project and keep working on it there** — I open a non-latest version of my own agent, fork it into a second project, land on the copy, which has exactly that one version with its configuration, find "Forked from" on the list and rename the copy without touching the original | agent → version selector → ⋮ → **Fork** → "Fork parameters" → project → **Fork** → "Fork Complete" → **Got it** | ELITEA-0676, 0678, 0672, 0668, 0670, 1893, 3760, 3762, 4312 | agent editor → ⋮ → `agent-fork-menuitem` → `fork-entity-dialog`; list `entity-card-forked-from` / `entity-row-forked-from` |

Selection rationale: fork is one capability with one core story; priority 1. Left out (not covered here): forking a pipeline or a toolkit, forking an agent with nested sub-agents / skills / toolkits (UJ-AGENT-018 covers a team), forking a published Catalog agent (UJ-AGENT-006 covers it), the `models.applications.fork.post` permission (PERM-029: a Viewer / a user without the permission), a failing fork (207 partial, unavailable model fallback), name clash in the target project.
