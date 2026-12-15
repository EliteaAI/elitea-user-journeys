---
id: "UJ-TOOLFORM-001"
title: "Create a toolkit: the form refuses a missing Toolkit Name"
priority: "2"
area: "toolform"
feature: "toolkit-forms"
round_journey: "J1"
spec: "specs/toolform/journeys/UJ-TOOLFORM-001-toolkit-name-required.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2577"
written: "2026-12-15 dzianisslava"
report: "reports/toolform/2026-12-15-dzianisslava.md"
---

# UJ-TOOLFORM-001 — Create a toolkit: the form refuses a missing Toolkit Name

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Create a toolkit: the form refuses a missing Toolkit Name and creates nothing; with a name it saves |
| Old app path | Toolkits → Add → GitHub → Repository filled, name empty → Save: red "Field is required" under Toolkit Name, page stays on create |
| Old TMS / auto cases | ELITEA-2577 |
| NG app equivalent | Toolkits & Indexes → New toolkit → GitHub → same steps |
| Spec | [`UJ-TOOLFORM-001-toolkit-name-required.js`](../../specs/toolform/journeys/UJ-TOOLFORM-001-toolkit-name-required.js) · `./run.sh UJ-TOOLFORM-001` from `specs/toolform/` |
| Evidence (latest run) | [UJ-TOOLFORM-001 evidence](../../evidence/toolform/UJ-TOOLFORM-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolform.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Preconditions: a GitHub configuration exists; nothing is seeded | AQA_FLOW_GH preselected | the form preselects a GitHub configuration | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolform/UJ-TOOLFORM-001-0.png) |
| 1 | Toolkits & Indexes → New toolkit → GitHub | form "New GitHub Toolkit", Toolkit Name empty | the form opens, Toolkit Name is empty | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolform/UJ-TOOLFORM-001-1.png) |
| 2 | Fill Repository, leave Toolkit Name empty | Save is enabled | Toolkit Name is still empty | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolform/UJ-TOOLFORM-001-2.png) |
| 3 | Click Save | red "Field is required" under Toolkit Name; stays on the create page ([j1-3-required.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolform/old-j1-3-required.png)) | the form shows a "required" message for Toolkit Name and stays on the create page | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolform/UJ-TOOLFORM-001-3.png) |
| 4 | Back to the toolkit list | no new toolkit | the number of cards is unchanged | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolform/UJ-TOOLFORM-001-4.png) |
| 5 | Control: fill a name and Save | toolkit is created | the toolkit opens and its page shows the name | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolform/UJ-TOOLFORM-001-5.png) |

Docs vs observed: TMS ELITEA-2577 says "Toolkit Name is required", save prevented: the old app matches.

Control run for J1: step 5 uses the same form with a name. If step 5 fails too, the cause is the fixture or the environment, not the missing-name check.

Known defect: D1 (demo-elitea/toolkit-forms-j5/bug-draft-T1-empty-toolkit-name.md).
