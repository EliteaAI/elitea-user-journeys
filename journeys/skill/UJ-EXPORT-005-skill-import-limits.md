---
id: "UJ-EXPORT-005"
title: "Size and count limits of a skill ZIP"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "— (draft)"
spec: "specs/skill/journeys/UJ-EXPORT-005-skill-import-limits.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none found (check TMS before the first run)"
written: "2026-12-24 DzianisSlava (draft; runs 2026-12-28, BLOCKED)"
report: "runs 12281757, 12282019, 12282129, 12282152, 12282203, 12282212, 12282253, 12282303: BLOCKED. Step 1 control ZIP never creates a skill (dialog stays open or server returns 400); limits not verified"
---

# UJ-EXPORT-005 — Size and count limits of a skill ZIP

Priority **2** · old app **NOT WALKED** · status **BLOCKED: 8 runs on demo, the limits are not verified**

| | |
|---|---|
| Goal | A user who imports a skill ZIP over a limit is stopped before the upload and told why |
| Docs | `docs/asp/import-export.mdx` (branch `mintlify`), "Import a Skill" (Limits) and "Import Button Disabled"; documented defaults: 10 MB per file, 30 MB per version, 500 files per version; an administrator can change them; this journey changes no setting |
| Spec | [`UJ-EXPORT-005-skill-import-limits.js`](../../specs/skill/journeys/UJ-EXPORT-005-skill-import-limits.js) · `./run.sh UJ-EXPORT-005` from `specs/skill/` |
| Not repeated here | UJ-SKILL-010 covers ZIP packages with files; UJ-SKILL-020 covers file-type, header and name rules. The limits and the plugin ZIP (UJ-EXPORT-006) were left out of both on purpose |

The ZIPs are built in memory by the spec (store method, pure JS, no require). The per-file limit reads as `MB = 1024*1024` (to verify: whether MB means 10^6 or 2^20 bytes).

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 0 | Open Skills | not walked | the Import button is visible |
| 1 | Import a ZIP with one file just under 10 MB | not walked | the import works |
| 2 | Import a ZIP with one file over 10 MB | not walked | refused before upload; Import is disabled; no skill is created |
| 3 | Import a ZIP over 30 MB in total, each file under 10 MB | not walked | refused before upload; no skill is created |
| 4 | Import a ZIP with 501 files | not walked | refused before upload; no skill is created |
| 5 | Read each refusal message | not walked | it names the limit that was broken (to verify) |

Unverified in this draft: whether `SKILL.md` counts toward the 500 files; whether MB means 10^6 or 2^20 bytes; the refusal message texts; whether the same limits apply to `.skill` files.

## Run history (2026-12-28)

Eight runs on demo, project 35, all FAIL or not reached. Four runs used `FORCE=1`, as approved by the user; the retry cap was reached after the fourth FAIL.

| Run | Change | Result |
|---|---|---|
| 12281757 | first run | step 1 control refused: the ZIP sent did not hold SKILL.md (spec bug) |
| 12282019 | ZIP with SKILL.md in each step | the import confirmation dialog opens; the spec did not confirm it |
| 12282129 | confirm clicked, exact text recorded | step 1 refused; steps 2 and 4 give a bare 400, step 3 "Import file exceeds the 32 MB limit." |
| 12282152 | FORCE=1 | step 1 control: no skill; the dialog stays open |
| 12282203 | import path as in UJ-SKILL-010 | same: no skill; dialog stays open |
| 12282212 | description 50+ characters, `.md` payloads | same |
| 12282253 | step 1 at 100 KB | 400 on `skill_import`, no skill |
| 12282303 | description without a colon, step 1 back at 9 MB | same as 12282212: no skill, dialog stays open |

**Comparison:** UJ-SKILL-010 (run 12282225) imports a small skill package through the same dialog: a skill appears and the dialog closes. So the import path works. The control ZIP of this journey never completes, whatever its size (100 KB or 9 MB) and description.

**Not verified:** the per-file limit (10 MB), the total limit (30 MB; the server text says 32 MB), the count limit (500 files, and whether SKILL.md counts). Step 3 showed the 32 MB text once.

**Next step needed:** find out why a valid ZIP with a SKILL.md does not complete the import in this journey (check the spec's ZIP builder against a ZIP that works), then run again. No bug is filed: the cause is not yet separated from the test data.
