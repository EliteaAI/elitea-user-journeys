---
id: "UJ-EXPORT-001"
title: "Export a toolkit on its own"
priority: "2"
area: "toolkit"
feature: "toolkits"
round_journey: "— (draft)"
spec: "specs/toolkit/journeys/UJ-EXPORT-001-toolkit-export.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none found (check TMS before the first run)"
written: "2026-12-24 DzianisSlava (first run 2026-12-28, FAIL)"
report: "run 12281425 FAIL, then re-read as BLOCKED: toolkit Export is not implemented yet in either app (team answer 2026-12-28); the disabled button is not a permission gate or a bug; old app has no Export for toolkits"
---

# UJ-EXPORT-001 — Export a toolkit on its own

Priority **2** · old app **NOT WALKED** · status **DRAFT: spec written, not run**

| | |
|---|---|
| Goal | A user exports one toolkit from its page and gets a file that describes it without any secret |
| Docs | none for a standalone toolkit export; nearest: `docs/asp/import-export.mdx` (branch `mintlify`) "Security Note", "Toolkits During Import"; source: `EliteaUI` `useExport.js`, elitea_issues#7980 route `export_toolkit` |
| Spec | [`UJ-EXPORT-001-toolkit-export.js`](../../specs/toolkit/journeys/UJ-EXPORT-001-toolkit-export.js) · `./run.sh UJ-EXPORT-001` from `specs/toolkit/` |
| Not repeated here | toolkits arriving inside an agent export/import (UJ-AGENT-022); the import of the toolkit file (UJ-EXPORT-002, waiting for the lead) |

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 0 | Fixtures (API): credential with a fake token + toolkit `qa5-exp-tk-<run>` (github, 2 read tools) | old app: github toolkit create form requires a credential (combobox `[invalid]` until chosen); no export to fixture against. Re-walked 2026-12-28 (read-only, nothing created): `/app/toolkits/create/github` — Toolkit Name \*, Description, Github Configuration \* (combobox, required), Pgvector Configuration, Embedding Model, Repository, Active Branch, Base Branch; buttons Save / Cancel / Form view / Raw JSON view; no Export in the create form | fixtures exist |
| 1 | Open the toolkit, find **Export** | walked 2026-12-24: **no Export control** on the old-app toolkit page (controls: Test, Run History, Form view / Raw JSON view, Save / Discard). Re-walked 2026-12-28: export-control count = 0 on `/app/toolkits/all` (search, Show filters, Add, row link, Pin to top) and on `/app/toolkits/all/1` (Save, Discard, Test, Run History, Form view, Raw JSON view) | Export is offered and enabled (to verify: where it sits, which permission enables it) |
| 2 | **Export** | not observable in old app (no export) | one file downloads; name and layout recorded (to verify) |
| 3 | Read the file | not observable in old app | holds type, name, selected tools, non-credential settings (to verify layout) |
| 4 | Search the file for the fake secret value | not observable in old app | no token, password or API key is in the file (to verify for a toolkit file; the documented Security Note covers agent, pipeline and skill exports) |
| 5 | Export as a user without the permission | not observable in old app | Export is disabled (to verify: needs a second account; not checked in a single session) |

Unverified in this draft: the Export control locator and the permission name (step 1); the file name and layout (steps 2–3); the secret-free guarantee for a toolkit file (step 4); the permission gate (step 5).

Update 2026-12-28: the team confirmed that toolkit Export is not added yet in the old app or the new app. The disabled Export button on demo (run 12281425, steps 1-2) is therefore expected, not a permission gate and not a bug. Run this journey again when toolkit Export ships.
