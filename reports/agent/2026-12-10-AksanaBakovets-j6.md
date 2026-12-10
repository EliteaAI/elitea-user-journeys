> Published 2026-12-10 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-006 on demo.elitea.ai (2026-12-10, retest)

Scope: can a user take an agent with its sub-pipeline to another project, as a file (Export → Import) or as a fork from the Marketplace, and does the copy work like the original, on the new platform (https://demo.elitea.ai, project 18), as TMS 0656, 0658, 4307, 4311, 3760, 4235 describe? Journey: `JOURNEYS.md` J6 (UJ-AGENT-006). Fixtures over the API; every verdict observed in the UI from a recorded run of `specs/j6-export-import-fork.js`.

QA: AksanaBakovets · 2026-12-10 · Build: not exposed (code read at elitea-platform@fe5146ee0, 2026-12-07)
Old app: walked on dev.elitea.ai project 761 (`old/j6-*.png`); old status WORKS (JOURNEYS.md J6).
Filed: elitea-ng/elitea-platform #3464 (D6), #3465 (D7), 2026-12-10, type Bug, no labels and no video (user)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J6 | UJ-AGENT-006 · Reuse elsewhere: export an agent, import it, fork a published one | **PARTIAL** | **Only partly.** The agent itself travels: Export downloads a `.agent.md`, Import previews it and creates a copy, and the copy answers with the original's marker (`Ref: MOV-ORIG-12091912`). Forking a Marketplace agent through the Hire wizard works: the fork opens with "Forked from … v1" and answers without errors. **The sub-pipeline is lost**: the export holds only the agent, so the copy has no pipeline under Tools (D6, Medium; workaround: export, import and attach the pipeline separately). A Viewer sees an enabled **Import** button (D7). | `12101210` `KNOWN` (retest 2026-12-10; earlier `12100901`, `12091912` KNOWN) · `evidence/j6-KNOWN.webm` |

## Evidence per journey

**UJ-AGENT-006 — retest 2026-12-10 12:10** — spec `specs/j6-export-import-fork.js`, run `12101210` → `KNOWN` (D6 [#3464](https://github.com/elitea-ng/elitea-platform/issues/3464), D7 [#3465](https://github.com/elitea-ng/elitea-platform/issues/3465) reproduced; every untagged check passed), video `evidence/j6-KNOWN.webm`, result `evidence/j6.json`, exported file `evidence/j6-qa5-porter-12101210.agent.md`. The evidence files are from this run.
- Same outcome on every step as `12100901` and `12091912`. Fixtures: agent 224 (version 241), pipeline 225 (version 242), imported copy 226, fork 227 (from `Test Case Generator1`).
- Privacy: the Viewer project's "Trending Authors" panel shows other users' names and e-mails, so it is blurred in `evidence/j6-8.png` and in the video from step 8 on (99 s). The check reads only the Import button.
- `FORCE=1` again (retry cap counts the earlier FAIL tries), session `demo` free (no other run.sh).

Earlier retest, run `12100901` → `KNOWN`, exported file `evidence/j6-qa5-porter-12100901.agent.md`
- Same outcome as run `12091912` on every step: export gives one `qa5-porter-12100901.agent.md` (no pipeline, D6); the import preview lists Agents 1 / Toolkits 0 / Skills 0 (D6); import → "Imported: QA5-porter-12100901" → copy 220 has no pipeline under Tools (D6) but answers "…Ref: MOV-ORIG-12100901" (`evidence/j6-4.png`); Marketplace `Test Case Generator1` → Hire ▾ → Fork → 4-step wizard → "Hired." → fork 221 shows "Forked from Test Case Generator1 v1" and replies without error; Viewer project 21 shows **Import** enabled (D7, `evidence/j6-8.png`, clean PNG this time).
- Fixtures: agent 218 (version 235), pipeline 219 (version 236), imported copy 220, fork 221.
- Attempts today: 2. Run `12100850` FAIL at step 6 ("locator.click: Timeout"): a J8 run (`./run.sh 8`) held the same `demo` session 08:51–08:55, and the step-6 PNG shows J8's "Edit instructions with AI" dialog, so not a product failure (archived in `evidence/attempts/`). Run `12100901` with `FORCE=1` (user's go-ahead, 2026-12-10) after J8 had exited → KNOWN.

**UJ-AGENT-006** (first round) — spec `specs/j6-export-import-fork.js`, run `12091912` → `KNOWN` (D6, D7 reproduced; every untagged check passed), video `evidence/j6-KNOWN.webm`, result `evidence/j6.json`, exported file `evidence/j6-qa5-porter-12091912.agent.md`
- Step 0 → agent 148 `QA5-porter-12091912` (`Ref: MOV-ORIG-12091912`) and pipeline 149 `qa5-porter-pipe-12091912`. Relation PATCH returned 201, and the agent shows the pipeline under Tools (`evidence/j6-0.png`).
- Step 1 → the editor's **export agent** icon downloads `qa5-porter-12091912.agent.md` at once, with no dialog. The file is `schema: elitea.agent/v1`, `agent_type: agent` and the instructions. It has **no `nested_pipelines`** and no second file. The old app downloads a ZIP with `qa5-porter.agent.md` plus `qa5-porter-pipe.pipeline.md` (`old/export/`) (D6, `evidence/j6-1.png`).
- Step 2 → Agents → **Import** → the dialog "AGENTS TO IMPORT" lists `QA5-porter-12091912` with Agents 1 / Toolkits 0 / Skills 0 and "Before you import: the file names no model, so the import gives them this project's default model". **No pipeline is listed** (D6). There is no refusal (`evidence/j6-2.png`; old `old/j6-2.png` lists the pipeline under Nested entities).
- Step 3 → **Import** → "Imported: QA5-porter-12091912" with the default model named (global.openai.gpt-5.6-terra), then **Done**. There is no "The import failed". New copy: id 151 (`evidence/j6-3.png`).
- Step 4 → the copy's Tools section has **no pipeline** (D6). Test chat "Who are you?" → "I'm the porter agent, here to help with your requests. Ref: MOV-ORIG-12091912", so the agent's own config came through intact (`evidence/j6-4.png`).
- Step 5 → Marketplace → `Test Case Generator1` → **Hire ▾ → Fork** opens the hire wizard "Step 1 of 4: Version" (`evidence/j6-5-listing.png`, `j6-5.png`). No QA5 agent from J4 was used: any published listing is allowed (JOURNEYS.md J6).
- Step 6 → wizard Version / Mode / Bindings / Review → "Fork version v1. Risk tier: low." → **Hire** → "Hired. The agent is in your Workshop." The fork (id 152) opens with the banner **"Forked from Test Case Generator1 v1. Open the listing · Edit bindings"** (`evidence/j6-6-review.png`, `j6-6.png`).
- Step 7 → chat with the fork → "I'm Test Case Generator, your QA partner…", with no error (`evidence/j6-7.png`).
- Step 8 → Viewer project 21 (QA TEAM) → Agents: **Import is shown and enabled** (D7). The Viewer has no `applications.create`, and **New agent** and **Start from a blueprint** are hidden. The old app shows no Add button at all (`old/j6-8.png`) (`evidence/j6-8.png`).
  ⚠ This PNG carries a stale "J3 · step 0" banner: J3 was running in the same `demo` browser session at that minute. The check text ("import button shown true, enabled true") is J6's own.
- Control: steps 3–4 import the **same agent without its nested entity**, and that works (copy answers with the marker). So the defect is in the nested export (one application only), not in import in general.
- Attempts: 4 (3 archived in `evidence/attempts/j6-try*`). Try 1 `12091438` FAIL: the list URL with `limit=200` returned no rows, so the copy wasn't found and step 4 threw. The spec now reads the newest 50. Try 2 `12091441` FAIL: step 8 was untagged, and the D7 control and code read came next. Try 3 `12091444` KNOWN. Try 4 `12091912` KNOWN (this report).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D6 | **Medium** | [#3464](https://github.com/elitea-ng/elitea-platform/issues/3464) **Export → Import loses the agent's attached sub-pipeline.** The export is one `.agent.md` without `nested_pipelines`, the import preview lists only the agent (Agents 1), and the imported copy has no pipeline under Tools. 4/4 runs. Root cause: the export route exports **one** application (`WHERE id = $1`), and by design it omits `nested_agents` / `nested_pipelines` because "there is no set to resolve against" (`services/elitea-main/internal/api/v2/eliteacore/export_markdown.go:36-41`, elitea-platform@027bc175b). Old app: a ZIP with the agent and the pipeline .md files, and Import shows "Nested entities" (tms 0656, 0658; `old/j6-1.png`, `old/j6-2.png`). Control: the agent alone imports and answers correctly (step 4). Workaround: export and import the pipeline separately, then re-attach it. Retest 2026-12-10 (`12100901`, `12101210`): reproduced, 6/6 runs. **Copy to project** (editor action bar) was not tested as an alternative. | `./run.sh 6` steps 1/2/4 (D6); `evidence/j6-1.png`, `j6-2.png`, `j6-4.png`, `evidence/j6-qa5-porter-12091912.agent.md` |
| D7 | **Medium** | [#3465](https://github.com/elitea-ng/elitea-platform/issues/3465) **A Viewer sees an enabled Import button on Agents.** In Viewer project 21 the user lacks `applications.create`: **New agent** and **Start from a blueprint** are hidden, but **Import** is shown and enabled. 3/3 runs. Root cause: `AgentListActions` gates New agent and Blueprint on `canCreate` but renders `<EntityImportButton>` unconditionally (`apps/elitea-web/src/pages/agents/AgentsWorkshop.tsx:63-75`; the Teams variant `:170` too). Old app: no Add/Import for a Viewer (tms 4235; `old/j6-8.png`). Retest 2026-12-10 (`12100901`, `12101210`): reproduced, 5/5 runs. Not checked: whether the server refuses the import itself. If it does, the defect drops to Low (misleading control). | `./run.sh 6` step 8 (D7); `evidence/j6-8.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 6` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
How to re-run and read the result: `specs/README.md`. Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 6 | `specs/j6-export-import-fork.js` | 0–8 | a default chat model; one published Marketplace agent; Viewer project 21 | D6 (steps 1, 2, 4), D7 (step 8) | `12101210` `KNOWN` |

## Parity differences (by design / docs, not defects)


- **Fork = Marketplace Hire wizard** (J6): the old ⋮ → **Fork** → "Fork parameters" dialog (project selector, Main
  entity, Editor Notes, Fork disabled until a project is picked) is replaced by **Hire ▾ → Fork** → a 4-step wizard
  (Version / Mode / Bindings / Review) → **Hire**. There's no target-project picker: the fork lands in the current
  project. Lineage shows as a banner "Forked from … vN · Open the listing · Edit bindings".
- **Export / Import shape** (J6): Export is an editor icon with no dialog. It gives `<name>.agent.md` (`schema: elitea.agent/v1`),
  not a ZIP. Import is its own **Import** button, not Add → Import from file. The preview states the model it will
  assign ("the file names no model…"). The nested-entity loss is a defect (D6), not part of this difference.

## Corrected along the way


- J6 step 5/6: "`fork-entity-dialog` (Fork parameters), Fork disabled until `fork-target-project` is set" → "Hire ▾ → Fork
  → hire wizard → Hire; the fork shows *Forked from …*". The new Marketplace forks through the hire wizard (parity difference above).
- J6 step 7: the fork's marker check `Ref: MOV-ORIG-1` → "reply without error", because the forked listing is a
  published agent of another author, not `QA5-porter` (J4's QA5 publish wasn't reused).

## Test data left on https://demo.elitea.ai project 18

- J6 (runs 12091438, 12091441, 12091444, 12091912, 12100850, 12100901, 12101210): per run, a `QA5-porter-<run>` agent + `qa5-porter-pipe-<run>` pipeline, its imported copy and a fork `Test Case Generator1` (from the Marketplace). Last run: 148 agent, 149 pipeline, 151 imported copy, 152 fork; earlier ids in `evidence/attempts/j6-try*.json` (e.g. 69/70/71/72). Nothing seeded in Viewer project 21. Retest 2026-12-10 run `12101210`: agent 224, pipeline 225, imported copy 226, fork 227. Run `12100901`: agent 218, pipeline 219, imported copy 220, fork 221 (and run `12100850`: copy 215 + its own agent/pipeline, fork not created).

Filed: D6 → elitea-ng/elitea-platform#3464, D7 → #3465 (2026-12-10).

