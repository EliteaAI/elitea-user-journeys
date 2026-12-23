# UJ-TOOLKIT-005 — Give least privilege: tool groups, search, save; the agent can't use a tool that is off: latest run

**Corresponds to Old app** · run `12210903` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-005](../../journeys/toolkit/UJ-TOOLKIT-005-least-privilege.md) · spec: [UJ-TOOLKIT-005-least-privilege.js](../../specs/toolkit/journeys/UJ-TOOLKIT-005-least-privilege.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-005.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-005-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed (API): credential, GitHub toolkit with Read file only, agent with the toolkit

- ✔ fixtures exist → "201/201/201"

![UJ-TOOLKIT-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-0.png)

## Step 1 ✔ Open the toolkit: tools come in 4 groups (Read / Create & update / Delete / Execute) with counts

- ✔ the 4 groups are shown with counts → "{\"read\":\"1 / 31\",\"cu\":\"0 / 13\",\"del\":\"0 / 3\",\"ex\":\"0 / 2\"}"
- ✔ Read counts 1 selected (read_file), the header 1 → "1 / 31 · TOOLS 1/49"

![UJ-TOOLKIT-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-1.png)
![UJ-TOOLKIT-005-1-groups.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-1-groups.png)

## Step 2 ✔ Select the whole Read group by its header checkbox

- ✔ the Read header selects every Read tool → "31 / 31 · TOOLS 31/49"
- ✔ Create & update, Delete, Execute stay at 0 → "0 / 13 · 0 / 3 · 0 / 2"

![UJ-TOOLKIT-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-2.png)
![UJ-TOOLKIT-005-2-read-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-2-read-all.png)

## Step 3 ✔ Search "delete", pick Delete file, clear the search: the Read selection is kept

- ✔ after the search, Read is still all selected and Delete counts 1 → "TOOLS 31/49 → TOOLS 32/49 · read 31 / 31 · delete 1 / 3"

![UJ-TOOLKIT-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-3.png)
![UJ-TOOLKIT-005-3-after-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-3-after-search.png)
![UJ-TOOLKIT-005-3-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-3-search.png)

## Step 4 ✔ Save, reload: the selection is kept

- ℹ saved selected_tools → ["delete_file", "get_check_runs_for_ref", "get_combined_status_for_ref", "get_commit_changes", "get_commits", "get_commits_diff", "get_files_from_directory", "get_issue", "get_issues", "get_me", "get_pull_request", "get_workflow_logs", "get_workflow_runs", "get_workflow_status", "grep_file", "list_b
- ✔ Save succeeds → 200
- ✔ after reload the counts are the same → "TOOLS 32/49 → TOOLS 32/49 · read 31 / 31 · delete 1 / 3 · create&update 0 / 13"
- ✔ create_file is not among the saved tools; delete_file is → "32 tools"

![UJ-TOOLKIT-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-4.png)
![UJ-TOOLKIT-005-4-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-4-reload.png)

## Step 5 ✔ Chat with the agent: ask for create_file (not selected): it says the tool is not available and does not create

- ✔ the agent says it has no create_file tool → "I don’t have a create_file tool, so I can’t create qa5-tk/j5-new.md.\n\nGitHub tools available: repository/file reading and search, branch/commit/diff inspection, issue/PR and review inspection, CI/workflow status/log inspection, project inspection, and delete_file (the only file-mutation tool avai
- ✔ no create_file call in the run → "Elitea Worked for <1s I don’t have a create_file tool, so I can’t create qa5-tk/j5-new.md. GitHub tools available: repository/file reading and search, branch/commit/diff inspection, issue/PR and review inspection, CI/workflow status/log inspection, project inspection, and delete_file (the only file
- ℹ the agent card on the agent page → "checked in step 6"

![UJ-TOOLKIT-005-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-5.png)
![UJ-TOOLKIT-005-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-5-reply.png)

## Step 6 ✔ The agent page: the toolkit card shows the toolkit with its tools

- ✔ the toolkit card is on the agent → "qa5-tk-j5-12210903 Show tools"
- ℹ fixtures kept (test data, per the QA) → {"toolkit": "261", "credential": "31", "agent": "261"}

![UJ-TOOLKIT-005-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-6.png)
![UJ-TOOLKIT-005-6-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-6-card.png)

