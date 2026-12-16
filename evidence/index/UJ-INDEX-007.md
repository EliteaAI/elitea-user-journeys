# UJ-INDEX-007 — Chunk size follows the per-type config: latest run

**KNOWN** · run `12151119` · published 2026-12-16 12:17 UTC · Sshchornyi · round · demo.elitea.ai 17 · journey verdict **?** · old app **WORKS** · priority 1

Journey: [UJ-INDEX-007](../../journeys/index/UJ-INDEX-007-chunking-config.md) · spec: [UJ-INDEX-007-chunking-config.js](../../specs/index/journeys/UJ-INDEX-007-chunking-config.js) · report: [2026-12-09-Sshchornyi.md](../../reports/index/2026-12-09-Sshchornyi.md) · [history](../../history/index/UJ-INDEX-007.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-007-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D7** reproduced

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

## Step 3 ✘ Wait for completion: 3 files indexed

- ℹ page → "Toolkits & Indexes QA5-chunk-tk-12151119 Configuration Indexes Save Cancel INDEXES qa5-chunk-12151119 15.12.2026 0 / 1 2 qa5-chunk-12151119 Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1 {} Full Text Search 1 {} Output Fields 1 
- ✔ no Failed state → "Toolkits & Indexes QA5-chunk-tk-12151119 Configuration Indexes Save Cancel INDEXES qa5-chunk-12151119 15.12.2026 0 / 1 2 qa5-chunk-12151119 Schedule Reindex Delete Run Configuration History Tool Searc"
- ✘ 3 files indexed (docx, md, xlsx) `[D7]` → "counter=\"0 / 1\""

![UJ-INDEX-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-3.png)

## Step 4 ✔ Configuration tab shows the entered config

- ℹ saved config → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"header_row_number\":1,\"max_tokens\":600}}"
- ✔ saved config has .docx 100, .md 300, .xlsx 600 → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"header_row_number\":1,\"max_tokens\":600}}"
- ✔ defaults (.png) not kept → "{\".docx\":{\"max_tokens\":100},\".md\":{\"max_tokens\":300},\".xlsx\":{\"header_row_number\":1,\"max_tokens\":600}}"

![UJ-INDEX-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-4.png)

## Step 5 ✘ Search the marker words (Cut Off 0, Search Top 100)

- ℹ chat → "4x06 mdword14x07 mdword14x08 mdword14x09 mdword14x10 mdword14x11 mdword14x12 mdword14x13 mdword14x14 mdword14x15 mdword14x16 mdword14x17 mdword14x18 mdword14x19 mdword14x20 mdword14x21 mdword14x22 mdword14x23 mdword14x24 mdword14x25 mdword14x26 mdword14x27 mdword14x28 mdword14x29 mdword14x30 mdword
- ✘ docx marker found, from qa5-chunk.docx `[D7]` → "ord14x23 mdword14x24 mdword14x25 mdword14x26 mdword14x27 mdword14x28 mdword14x29 mdword14x30 mdword14x31 mdword14x32 mdword14x33 mdword14x34 mdword14x35 mdword14x36 mdword14x37 mdword14x38 mdword14x39 mdword14x40 \\nMD paragraph 15: mdword15x01 mdword15\", \"score\": 0.4492473602294922 } ] 2 minute

![UJ-INDEX-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-5.png)

## Step 6 ✘ Measure chunks per type: docx < md < xlsx

- ℹ stats (marker words per chunk) → {"docx": null, "md": {"n": 90, "min": 38, "max": 58, "avg": 57}, "xlsx": null}
- ✔ md chunks respect max_tokens 300 (<= ~70 words) → {"n": 90, "min": 38, "max": 58, "avg": 57}
- ✘ docx chunks respect max_tokens 100 (<= ~25 words) `[D7]`
- ✘ docx chunks smaller than md chunks `[D7]` → {"docx": null, "md": {"n": 90, "min": 38, "max": 58, "avg": 57}, "xlsx": null}
- ✘ md chunks smaller than xlsx chunks `[D7]` → {"docx": null, "md": {"n": 90, "min": 38, "max": 58, "avg": 57}, "xlsx": null}

![UJ-INDEX-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-007-6.png)

