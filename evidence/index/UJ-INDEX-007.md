# UJ-INDEX-007 — Chunk size follows the per-type config: latest run

**Corresponds to Old app** · run `12211241` · published 2026-12-21 13:10 UTC · Sshchornyi · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-INDEX-007](../../journeys/index/UJ-INDEX-007-chunking-config.md) · spec: [UJ-INDEX-007-chunking-config.js](../../specs/index/journeys/UJ-INDEX-007-chunking-config.js) · report: [2026-12-21-1310-Sshchornyi-rerun.md](../../reports/index/2026-12-21-1310-Sshchornyi-rerun.md) · [history](../../history/index/UJ-INDEX-007.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-007-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D7** not reproduced

## Step 0 ✔ Seed the bucket with docx, md, xlsx and a toolkit

- ℹ upload statuses → [201, 201, 201]
- ✔ 3 fixture files uploaded → [201, 201, 201]

![UJ-INDEX-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-0.png)

## Step 1 ✔ Add index → Chunking Config shows the defaults

- ℹ editor start → "{ \".asm\": { \"max_tokens\": 512 }, \".bash\": { \"max_tokens\": 512 }, \".bat\": { \"max_tokens\": 512 }, \".bmp\": { \"max_tokens\": 512, \"prompt\": \"\", \"use_default_prompt\": true, \"use_llm\": true }, \".c\": { \"max_t"
- ✔ Chunking Config editor shows 512 defaults for text types → "{ \".asm\": { \"max_tokens\": 512 }, \".bash\": { \"max_tokens\": 512 }, \".bat\": { \"max_tokens\": 512 }, \".bmp\": { \"max_tokens\": 512, \"prompt\": \"\", \"use_default_prompt\":"

![UJ-INDEX-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-1.png)

## Step 2 ✔ Replace the config with per-type limits; name the index; Index

- ℹ editor after → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"max_tokens\":600,\"header_row_number\":1}}"
- ✔ editor holds exactly the three types → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"max_tokens\":600,\"header_row_number\":1}}"

![UJ-INDEX-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-2.png)
![UJ-INDEX-007-2-config.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-2-config.png)

## Step 3 ✔ Wait for completion: 3 files indexed

- ℹ page → "Toolkits & Indexes QA5-chunk-tk-12211241 Configuration Indexes Save Discard INDEXES qa5-chunk-12211241 21.12.2026 0 / 3 qa5-chunk-12211241 Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1 {} Full Text Search 1 {} Output Fields 1 [
- ✔ no Failed state → "Toolkits & Indexes QA5-chunk-tk-12211241 Configuration Indexes Save Discard INDEXES qa5-chunk-12211241 21.12.2026 0 / 3 qa5-chunk-12211241 Schedule Reindex Delete Run Configuration History Tool Search"
- ✔ 3 files indexed (docx, md, xlsx) `[D7]` → "counter=\"0 / 3\""

![UJ-INDEX-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-3.png)

## Step 4 ✔ Configuration tab shows the entered config

- ℹ saved config → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"header_row_number\":1,\"max_tokens\":600}}"
- ✔ saved config has .docx 100, .md 300, .xlsx 600 → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"header_row_number\":1,\"max_tokens\":600}}"
- ✔ defaults (.png) not kept → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"header_row_number\":1,\"max_tokens\":600}}"

![UJ-INDEX-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-4.png)

## Step 5 ✔ Search the marker words (Cut Off 0, Search Top 100)

- ℹ chat → "\": \"qa5-chunk-12211241\", \"chunk_id\": 64, \"chunk_type\": \"document\", \"headers\": \"\", \"method_name\": \"text\", \"object_key\": \"qa5-chunk.docx\", \"source\": \"qa5-chunk.docx\", \"title\": \"qa5-chunk.docx\" }, \"page_content\": \" docxword23x36 docxword23x37 docxword23x38 docxword23x39
- ✔ docx marker found, from qa5-chunk.docx `[D7]` → "content\": \" docxword23x36 docxword23x37 docxword23x38 docxword23x39 docxword23x40\\n\\nDOCX paragraph 24: docxword24x01 docxword24x02 docxword24x03 docxword24x04 docxword24x05 docxword24x06 docxword24x07 docxword24x08 docxword24x09 docxword24x10 docxword\", \"score\": 0.6970275640487671 } ] 2 min

![UJ-INDEX-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-5.png)

## Step 6 ✔ Measure chunks per type: docx < md < xlsx

- ℹ stats (marker words per chunk) → {"docx": {"n": 90, "min": 13, "max": 16, "avg": 15}, "md": {"n": 51, "min": 38, "max": 58, "avg": 56}, "xlsx": {"n": 3, "min": 73, "max": 93, "avg": 80}}
- ✔ md chunks respect max_tokens 300 (<= ~70 words) → {"n": 51, "min": 38, "max": 58, "avg": 56}
- ✔ docx chunks respect max_tokens 100 (<= ~25 words) `[D7]` → {"n": 90, "min": 13, "max": 16, "avg": 15}
- ✔ docx chunks smaller than md chunks `[D7]` → {"docx": {"n": 90, "min": 13, "max": 16, "avg": 15}, "md": {"n": 51, "min": 38, "max": 58, "avg": 56}, "xlsx": {"n": 3, "min": 73, "max": 93, "avg": 80}}
- ✔ md chunks smaller than xlsx chunks `[D7]` → {"docx": {"n": 90, "min": 13, "max": 16, "avg": 15}, "md": {"n": 51, "min": 38, "max": 58, "avg": 56}, "xlsx": {"n": 3, "min": 73, "max": 93, "avg": 80}}

![UJ-INDEX-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-6.png)

