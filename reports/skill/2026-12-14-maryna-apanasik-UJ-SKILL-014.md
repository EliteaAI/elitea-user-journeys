> Published 2026-12-14 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-014 "Author a skill as a SKILL.md" on demo.elitea.ai (2026-12-14)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project <RUN_PID> "Private") deliver the business value of
the old ELITEA skill editor (dev.elitea.ai 2.0.8): *the author writes a skill as one SKILL.md — header with name and description,
then the body — and the header, the Name/Description fields and the exported file always say the same thing*.
Journey and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`. The old-app walk (`old/j14-*.png`) came first; the verdict comes from
the recorded run of `specs/j14-author-skill-md.js` (video, a screenshot per step, JSON in `evidence/`). Code read at elitea-platform origin/main 5d280bc8.

QA: maryna-apanasik · started 2026-12-14 · Build: demo.elitea.ai as of 2026-12-14 (web bundle not exposed; `SkillForm.tsx` at 5d280bc8)
Filed: [elitea-ng/elitea-platform#3697](https://github.com/elitea-ng/elitea-platform/issues/3697) (D1, P2) · [#3698](https://github.com/elitea-ng/elitea-platform/issues/3698) (D2, P2) · [#3699](https://github.com/elitea-ng/elitea-platform/issues/3699) (D3, P3) · [#3700](https://github.com/elitea-ng/elitea-platform/issues/3700) (D4, P2), 2026-12-14. D2–D4 follow from D1 and name it. Report severity High for D1 is filed as P2 (a skill can still be written); the owners decide.

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J14 | Author a skill as a SKILL.md | **FAIL** (D1–D4) | The skill can be created, saved, previewed and exported, but there is no SKILL.md header in the editor: the header and the fields are two independent places, a pasted SKILL.md fills nothing and stays in the body, Preview shows it, and Export doubles it (D1–D4) | `KNOWN` · `evidence/j14-KNOWN.webm` |

## Evidence per journey

**J14. Author a skill as a SKILL.md** — spec `specs/j14-author-skill-md.js`, run `12141204` → `KNOWN`, video `evidence/j14-KNOWN.webm`, result `evidence/j14.json`
- Step 1 → Instructions of a new skill is an empty text area, no `---` / `name:` / `description:` block; no validation error (`evidence/j14-1.png`). D1.
- Step 2 → the header typed into Instructions leaves Name and Description empty; after filling the fields by hand and Save the skill is in the list, and its stored Instructions start with `---\nname: …` (`evidence/j14-2.png`). D1.
- Step 3 → editing Name and Description does not change the header text in Instructions (`evidence/j14-3.png`). D1.
- Step 4 → passes: Name keeps its value while the header is broken, and a Description edit leaves the editor text alone. Vacuous in the new build — nothing is synced (`evidence/j14-4.png`).
- Step 5 → pasting a whole SKILL.md: Name stays `qa5-fm-…-b`, Description stays as typed; after Save the Instructions still start with the pasted `---` header (`evidence/j14-5.png`). D2.
- Step 6 → Preview renders `name: … description: … license: MIT version: 1.0.0` as text; an unsaved edit survives Preview → Edit and Save stays enabled (`evidence/j14-6.png`). D3; the draft rule passes.
- Step 7 → the exported file has 4 `---` lines: a new header (`name`, `description`) followed by the pasted header and body (`evidence/j14-qa5-fm-080428.md`, `evidence/j14-7.png`). D4.
- Control: the same probe by hand on skill 56 (`notes/new-3-preview.png`, `notes/new-export-qa5-fm-ng-1150.md`) gave the same stored text and export → the cause is the product, not the spec.
- Attempts: 1 (no retry needed).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **The Instructions editor has no SKILL.md header, so header ⇄ Name/Description sync does not exist.** Reproduced in 3 independent ways: journey run `12141204` (new skill, UI-created), control `ctrl-d1` run `12141320` (existing skill seeded over the API: 6/6 D1 checks fail — no header in Edit, no "SKILL.md" label anywhere, Name/Description edits leave Instructions unchanged, a typed header leaves both fields unchanged), and a manual probe (skill 56). Code: `SkillForm.tsx:261-290` (origin/main 5d280bc8) is a plain text area beside independent Name/Description inputs, so current main has the gap too, not only the stale demo build (demo serves `index-C1X9R6tQ.js`, the build of 2026-12-09 that predates #3212, so it also lacks the **Agent Skills spec** accordion). Old app: EliteaUI `useSkillFrontmatterEditor.hooks.js` (story EliteaAI/elitea_issues#7125 "YAML frontmatter with Skill name and description in Edit mode, synced both ways", R-2.0.8, closed; #7183 spec alignment, R-2.0.9); TMS 4276–4278, 4745. **Not by design on record:** no parity item covers it (manifest `skills.json` 61 items, none on header/Preview, no waiver; generated from an old-UI snapshot older than #7125), new docs `menus/skills.mdx` mention only "Markdown editor… Edit/Preview", #3212 moves the other spec keys (license, compatibility, allowed-tools) into form fields and says nothing about the inline header. No existing elitea-ng/elitea-platform issue (searched "frontmatter", "SKILL.md editor"). Impact: the author keeps the same facts in two places; a skill cannot be written or pasted as one SKILL.md; D2–D4 follow from it. | `./run.sh 14` steps 1–3, `./run.sh ctrl-d1` (`evidence/ctrl-d1-KNOWN.webm`, `ctrl-d1-1…3.png`), `notes/new-2-create.png` |
| D2 | **Medium** | **Pasting a whole SKILL.md does not fill Name/Description and keeps the header in the stored Instructions.** Old app fills both fields, stores the body only (TMS 4280). New: skill 56 stored `---\nname: pasted-skill-example…`. Impact: the first lines of every skill's prompt are header text, the model sees them. Import of a `.md` file does parse the header (`skillImport.ts:5-45`), so only the paste path is missing. | `./run.sh 14` step 5, API GET skill 56 |
| D3 | **Low** | **Preview shows the pasted header as text** (`name: … description: …`, `---` as rules). Old app Preview never shows a header (TMS 4282, 4746). | `./run.sh 14` step 6, `notes/new-3-preview.png` |
| D4 | **Medium** | **Export duplicates the header:** the file is a generated header, then Instructions unchanged; a skill whose Instructions already start with `---` exports two `---` blocks, so `skills-ref validate` and other SKILL.md readers see a broken file. Follows from D2. Old export: one header, the body once (`notes/old-export-qa5-fm-new-1150.md`). | `./run.sh 14` step 7, `notes/new-export-qa5-fm-ng-1150.md` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 14 | `specs/j14-author-skill-md.js` | 0–7 | permission to create skills | D1 (steps 1–3), D2 (5), D3 (6), D4 (7) | `12141204` `KNOWN` |
| ctrl-d1 | `specs/ctrl-d1.js` | 0–4 | permission to create skills (seeds `qa5-d1-<run>` over the API) | D1 (steps 1–3) | `12141320` `KNOWN` |

## Parity differences (by design / docs, not defects)

- If D1 is accepted as by design: the header is edited in the new app only in the accordion **Agent Skills spec & run settings** (`SkillSettingsSection.tsx`) and in Import/Export; the Instructions area is the body only. Then D1 is a parity difference, and D2 changes to "paste keeps the header as text".
- TMS 4280 vs old app 2.0.8: the old app keeps `license`, `version`, `allowed-tools` of a pasted SKILL.md and drops only `tags` (TMS says all are dropped; 4761 says kept). Old app after a header repair loses a field-only edit made while the header was broken.
- Old build: new skill opens in Edit with `metadata: elitea-model, elitea-reasoning-effort` in the header; new build has no such block.

## Corrected along the way

- Plan said the old header editor takes `fill`; it is CodeMirror — keystrokes and a synthetic paste event are needed; a leading `-` needs `--` for `type`.
- The first JOURNEYS draft assumed the new skill route `/app/skills/new`; the real one is `/app/skills/create`.

## Test data left

- dev.elitea.ai project 824: skill 19 (`pasted-skill-example`, from fixture `qa5-fm-1150`), skill 20 `qa5-fm-new-1150`.
- demo.elitea.ai project <RUN_PID>: skill 56 `qa5-fm-ng-1150` (manual probe), skill `qa5-fm-080428` (spec run, renamed by step 3, Instructions replaced in step 5; listed in `evidence/j14.json` notes), skill 59 `qa5-d1-092053` (control `ctrl-d1`, unchanged after Discard).

Filed in elitea-ng/elitea-platform (see the Filed line at the top); evidence uploaded to the Release `evidence-skill`.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §0 (`init.sh`) | A parallel round of the same feature still cannot be scaffolded: `init.sh` writes `skills-j5`; `skills-j14/` was copied by hand from `skills-j13/` with its own `round.env` (known F2 of 2026-12-09) | 4 calls | tool | `init.sh <feature> --round <suffix>` (already open) | open |
| F2 | journeys §2 (old app) | The old header editor is CodeMirror: `fill` does nothing, `type` needs `--` before a leading `-`, a synthetic `paste` event on `.cm-content` works for a pasted SKILL.md; `cmView` is not exposed | 3 calls | gotcha | `_shared/references/ui-gotchas.md` §old app | open |
| F3 | verify §2 | `ng-api` has no export-file read: the download stream is read in the spec (`createReadStream`), as UJ-SKILL-005 does | 0 | fact | — | applied |

