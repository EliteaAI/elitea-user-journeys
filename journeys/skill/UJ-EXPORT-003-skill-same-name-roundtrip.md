---
id: "UJ-EXPORT-003"
title: "Export a skill's own file and import it next to the original"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "— (draft)"
spec: "specs/skill/journeys/UJ-EXPORT-003-skill-same-name-roundtrip.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none found (check TMS before the first run)"
written: "2026-12-24 DzianisSlava (runs 2026-12-24..28, FAIL)"
report: "run 12281354 FAIL (step 1: no download with the version list open); step 0 PASS after the Publish dialog was confirmed; see NG observations below"
---

# UJ-EXPORT-003 — Export a skill's own file and import it next to the original

Priority **2** · old app **NOT WALKED** · status **DRAFT: spec written, not run**

| | |
|---|---|
| Goal | A user imports a skill's own export into the same project and gets a second skill; the original stays unchanged |
| Docs | `docs/asp/import-export.mdx` (branch `mintlify`), "Export a Pipeline or Skill", "Import a Skill", "Same Name" |
| Spec | [`UJ-EXPORT-003-skill-same-name-roundtrip.js`](../../specs/skill/journeys/UJ-EXPORT-003-skill-same-name-roundtrip.js) · `./run.sh UJ-EXPORT-003` from `specs/skill/` |
| Not repeated here | UJ-SKILL-020 step 6 re-imports a hand-made file; UJ-SKILL-014 step 7 checks the header of an exported `.md` and does not import it; ZIP packages are UJ-SKILL-010. This journey adds the export round trip and the version rule |

Related: elitea-ng/elitea-platform#4508 (closed) reported that a re-import created no second skill.

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 0 | Seed: skill `qa5-exp-skill-<run>` with a v2 (API + UI "New version") | walked 2026-12-24: old-app skill create requires **Name + Description + body** (Save disabled until all three); v2 via "Save As Version" (dialog with a Name field, Save disabled until filled; toast `Version "…" created`; version switch via combobox) | base and v2 exist |
| 1 | Open the v2 version → ⋮ → **Export** | walked 2026-12-24: **no Export** on the old-app skill detail (tabs Settings / Files; buttons Edit with AI, Test skill, Add files, Preview/Edit mode); list ⋮/Add menu offers only New Skill / Import from file / Build with AI | a `.md` downloads; its name includes the version name (to verify) |
| 2 | **Add skill** → **Import from file** → that file | walked 2026-12-24: old app **has** "Import from file" in the skill list menu (import exists, export does not) | the dialog shows Project, Description and Instructions; no toolkits, credentials or model settings |
| 3 | **Import** | not observable in old app (no export to import) | message confirms, dialog closes, no Import Complete screen; a second skill with the same name appears |
| 4 | Skills list | not observable in old app | two skills named `qa5-exp-skill-<run>`; no warning (to verify) |
| 5 | Open the imported skill | not observable in old app | one version `base` with the exported instructions |
| 6 | Open the original | not observable in old app | base and v2 unchanged |

Unverified in this draft: the ⋮ menu and Export item of a skill row, the v2 save control, the exact export file name (step 1); the "no warning" expectation (step 4); the skill DELETE endpoint (step 7).

## NG observations (2026-12-28, run 12280840 + manual walk, project 35, session demo)

- **Hypothesis "Export works only after Publish" — NOT confirmed.** Manual walk on unpublished skill `qa5-exp-pub-12280840` (id 10): Export produced a file **before** Publish, **after** Publish and **after** Save/Discard (three downloads of `qa5-exp-pub-12280840.md`, 168 bytes). Publish state is not the gate in the interactive session.
- **Export file layout** (manual, CDP download path `/tmp/qa5-downloads/`): YAML frontmatter `name / description / metadata.elitea-tags` then the skill body; file name = skill name (no version suffix), endpoint `GET /api/v2/elitea_core/skill_export/prompt_lib/35/10` (seen 3× in network log, one per Export click).
- **Harness runs 12241625/12241626/12241632 stayed silent no-ops** on Export while the same action works interactively — not explained by publish state; correlates with the harness browser context, unresolved.
- **v2 creation is a no-op via UI**: "New version" → "Create skill version" dialog → fill name → Confirm closes the dialog but the API (`GET /api/v2/elitea_core/skills/prompt_lib/35`) keeps returning `versions: ["base"]` (checked twice, incl. after Publish). This is why step 0 of run 12280840 could not reach v2 either; run 12280840 died at step 0 on a spec locator bug (`New version` wait), since fixed in the spec.
- Top-bar top-bar button naming is render-state dependent (named text buttons in one state, icon-only/aria-label in another); spec locators via `findBtn()` (role → aria-label → title → DOM-tagged order).
- **NG observations added 2026-12-28 (runs 12281307 / 12281333 / 12281354, project 35, session demo):**
  1. The top-bar **Publish opens a dialog** ("Publish skill"): fields Published version name (text input), Category (combobox, required), Release notes (optional textarea); buttons Cancel / Continue; Continue stays disabled until name+category are filled; after Continue a warnings step appears and the dialog action button becomes Publish. While the dialog is open the top bar is inert for role queries (getByRole sees 0 buttons behind the modal).
  2. The **list endpoint** `GET /api/v2/elitea_core/skills/prompt_lib/<pid>` returns only the `base` version in `versions`; the **detail endpoint** `GET /api/v2/elitea_core/skill/prompt_lib/<pid>/<id>` returns all versions (base draft, the published snapshot, v2 draft). Version checks must use the detail endpoint.
  3. **Version rows in the dropdown list have no `role=option`**: the VERSIONS panel rows are plain elements and the v2 row text is not exactly "v2" ("v2 – 28.12.2026"), so `getByRole('option')` / exact-text selection fails; the picker needs a text/structure-based locator.
  4. **Manual Export of an unpublished skill does return a file**: name = the skill name (no version suffix), layout = YAML frontmatter (`name`, `description`, `metadata.elitea-tags`) + body; the publish state is not the gate in an interactive session (see the 12280840 walk above).