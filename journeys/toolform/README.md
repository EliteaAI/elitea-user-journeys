# toolform: user journeys

One file per journey (`UJ-TOOLFORM-NNN-<slug>.md`). Priority 1 = highest. Old app = the journey in the old ELITEA app (WORKS · WORKS. Minor deviations from TMS = works, but not as its docs/TMS say · BROKEN · NOT OBSERVED). NG Last run = the spec's latest published run in Elitea NG (Corresponds to Old app = every check passed · KNOWN = only known defects reproduce · FAIL); Published = when it was published (UTC), by whom, round or rerun; History = every published run of the journey; Related NG Bugs = every bug of elitea-ng/elitea-platform that names the journey, open first, with its status (open · closed · closed, but reproduced = the journey failed again after the close) ([all](../../bugs/README.md)). All journeys: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | NG Last run | Published | Spec | Evidence | History | Related NG Bugs |
|---|---|---|---|---|---|---|---|---|---|
| [UJ-TOOLFORM-001](UJ-TOOLFORM-001-toolkit-name-required.md) | Create a toolkit: the form refuses a missing Toolkit Name | 2 | WORKS | KNOWN | 2026-12-15 07:31 UTC · dzianisslava · round | [spec](../../specs/toolform/journeys/UJ-TOOLFORM-001-toolkit-name-required.js) | [evidence](../../evidence/toolform/UJ-TOOLFORM-001.md) | [history](../../history/toolform/UJ-TOOLFORM-001.md) | [#3779](https://github.com/elitea-ng/elitea-platform/issues/3779 "[BUG] Toolkits: New Toolkit saves a toolkit with an empty name") (P3) open |

## Why these journeys (round 2026-12-15, dzianisslava)

Written by hand from the toolkit-forms comparison of dev.elitea.ai and demo.elitea.ai, 2026-12-15. Env: https://demo.elitea.ai.

Business value of toolkit-forms: *the form that creates a toolkit refuses incomplete input with a clear message and never stores a half-made toolkit.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Create a toolkit: the form refuses a missing Toolkit Name** and creates nothing; with a name it saves | Toolkits → Add → GitHub → Repository filled, name empty → Save: red "Field is required" under Toolkit Name, page stays on create | ELITEA-2577 | Toolkits & Indexes → New toolkit → GitHub → same steps |

Selection rationale: the one journey that shows defect T1 (a nameless toolkit is stored). Other form differences (default tool selection, Pgvector field) are parity notes without a TMS case; the missing tools and fields are tracked in elitea-ng/elitea-platform#2265.
