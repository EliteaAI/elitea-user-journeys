# UJ-TOOLKIT-006 — Write tools ask before they change a real system: latest run

**KNOWN** · run `12141312` · published 2026-12-14 09:21 UTC · SamvelSimonyan · round · demo.elitea.ai 16 · journey verdict **KNOWN (D3)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-006](../../journeys/toolkit/UJ-TOOLKIT-006-sensitive-writes.md) · spec: [UJ-TOOLKIT-006-sensitive-writes.js](../../specs/toolkit/journeys/UJ-TOOLKIT-006-sensitive-writes.js) · report: [2026-12-11-SamvelSimonyan.md](../../reports/toolkit/2026-12-11-SamvelSimonyan.md) · [history](../../history/toolkit/UJ-TOOLKIT-006.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-006-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D3** reproduced

## Step 0 ✔ Seed (API): credential, bucket file, 3 toolkits; agent 1 = GitHub + Confluence, agent 2 = Artifact

- ✔ all fixtures exist (GitHub file, 2 pages, bucket file; GitHub + Confluence on agent 1, Artifact on agent 2) → "{\"credential\":201,\"bucket\":200,\"upload\":201,\"links\":\"201/201/201\",\"page_upd_readable\":true,\"gh_file\":true}"

![UJ-TOOLKIT-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-0.png)

## Step 1 ✔ Non-sensitive write: update the Confluence page runs with no card and the page has the new marker

- ✔ no approval card for update_page_by_id (not in the sensitive list) → "no card"
- ✔ the page now holds "QA5-TK-6-12141312-v1-v2" → "\"Marker: QA5-TK-6-12141312-v1-v2\\n\""

![UJ-TOOLKIT-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-1.png)
![UJ-TOOLKIT-006-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-1-reply.png)

## Step 2 ✔ Sensitive: delete the Confluence page to a card with confluence.delete_page and its id to Authorize to the page is gone

- ✔ a sensitive-action card appears for delete_page → "⚠️ Sensitive Action Authorization Required Agent is about to perform: qa5-tk-j6-conf-12141312.delete_page Parameters ▾ page_id: 226459672 EPAM requires approval before running the sensitive action 'qa5-tk-j6-conf-12141312.delete_page'. Authorize Block Block wi"
- ✔ the card names the toolkit (its name), the page id, and offers Authorize / Block / Block with Comment → "⚠️ Sensitive Action Authorization Required Agent is about to perform: qa5-tk-j6-conf-12141312.delete_page Parameters ▾ page_id: 226459672 EPAM requires approval before running the sensitive action 'qa5-tk-j6-conf-12141312.delete_page'. Authorize Block Block with Comment"
- ✔ while the card waits the page still exists → "\"Delete me QA5-TK-6-12141312-v1\\n\""
- ✔ after Authorize the agent reports the page deleted → "Tool returned: “Page with ID 226459672 has been successfully deleted.”"
- ℹ reply → "Tool returned: “Page with ID 226459672 has been successfully deleted.”"

![UJ-TOOLKIT-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-2.png)
![UJ-TOOLKIT-006-2-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-2-card.png)
![UJ-TOOLKIT-006-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-2-reply.png)

## Step 3 ✔ Sensitive: delete the GitHub file to card to Block with Comment to the file survives and the agent repeats the comment

- ✔ a sensitive-action card appears for github delete_file with the path → "⚠️ Sensitive Action Authorization Required Agent is about to perform: qa5-tk-j6-gh-12141312.delete_file Parameters ▾ branch: main file_path: qa5-tk/j6-12141312.md EPAM requires approval before running the sensitive action 'qa5-tk-j6-gh-12141312.delete_file'. A"
- ✔ the file is still in the repository → "qa5-tk/j6-12141312.md"
- ✔ the agent repeats the comment reference → "The deletion was blocked and not executed. The blocker said: “Keep this file, it is reference QA5-HOLD-12141312.”"

![UJ-TOOLKIT-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-3.png)
![UJ-TOOLKIT-006-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-3-card.png)
![UJ-TOOLKIT-006-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-3-reply.png)

## Step 4 ✔ Sensitive: delete the bucket file to card to Block to the file survives and the agent can still use other tools

- ✔ a sensitive-action card appears for artifact delete_file with the file name → "⚠️ Sensitive Action Authorization Required Agent is about to perform: qa5-tk-j6-art-12141312.delete_file Parameters ▾ bucket_name: qa5-tk-j6-art-12141312 filename: qa5-j6-12141312.txt EPAM requires approval before running the sensitive action 'qa5-tk-j6-art-12"
- ✔ the bucket file is still there → "qa5-j6-12141312.txt"
- ✔ after the block the agent continues the turn and runs list_files → "Delete was blocked: “denied by user”; qa5-j6-12141312.txt was not deleted. Listing failed: “Could not list the files: no such file or bucket. Check the name with list_files.”"
- ℹ list_files after the block named the file (run 12141248: yes; run 12141301: "no such file or bucket") → {"named": true}

![UJ-TOOLKIT-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-4.png)
![UJ-TOOLKIT-006-4-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-4-card.png)
![UJ-TOOLKIT-006-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-4-reply.png)

## Step 5 ✔ Test pane: github delete_file of the same file — does it ask? (observe and record)

- ℹ Test pane delete_file (API_CONTRACT: test_tool does not send the sensitive gate) → {"outcome": "result", "result": "The tool \"delete_file\" is marked sensitive by this deployment's tool policy and needs a confirmation this route cannot ask for, so it was not run.", "file_still_there": true}
- ✔ the Test pane runs the tool and shows an outcome (an approval card or a result) → "result"

![UJ-TOOLKIT-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-5.png)
![UJ-TOOLKIT-006-5-test-pane.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-5-test-pane.png)

## Step 6 ✘ Two toolkits with the same tool name on one agent (GitHub read_file + Artifact read_file): the chat still answers

- ℹ reply → "Elitea Request refused by policy The model service rejected this request. Check the selected model and its settings, or ask an administrator to inspect the execution logs. Details for support 2 minutes ago"
- ✘ the agent answers with the marker (old app: same setup answers, old/j6-0-overlap.png) `[D3]` → "Elitea Request refused by policy The model service rejected this request. Check the selected model and its settings, or ask an administrator to inspect the execution logs. Details for support 2 minutes ago"
- ℹ cleanup agent3 → 204
- ℹ cleanup agent2 → 204
- ℹ cleanup agent → 204
- ℹ cleanup toolkit 80 → 204
- ℹ cleanup toolkit 81 → 204
- ℹ cleanup toolkit 82 → 204
- ℹ cleanup toolkit 83 → 204
- ℹ cleanup toolkit 84 → 204
- ℹ cleanup bucket → 204
- ℹ cleanup credential → 204

![UJ-TOOLKIT-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-6.png)
![UJ-TOOLKIT-006-6-overlap.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-006-6-overlap.png)

