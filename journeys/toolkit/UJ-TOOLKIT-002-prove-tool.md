---
id: "UJ-TOOLKIT-002"
title: "Prove a tool works before anyone relies on it: test a read tool, copy the result, find the run in history"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J2"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-002-prove-tool.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4758 (copy icons, auto), ELITEA-3981, ELITEA-3984 (formatted summary in toolkit Run History, crit), `test_toolkit_test_result_copy_icons.py`"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-002 — Prove a tool works before anyone relies on it: test a read tool, copy the result, find the run in history

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Prove a tool works before anyone relies on it: run a read tool from the toolkit's Test page, copy the result, find the run in Run History with its parameters and output |
| Old app path | toolkit → Test toolkit → tool → Run Test; result copy icons; Run history (`/history`, row → run detail) |
| Old TMS / auto cases | ELITEA-4758 (copy icons, auto), ELITEA-3981, ELITEA-3984 (formatted summary in toolkit Run History, crit), `test_toolkit_test_result_copy_icons.py` |
| NG app equivalent | toolkit page → Test settings pane → RUN TOOL; Run history (clock icon) |
| Spec | [`UJ-TOOLKIT-002-prove-tool.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-002-prove-tool.js) · `./run.sh UJ-TOOLKIT-002` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-002 evidence](../../evidence/toolkit/UJ-TOOLKIT-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): a GitHub toolkit `qa5-tk-j2-<run>` with the J1 credential pattern (project secret `qa5_tk_github_token`), repository, `read_file` + `list_branches_in_repo` | old: fixture `qa5-tk-j2-old` (id 552) seeded the same way | fixtures exist | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-0.png) |
| 1 | Open the toolkit; the Test pane lists its tools | Test toolkit page: tool chips ([j2-1-test.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j2-1-test.png)) | the Test settings pane offers the tool picker with Read file and List branches in repo | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-1.png) |
| 2 | Pick Read file → File Path `qa5-tk/marker.md` → Run | Read file form: File Path*, Branch, Repo Name, Start/End line ([j2-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j2-2-form.png)) | the result shows `Marker: QA5-TK-4101` | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-2.png) |
| 3 | Copy the result | Copy markdown and Copy text icons under the result; Copy text → toast "Text copied to clipboard." ([j2-3-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j2-3-result.png), [j2-4-copy.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j2-4-copy.png)) | a copy control is offered on the result; using it confirms the copy and the clipboard holds the marker | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-3.png) |
| 4 | Run a second tool (List branches in repo) | (old: same Test page) | the result lists `main` | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-4.png) |
| 5 | Open Run History | lists the runs "Read file · Success · duration" ([j2-5-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j2-5-history.png)) | the history lists the Test runs just made (⚠ new docs: "There's no history of individual Test tools runs"; the History shows only past *conversations*: a documented parity difference, asserted as info) | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-5.png) |
| 6 | Open the run | "Calling 'read_file' with parameters: {file_path}" + output with the marker ([j2-6-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j2-6-run.png)) | (only if step 5 lists the run) the trace shows `read_file`, its `file_path` parameter and the marker | `evidence/j2-6.png` |

Docs vs observed: none in the old app. ⚠ New docs (`how-tos/credentials-toolkits/test-toolkit-tools.mdx`) say Test-tools runs are **not** kept in History, so the old app's Run-History-of-tests is intentionally gone. The spec records it as a parity difference, not a defect.

Control run for J2: the copy check fails? Copy the same text from a chat reply (chat messages have copy actions) to show the clipboard works in this browser. History empty? Open the History of toolkit 3, which lists older conversations, to show the panel itself works.
