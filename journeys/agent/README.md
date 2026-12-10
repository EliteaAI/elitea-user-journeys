# agent: user journeys

One file per journey (`UJ-AGENT-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = open bugs of elitea-ng/elitea-platform that name the journey ([all, incl. closed](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-AGENT-001](UJ-AGENT-001-build-prove-version.md) | Build an agent, prove it, evolve it safely | 1 | WORKS | KNOWN | 2026-12-08 13:23 UTC · dzianisslava · rerun | [spec](../../specs/agent/journeys/UJ-AGENT-001-build-prove-version.js) | [evidence](../../evidence/agent/UJ-AGENT-001.md) | [history](../../history/agent/UJ-AGENT-001.md) | — |
| [UJ-AGENT-002](UJ-AGENT-002-delegate-subagent.md) | Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline | 1 | NOT OBSERVED | KNOWN | 2026-12-10 05:45 UTC · AksanaBakovets · round | [spec](../../specs/agent/journeys/UJ-AGENT-002-delegate-subagent.js) | [evidence](../../evidence/agent/UJ-AGENT-002.md) | [history](../../history/agent/UJ-AGENT-002.md) | — |

## Why these journeys (round 2026-12-09, AksanaBakovets)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 18, 2026-12-09.
Scope: UJ-AGENT-002 (below, first), then the top-5 critical journeys UJ-AGENT-004…008 (plan `JOURNEYS-PLAN-TOP5.md`,
user decisions D-A…D-D of 2026-12-09). UJ-AGENT-001 is published; UJ-AGENT-003 is planned in `JOURNEYS-PLAN.md`.
Old walk: dev.elitea.ai project 761 (owner) and 282 (Viewer), 2026-12-09, build 2.0.8 ("What's New in ELITEA 2.0.8").

Business value of agents: *an agent packages instructions, a model and tools into a reusable assistant that a user can
make act through other agents, pipelines and toolkits, and whose quality they can measure before reusing it.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J2 | **Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline** — "I attach a specialist agent and a pipeline to my agent, reference them, and the agent hands work to them and gives me their result" | agent → Tools → **+ Agent / + Pipeline** → Instructions `/` → Save → Test Agent chat → Thoughts chips | ELITEA-0046, 0066, 0069, 0080–0089, 0035 · auto 4793, 1887, 1951 | agent → Configuration → Tools → **Agent / Pipeline** quick-add → approval window → test chat |
| J4 | **Release: publish through validation, find it in the catalog, take it back** | agent ⋮ → VERSION → **Publish** → Preparation (name, category, terms) → Validation → Publishing → Discover → chat → Unpublish | ELITEA-0205, 0204, 0203, 0198, 0197, 0196, 0201, 0202, 0200, 0199 | `publish-version-dialog` → `/marketplace` → menu **Unpublish** |
| J5 | **Stay in control: authorize or block sensitive actions, incl. two parallel sub-agents** | chat with an agent whose tool is sensitive (server policy) → card **Authorize / Block / Block with Comment** | ELITEA-1727, 1728, 1720, 1721, 1729, 3134, 3135 | `ChatHitlActions` "⚠️ Sensitive Action Authorization Required" |
| J6 | **Reuse elsewhere: export, import into a project, fork a published agent** | agent ⋮ → Export (ZIP) · Agents → **Add → Import from file** → Import parameters · Discover → agent ⋮ → **Fork** → Fork parameters | ELITEA-0656, 0658, 4307, 4311, 3760, 4235 | `ExportApplicationButton`, `…-import-dialog`, `fork-entity-dialog` |
| J7 | **Review changes: compare versions, fix one in place, compare a fork with its public original** | agent ⋮ → VERSION → **Compare versions** → 4-step wizard (Instructions / User Interaction / Tools & Skills / Sub-agents), per-column Save · fork ⋮ → **Compare to public version** | ELITEA-3317–3321, 3323, 5142, 5145, 5152, 5153 | `compare-versions-button` / ⋮ → `compare-versions-modal` (read-only port) |
| J8 | **Improve with AI: keep only the suggestions you want, every runtime follows the saved text** | Instructions → **Edit with AI** → Generate Draft → wizard General / Instructions / Summary → Save | ELITEA-2753, 2755, 2756, 3950, 2758, 4722, 4726 | `ai-edit-instructions-button` → `AiEditReviewForm` |

Selection rationale for J4–J8: `JOURNEYS-PLAN-TOP5.md` §Ranking (92 remaining critical cases; Compare versions replaced the
model-override journey, user 2026-12-09). For J2: after "build and version" (UJ-AGENT-001), orchestration through sub-agents and sub-pipelines is the
cluster with the most remaining critical TMS cases (≈19) and crosses pipelines, toolkits and chat. Left out this round:
evaluation (UJ-AGENT-003, next), Edit with AI, export/fork, chat starters, modules.
