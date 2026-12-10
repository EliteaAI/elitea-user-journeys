---
id: "UJ-AGENT-006"
title: "Reuse elsewhere: export an agent, import it into a project, fork a published one"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J6"
spec: "specs/agent/journeys/UJ-AGENT-006-export-import-fork.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0656, 0658, 4307, 4311, 3760, 4235"
written: "2026-12-10 AksanaBakovets"
report: "reports/agent/2026-12-10-AksanaBakovets-j6.md"
---

# UJ-AGENT-006 — Reuse elsewhere: export an agent, import it into a project, fork a published one

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Reuse elsewhere: export, import into a project, fork a published agent |
| Old app path | agent ⋮ → Export (ZIP) · Agents → **Add → Import from file** → Import parameters · Discover → agent ⋮ → **Fork** → Fork parameters |
| Old TMS / auto cases | ELITEA-0656, 0658, 4307, 4311, 3760, 4235 |
| NG app equivalent | `ExportApplicationButton`, `…-import-dialog`, `fork-entity-dialog` |
| Spec | [`UJ-AGENT-006-export-import-fork.js`](../../specs/agent/journeys/UJ-AGENT-006-export-import-fork.js) · `./run.sh UJ-AGENT-006` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-006 evidence](../../evidence/agent/UJ-AGENT-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Discover → "Fork Complete" → the fork is marked as forked; Viewer project has no Add/Import ([j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-1.png) … [j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-8.png)).
Goal (user words): *"I take my agent with its sub-pipeline to another project, as a file or with a fork from the catalog,
and the copy works there exactly like the original."*

| Step | Action (UI) | Old app — observed (dev.elitea.ai 761) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): `QA5-porter-<run>` (`Ref: MOV-ORIG-1`) + `QA5-porter-pipe-<run>` attached | 35 + pipeline 43 (relation 201) | the agent shows the pipeline under Tools | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-0.png) |
| 1 | Agent ⋮ → **Export** | no dialog: downloads `qa5-porter-agent.zip` at once, with `qa5-porter.agent.md` (`agent_type: agent`, `nested_agents: [QA5-porter-pipe]`) and `qa5-porter-pipe.pipeline.md` (`agent_type: pipeline`) (`old/export/`) | a file downloads; it holds the agent and the pipeline | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-1.png) |
| 2 | Agents → **Add → Import from file** (old) / Import (new) → choose the file | "Import parameters": Project selector, **Main entity** QA5-porter "Type: agent" with Description / Instructions / Welcome / Starters / Editor Notes / Internal tools / Step Limit, **Nested entities** QA5-porter-pipe "Type: pipeline" ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-2.png)) | the import dialog lists `QA5-porter-<run>` (Agent) and the pipeline (Pipeline) | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-2.png) |
| 3 | Keep the project → **Import** | "Import Complete": "1 pipelines: QA5-porter-pipe", "1 agents: QA5-porter", **Got it** ([j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-3.png)) | success state; no "The import failed" | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-3.png) |
| 4 | Open the imported copy → Test Agent: "Who are you?" | copy 46 (+ pipeline 47) shows the pipeline under Tools; reply has `Ref: MOV-ORIG-1` ([j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-4.png)) | reply contains `Ref: MOV-ORIG-1`; the pipeline is attached | [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-4.png) |
| 5 | Catalog → a published agent → ⋮ → **Fork** | Discover → card → detail panel ⋮ → Export / **Fork** / Share → "Fork parameters": Project (Select project), Main entity, "Type: agent", "Editor Notes:", **Fork** disabled until a project is picked ([j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-5.png)) | `fork-entity-dialog` ("Fork parameters"), **Fork** disabled until `fork-target-project` is set | [j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-5.png) |
| 6 | Pick the project → **Fork** | "Fork Complete"; the fork (49) lists as forked (`is_forked`, parent ids in meta) and its ⋮ offers **Compare to public version** ([j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-6.png)) | the forked agent opens in the target project and shows it was forked | [j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-6.png) |
| 7 | Chat with the fork | not walked (published agent of another author) | reply without error | [j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-7.png) |
| 8 | Viewer project 21 (old 282) → Agents | no **Add** button at all, so no Import ([j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j6-8.png)) | no Import entry, or it is disabled | [j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-006-8.png) |

Docs vs observed: TMS 0656 says Export → ".md file downloads"; with a nested entity the old app downloads a **ZIP** of
.md files (0658). Import lives under **Add → Import from file**, not a separate button.
Control run: export/import an agent **without** nested entities; if that works but J6 fails, the defect is in nested export.
Step 5/7 in the new app use a **QA5 agent published in J4** when J4 passes; otherwise any published marketplace agent.
Fixtures (run `12091912`): agent 148 (version 159), pipeline 149 (version 160), imported copy 151, fork 152 (from `Test Case Generator1`).
Fixtures (retest run `12101210`, 2026-12-10): agent 224 (version 241), pipeline 225 (version 242), imported copy 226, fork 227 (from `Test Case Generator1`).
Fixtures (retest run `12100901`, 2026-12-10): agent 218 (version 235), pipeline 219 (version 236), imported copy 220, fork 221 (from `Test Case Generator1`).
