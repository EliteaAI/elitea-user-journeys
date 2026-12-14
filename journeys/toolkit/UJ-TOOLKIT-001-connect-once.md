---
id: "UJ-TOOLKIT-001"
title: "Connect a system once: a GitHub toolkit with its credential, tools, save, reopen"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J1"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-001-connect-once.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "toolkits-UI (16 crit), `test_toolkit_parameterized.py`, `test_credential_required_fields_validation.py`"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-001 — Connect a system once: a GitHub toolkit with its credential, tools, save, reopen

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Connect a system once: create a GitHub toolkit, make its credential from inside the form, pick tools, save, reopen, prove it reads the repo |
| Old app path | Toolkits → + → GitHub; credential menu → New private github credentials (new tab) |
| Old TMS / auto cases | toolkits-UI (16 crit), `test_toolkit_parameterized.py`, `test_credential_required_fields_validation.py` |
| NG app equivalent | `/app/toolkits/all` → **+ New toolkit** → GitHub |
| Spec | [`UJ-TOOLKIT-001-connect-once.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-001-connect-once.js) · `./run.sh UJ-TOOLKIT-001` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-001 evidence](../../evidence/toolkit/UJ-TOOLKIT-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): project secret `qa5_tk_github_token` (from the QA's `.env`, done once, outside the spec); repo file `qa5-tk/marker.md` with `Marker: QA5-TK-4101` | not observed (fixtures only) | fixtures exist | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-0.png) |
| 1 | Toolkits & Indexes → **+ New toolkit** (docs: "+ Add") → search "GitHub" → pick the GitHub tile | Choose the toolkit type, search, categories; the GitHub tile opens "New GitHub Toolkit" ([j1-0-types.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-0-types.png), [j1-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-1-form.png)) | the create form shows Toolkit Name, Description, Github Configuration, Embedding Model, Repository, branches and a TOOLS section | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-1.png) |
| 2 | Open the Github Configuration menu → **New private github credentials** | menu: CREATE "New private github credentials", SAVED list ([j1-2-cred-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-2-cred-menu.png)); a new tab opens `credentials/create-credential/github` ([j1-3-new-cred.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-3-new-cred.png)) | the menu offers the create row and saved credentials with status; a new tab opens the GitHub credential form | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-2.png) |
| 3 | In the new tab: name `qa5-tk-cred-<run>`, Token, Access Token = Secret `qa5_tk_github_token`, **Test connection**, **Save**; close the tab | Display Name, ID, Base Url, Auth method ([j1-3-new-cred.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-3-new-cred.png)) | Test connection says the connection works; Save creates the credential | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-3.png) |
| 4 | Back in the toolkit: refresh the credentials, pick `qa5-tk-cred-<run>` (no warning icon), Name `qa5-tk-j1-<run>`, Repository, tick Read file + List branches, **Save** | Save ([j1-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-1-form.png)) | the toolkit saves and opens its detail page; the tools count shows 2 / 45 | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-4.png) |
| 5 | Reopen it from the Toolkits list | — | the card is in the list; the detail page shows the same name, credential, repository and tool selection (2 tools ticked) | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-5.png) |
| 6 | Switch to **Raw JSON** | Raw JSON view with name, settings, repository, selected_tools ([j1-7-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-7-raw.png)) | the JSON shows the same name, `repository`, the credential's `elitea_title` and both selected tools | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-6.png) |
| 7 | Back to Form, edit Description (unsaved), **Cancel**/Discard | Discard reverts the field to the saved value, no dialog ([j1-6-discarded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-6-discarded.png)) | Save becomes active while dirty; Cancel reverts the description to the saved value | [j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-7.png) |
| 8 | **Test** → Read file `qa5-tk/marker.md` → Run | (old: Test toolkit button) | the result shows `Marker: QA5-TK-4101`, which proves the credential and repository work end to end | [j1-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-8.png) |

Docs vs observed: old docs say "Discard"; the new app's button is **Cancel** (parity difference, label only). The old app keeps an unsaved edit across a reload, as a local draft ([j1-5-dirty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j1-5-dirty.png)), which is not part of the expectation.

Control run for J1: if the toolkit can't read the file, run the same Read file in the Test pane of the existing toolkit 3 (`github`, credential `Github`). If that works, the new credential or toolkit is the cause; if not, it's the env/worker.
