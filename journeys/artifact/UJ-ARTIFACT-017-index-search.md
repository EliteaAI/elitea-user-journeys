---
id: "UJ-ARTIFACT-017"
title: "Index a bucket and search it (Indexes tab, reindex, search from the index page and from a chat)"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J17"
spec: "specs/artifact/journeys/UJ-ARTIFACT-017-index-search.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS ELITEA-0288, 0289, 0290, 3995"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-017 — Index a bucket and search it (Indexes tab, reindex, search from the index page and from a chat)

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Index a bucket and search it: Add index in the toolkit's Indexes tab, search the index, reindex after a new file, search from an agent chat |
| Old app path | Toolkits & Indexes → toolkit → Indexes → + Index; Run view (Search Index); Reindex; agent chat with search_index |
| Old TMS / auto cases | TMS ELITEA-0288, 0289, 0290, 3995 |
| NG app equivalent | same tab and views; the index is started from the tab (index_data is not a chat tool) |
| Spec | [`UJ-ARTIFACT-017-index-search.js`](../../specs/artifact/journeys/UJ-ARTIFACT-017-index-search.js) · `./run.sh UJ-ARTIFACT-017` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-017 evidence](../../evidence/artifact/UJ-ARTIFACT-017.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**What the new app does differently by design.** `index_data` is not a chat tool in the new app (the worker answers "starting an index run is not a chat tool on this worker; use the toolkit's index action"). The index is started from the toolkit's **Indexes** tab, as in the old app. Since 2026-12-11 (#3474) the tab disables **Add index** ("Enable the “Index data” tool to activate indexing") when the toolkit selects tools but not Index data, so the spec's toolkit selects it. Searching from a chat uses `search_index`. This is the same for every indexing toolkit (Confluence, Jira, GitHub …).

**Preconditions.** A project where the user may create and delete buckets, toolkits and agents; an embedding model (`text-embedding-3-small`) and a vector store for the project; a tool-calling default model; English UI; Chrome. Test data: bucket `qa5-idx-<run>` with `subfolder/file1.txt` (`hello from subfolder`, `Seal: IDX-<run>-A`), `subfolder/file2.txt` (`index test content`, `-B`) and `qa5-root.txt` (`pineapple pizza`, `-R`); Artifact toolkit `QA5-idx-tk-<run>` over that bucket with embedding model `text-embedding-3-small` and the tools `list_files`, `read_file`, `list_indexes`, `search_index`, `remove_index`; agent `QA5-idx-agent-<run>` with the toolkit. Created over the API before the steps (not a user step) and deleted afterwards. The old app also needs the vector store configuration `elitea-pgvector` on the toolkit.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open the toolkit and its **Indexes** tab. Click **Add index**, enter `idx1` as the name and click **Index** | The form has Index Name, Folder and Chunking Config. The index row shows 3 files indexed: the files of the subfolder, not the folder (0288) | form with Index Name, Clean Index, Progress Step, Chunking Config, **Folder**, Include/Skip Extensions; *Index is ready! 3 files indexed*; skipped 0 |
| 2 | On the index page choose the tool Search Index, enter the query `hello from subfolder` and click Run | The best hit is `subfolder/file1.txt` with its text and `Seal`. No hit is a folder | best chunk file1 score 0.75, then file2 0.24 and the root file 0.21; each hit has page_content, name and link |
| 3 | Upload `subfolder/deep/qa5-late.txt` to the bucket. On the index page open the Configuration view, click **Reindex** and confirm | A confirmation dialog opens. The index then counts 4 files (0289) | *1 file indexed, 3 unchanged*; Files reindexed 4 |
| 4 | Open a chat with the agent. Ask it to run `search_index` on the index `idx1` with the query and quote the file name and the Seal | The reply names `file1.txt` and quotes `Seal: IDX-<run>-A` | tool call search_index; answer *subfolder/file1.txt (score 0.75), Seal: IDX-<run>-A* |
| 5 | Create a second toolkit with the tools `list_files`, `read_file` and **Index data**. Attach it to an agent. Ask the agent to list the files | The agent lists the files (the unsupported tool does not stop the chat) | not part of the old app: `index_data` is a chat tool there |

Differences in the new app (not part of the expected result): the search works as in the old app (score 0.69 against 0.75, same order); the counter reads `0 / 3` and `0 / 4` (reindexed / total indexed). Reindex is disabled in the Run view and available in the Configuration view. **D19 (step 5):** with Index data ticked in the toolkit, every chat of the agent ends with "Request refused by policy" (`MODEL_REQUEST_REJECTED`) and no answer; the chat also shows "Tool …index_data: starting an index run is not a chat tool on this worker". The retest is in elitea-ng/elitea-platform#2135. Without Index data in the toolkit the chat works (step 4).

Old-app notes: (a) docs say the Artifact index has no folder parameter, but the form has a **Folder** field (toolkit-types.md in EliteaSkills is wrong); (b) a direct `goto` shows "Could not load your projects" again — click the project selector and pick the project, then Artifacts; (c) after Index the activity log shows the raw index_data JSON report. The pgvector collection `idx1` may remain in the shared database of the old app (the toolkit delete does not call remove_index).
