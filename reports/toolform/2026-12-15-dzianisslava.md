> Published 2026-12-15 by dzianisslava. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/toolform/`](../../evidence/toolform/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-toolform`.

# toolkit-forms — user journey on demo.elitea.ai (2026-12-15)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) refuse an incomplete New toolkit form like the old ELITEA (dev.elitea.ai)? This round has one journey. Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Every verdict below was observed in the UI and comes from a recorded run of the repro spec (`specs/j1-*.js`: video, a screenshot per step and a JSON result in `evidence/`).

QA: dzianisslava · started 2026-12-15 · Build: demo.elitea.ai, 2026-12-15
Filed: not yet (draft `bug-draft-T1-empty-toolkit-name.md`)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Create a toolkit: the form refuses a missing Toolkit Name | **PARTIAL** | The form creates a toolkit with a name. With an empty name it also creates one, with no message (D1). | `KNOWN` · `evidence/j1-KNOWN.webm` |

## Evidence per journey

**J1. Create a toolkit: the form refuses a missing Toolkit Name** — spec `specs/j1-toolkit-name-required.js`, run `12151006` → `KNOWN`, video `evidence/j1-KNOWN.webm`, result `evidence/j1.json`
- Step 3 → after Save the toolkit page opens (`/app/toolkits/all/160`) with an empty Toolkit Name and no message (`evidence/j1-3.png`).
- Step 4 → the list has 3 cards instead of 2 (`evidence/j1-4.png`).
- Control (step 5): the same form with a name creates the toolkit (`evidence/j1-5.png`) → so the defect is in the missing-name check (D1).
- Old app: the same click shows "Field is required" under Toolkit Name, stays on the create page and creates nothing (`old/j1-3-required.png`).
- Attempts: 1.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Low** | **New toolkit saves a toolkit with an empty name.** 3 of 3 runs (GitHub twice, GitLab once). Old app and TMS ELITEA-2577 refuse it. Probable cause: the create page does not gate Save on local validation (same root as #3777). Nothing is lost; the user can rename or delete the toolkit. | `./run.sh 1` (steps 3 and 4, checks tagged D1); `evidence/j1-3.png`, `evidence/j1-4.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-toolkit-name-required.js` | 0–5 | a saved GitHub configuration (qa5-gh-public) | D1 (steps 3, 4) | `12151006` `KNOWN` |

## Parity differences (by design / docs, not defects)

- New toolkit form: no tools selected by default (old app: all selected) and no Pgvector Configuration field. No TMS case defines either.
- Missing tools and form fields (`check_for_changes`, SharePoint tools and Site Url, Jira form fields): tracked in elitea-ng/elitea-platform#2265 (comment posted 2026-12-15).

## Corrected along the way

- 2026-12-15: I first wrote "old app: Save is greyed while the name is empty". Wrong: Save is greyed only on a totally empty form without a configuration. With a configuration and Repository set, Save is enabled and the click shows "Field is required".

## Test data left on https://demo.elitea.ai

- None from this journey (the spec deletes every toolkit it creates). The project keeps its earlier toolkits `qa5-gh-public` and `Artifact Toolkit2`.

Nothing filed. Tracker for elitea-ng defects: elitea-ng/elitea-platform.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | — | none | | | | applied |
