# UJ-TOOLKIT-008 — Find answers in the indexed data, from tools and from an agent: latest run

**Corresponds to Old app** · run `12181709` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D6)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-008](../../journeys/toolkit/UJ-TOOLKIT-008-index-search.md) · spec: [UJ-TOOLKIT-008-index-search.js](../../specs/toolkit/journeys/UJ-TOOLKIT-008-index-search.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-008.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-008-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D6** not reproduced

## Step 0 ✔ Seed (API): credential, GitHub toolkit with index and search tools on branch qa5-tk-j7; read the live alpha marker

- ℹ alpha.md marker on the branch → "QA5-TK-7-12181630-v2"
- ✔ credential, toolkit and alpha marker → "201/201/QA5-TK-7-12181630-v2"

![UJ-TOOLKIT-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-0.png)

## Step 1 ✔ Indexes: "qa5a12181709" (qa5-tk-idx/*) and "qa5m12181709" (qa5-tk-idx/*.md)

- ✔ the two indexes count 3 and 2 documents → "0 / 3 · 0 / 2"

![UJ-TOOLKIT-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-1.png)
![UJ-TOOLKIT-008-1-indexes.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-1-indexes.png)

## Step 2 ✔ Search Index on both indexes: alpha's marker found; the *.md index does not return gamma.txt

- ℹ Search Index: index shown in the panel for the gamma run → ["qa5m12181709", "qa5a12181709", "qa5a12181709"]
- ℹ Search Index: gamma.txt hits in the same search over the API → 5
- ✔ Search Index: the all-files index returns alpha.md / its marker → "Assistant Tool result: [ { \"metadata\": { \"branch\": \"qa5-tk-j7\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"commit_hash\": \"43647a72d914fe5aac27737917796d097791b6a4df14eed8dd44867b81947092\", \"file_path\": \"qa5-tk-idx/alpha.md\", \"filename\": \"qa5-tk-idx/alpha.md\", \"headers\": \"A
- ✔ Search Index: the all-files index can return gamma.txt → "qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/
- ✔ Search Index: the *.md index never returns gamma.txt → "qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md"

![UJ-TOOLKIT-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-2.png)
![UJ-TOOLKIT-008-2-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-2-all.png)
![UJ-TOOLKIT-008-2-md.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-2-md.png)

## Step 3 ✔ Stepback Search Index on both indexes: alpha's marker found; the *.md index does not return gamma.txt

- ℹ Stepback Search Index: index shown in the panel for the gamma run → ["qa5m12181709", "qa5a12181709", "qa5a12181709"]
- ℹ Stepback Search Index: gamma.txt hits in the same search over the API → ""
- ✔ Stepback Search Index: the all-files index returns alpha.md / its marker `[D6]` → "Assistant Tool result: \"Found 3 documents matching the query\\n[\\n {\\n \\\"metadata\\\": {\\n \\\"branch\\\": \\\"qa5-tk-j7\\\",\\n \\\"chunk_id\\\": 1,\\n \\\"chunk_type\\\": \\\"document\\\",\\n \\\"commit_hash\\\": \\\"43647a72d914fe5aac27737917796d097791b6a4df14eed8dd44867b81947092\\\",\\n \
- ✔ Stepback Search Index: the all-files index can return gamma.txt `[D6]` → "qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/gamma.txt · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/
- ✔ Stepback Search Index: the *.md index never returns gamma.txt → "qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/alpha.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md · qa5-tk-idx/beta.md"

![UJ-TOOLKIT-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-3.png)
![UJ-TOOLKIT-008-3-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-3-all.png)
![UJ-TOOLKIT-008-3-md.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-3-md.png)

## Step 4 ✔ Stepback Summary Index on both indexes: alpha's marker found; the *.md index does not return gamma.txt

- ℹ Stepback Summary Index: index shown in the panel for the gamma run → ["qa5m12181709", "qa5a12181709", "qa5a12181709"]
- ℹ Stepback Summary Index: gamma.txt hits in the same search over the API → ""
- ✔ Stepback Summary Index: the all-files index returns alpha.md / its marker `[D6]` → "Assistant Tool result: \"## Answer\\nQA5-TK-7-12181630-v2 is the reference in the Alpha notes, which concern the toolkit index journey.\\n\\n## Score\\n100\\n\\n## Citations\\n- qa5-tk-idx/alpha.md (0.4774754047393799)\\n\\n## Explanation\\nThe Alpha document explicitly states the reference `QA5-TK
- ✔ Stepback Summary Index: the all-files index can return gamma.txt `[D6]` → "qa5-tk-idx/gamma.txt"
- ✔ Stepback Summary Index: the *.md index never returns gamma.txt → "qa5-tk-idx/alpha.md · qa5-tk-idx/beta.md"

![UJ-TOOLKIT-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-4.png)
![UJ-TOOLKIT-008-4-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-4-all.png)
![UJ-TOOLKIT-008-4-md.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-4-md.png)

## Step 5 ✔ An agent with a search-only toolkit (no Index data) answers from the index in chat

- ℹ the toolkit keeps only the search tools for the agent (Index data off) → 200
- ✔ the agent reply quotes the alpha marker from the index → "Ref: QA5-TK-7-12181630-v2"
- ℹ tool calls seen in the reply → []

![UJ-TOOLKIT-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-5.png)
![UJ-TOOLKIT-008-5-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-5-agent.png)

## Step 6 ✔ Delete "qa5m12181709": it leaves the Indexes panel; "qa5a12181709" stays

- ℹ Delete is enabled with Remove index on → true
- ✔ the deleted index is gone and the other stays → "Toolkits & Indexes qa5-tk-j8-12181709 Configuration Indexes Save Discard INDEXES qa5a12181709 18.12.2026 0 / 3 qa5a12181709 Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off "
- ℹ index_meta after delete → ["qa5a12181709", "qa5a12181709", "qa5a12181709", "qa5a12181709", "qa5a12181709", "qa5a12181709"]
- ℹ fixtures kept (test data, per the QA) → {"toolkit": "248", "credential": "23", "agent": "252"}

![UJ-TOOLKIT-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-6.png)
![UJ-TOOLKIT-008-6-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-6-after.png)
![UJ-TOOLKIT-008-6-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-6-confirm.png)

