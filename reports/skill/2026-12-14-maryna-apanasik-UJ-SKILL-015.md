> Published 2026-12-14 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-015 "Ship an agent together with its skills" on demo.elitea.ai (2026-12-14)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project <RUN_PID> "Private") deliver the business
value of the old ELITEA agent+skills flow (dev.elitea.ai 2.0.8): *a new version, a file copy in another project and a
published release all keep the agent's skills, removing one leaves no trace, and the published agent does not change
when the author later edits a skill*.
Journey and sources: `JOURNEYS.md`, `SOURCES.md`, known bugs checked before run 1: `notes/known-bugs.md`. The old-app walk
(`old/j15-*.png`, `old/export/`) came first; the verdict comes from the recorded run of `specs/j15-ship-agent-skills.js`
(video, a screenshot per step, JSON in `evidence/`). Code read at elitea-platform `e18cf81e^` (newest commit the demo bundle
can contain) and origin/main `46dec75a`.

QA: maryna-apanasik · started 2026-12-14 · Build: demo.elitea.ai web bundle `index-C1X9R6tQ.js` (same as 2026-12-09, predates `e18cf81e` / #3212)
Filed: [elitea-ng/elitea-platform#3714](https://github.com/elitea-ng/elitea-platform/issues/3714) (D1, P2)

## Verdicts

| # | Journey | Verdict | Summary | Run |
|---|---|---|---|---|
| J15 | Ship an agent together with its skills | **PARTIAL** (D1) | Save As Version, remove, export, import (new skill ids) and publish all keep the skills (steps 0–8 PASS). The published version is **not a snapshot**: a later edit of an attached skill reaches it at once (D1) | `12141732` `KNOWN` · `evidence/j15-KNOWN.webm` |

## Evidence per journey

| Step | New app — observed (run `12141732`) | Evidence |
|---|---|---|
| 0 | agent `QA5-ship-12141732` (23) lists both skills, `2/50 skills added.` | `evidence/j15-0.png` |
| 1 | Save As Version → "Create version" → `v2` opens; after reload v2 lists both skills | `evidence/j15-1.png` |
| 2 | v2 chat panel: "What is the status?" → reply ends `Seal: SHIP-A-12141732-1` | `evidence/j15-2.png` |
| 3 | Detach B → applied at once, **no confirm** (old: "Remove skill?"); after reload v2 lists only A; B still in Skills | `evidence/j15-3.png` |
| 4 | `~qa5-ship` → "Project skills" lists A **and B** (by design, see Parity) | `evidence/j15-4.png` |
| 5 | base → export: `qa5-ship-12141732.agent.md`, header `skills:` with name/description/version/instructions of A and B — same shape as the old export | `evidence/j15-5.png`, `evidence/j15-qa5-ship-12141732.agent.md` |
| 6 | Import dialog: "Agents to import" `QA5-ship-12141732-imp`, counters Agents 1 / Toolkits 0 / **Skills 2** (names not listed; old lists them) | `evidence/j15-6.png` |
| 7 | "Imported: …-imp" → copy 24 lists skills 228/229 (originals 226/227 untouched) | `evidence/j15-7-done.png`, `evidence/j15-7.png` |
| 8 | Publish wizard: version `1.0.0`, Quality Assurance, terms → Validation PASS → Publish; 1.0.0 lists both skills | `evidence/j15-8-validation.png`, `evidence/j15-8.png` |
| 9 | Skill A edited in the UI to marker `-2`; published 1.0.0 answers `Seal: SHIP-A-12141732-2` → **D1** | `evidence/j15-9-skill-edited.png`, `evidence/j15-9.png` |

Control (after the run, same published version 1.0.0 = id 31): skill A set to marker `-3` → the next answer ends
`Seal: SHIP-A-12141732-3` (`evidence/ctrl-d1-live-edit.png`). Probe before the spec (agent 13 `QA5-ship-p1657`, version
1.0.0 = 16): same result (`notes/new-11-published-reply.png`). 3/3: the published agent follows every edit.

## Defects / quality findings

| # | Severity | Finding | Evidence |
|---|---|---|---|
| D1 ([elitea-ng/elitea-platform#3714](https://github.com/elitea-ng/elitea-platform/issues/3714)) | **High** (filed as P2) | **A published agent is not a snapshot of its skills: editing an attached skill after publish changes the published agent at once.** Publish copies only the mapping rows `(skill_id, skill_version_id)` into the published version (`services/elitea-main/internal/api/v2/eliteacore/publish_core.go:316-333`, same on origin/main `46dec75a`); the attached skill version is the editable `base` draft, and the chat read joins its live instructions (`agent_chat.sql:132`, cited in the same comment). Old app: Publishing Terms say "attached Skills and sub-agents are not stripped — their instructions are **embedded** in the published agent" (`old/j15-9-publish-terms.png`); TMS ELITEA-3835 "Modify standalone skill does NOT affect agent's snapshot … Uses ORIGINAL content from agent publish time … To get new Skill content would require re-publishing the agent". Impact: every Marketplace user of the agent gets unreviewed text the moment the author saves a skill; publish validation (which scanned the skill at publish time, #3534) is bypassed by a later edit. Filed as #3714 (no duplicate found: searched "snapshot", "published agent skill edit"). Reproduced 3/3 (probe, run `12141732`, control). | `./run.sh 15` step 9, `evidence/ctrl-d1-live-edit.png`, `notes/new-11-published-reply.png` |

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 15 | `specs/j15-ship-agent-skills.js` | 0–9 | create / import / publish agents, a default chat model, publishing not blocked; publishes to the Marketplace | D1 (step 9) | `12141732` `KNOWN` |

## Parity differences (by design / docs, not defects)

- `~` in NG lists every **project** skill (#1364, #3642), not only the agent's attached ones, so a skill removed from the
  agent is still offered (as a project skill). Old app lists only the agent's skills ("Mention skill"). TMS 1793's ghost
  check therefore has no NG equivalent; reported as info in step 4.
- Detach skill has no confirmation (old: "Remove skill? … Cancel / Remove"). Low; not filed unless the user wants it.
- Import dialog shows "Skills 2" without names (old: each skill with Description / Instructions).
- NG Publishing Terms drop the old sentence about embedded skills — consistent with D1.
- Old export carries `model:` / `max_tokens:`; the NG fixture had no model, so the export had none and import said
  "the file names no model" (not compared: UJ-AGENT-006 owns model/export details).

## Not observed in the old app

Publish: the old Validation step answers `400 ai_validation_failed: User token not found. Please create user_token` for
this account (env limit, same as UJ-AGENT-012). The expected old behaviour for steps 8–9 comes from the old Publishing
Terms text and TMS 2600 / 3801 / 3835.

## Corrected along the way

- Runs `12141716` (DRIFT) and `12141719` / `12141726` (FAIL) were spec errors, not product: the hidden file input used as a
  ready signal, the Import side panel collapsed in the `demo8` profile, two skills that both claimed "status" (the model
  refused: "seal requirements conflict"), `option().first()` not selecting a category. Fixed in the spec; `12141732` is the verdict run.
- The round started on the `demo` browser profile; round j16 (run in parallel) uses the same profile, so one session took the
  other's tab (observed on the Publish step of the probe: agent 13 stayed draft; a few clicks of the wizard may have reached the other round's agent, which was not checked). Switched
  j15 to `demo8`.

## Test data left

- dev.elitea.ai project 824: skills 21, 22 (`qa5-ship-a|b-12141642`), agent 5 `QA5-ship-12141642` (base 5, v2 6), imported
  agent 8 `QA5-ship-12141642-imp` with skills 74, 75.
- demo.elitea.ai project <RUN_PID>, **unpublished on 2026-12-15** (version renamed `1.0.0-withdrawn-1`, status draft): agent 13 `QA5-ship-p1657`
  (version 16), agent 23 `QA5-ship-12141732` (version 31).
- Status of D1 after the round: #3714 was fixed by elitea-platform PR #3737 (merged 2026-12-14 21:12 UTC, after this run) and closed. This report describes the run of 2026-12-14 on the demo build of that day; the fix was not re-verified on demo.
- demo.elitea.ai project <RUN_PID>, drafts: probe skills 111–114, imported agent 14; runs `12141716/19/26`: agents + skills
  `qa5-ship-*-121417xx` (ids in `evidence/attempts/`), run `12141732`: skills 226, 227, imported agent 24 + skills 228, 229.

## Skill feedback

| # | Phase / step | What happened | Cost | Kind | Fix | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §0 | `init.sh` still cannot scaffold a numbered round; `skills-j15/` copied by hand from `skills-j14/` (known) | 2 calls | tool | `init.sh --round` (open) | open |
| F2 | verify (sessions) | two parallel rounds share `PW_SESSION=demo`; nothing warns | ~4 calls + a risk of touching another QA's data | tool | `envcheck.sh`: refuse a session that another `*/round.env` in `demo-elitea/` already names | open |
| F3 | journeys §2 old app | old app popups come as a chain (What's New → New GPT Models → Tips Advent); the × of the last two are not in the a11y tree | 7 calls | gotcha | `old-open.sh`: dismiss by coordinates after open | open |
| F4 | verify §2 | in run-code `require` is not guaranteed; `setInputFiles({name, mimeType, buffer})` uploads a generated file | 0 | fact | specs/README note | open |
| F5 | verify §2 | the NG Agents page can keep its right side panel (Import) collapsed per profile | 1 run | gotcha | `_ng.js` helper `openSidePanel()` | open |
