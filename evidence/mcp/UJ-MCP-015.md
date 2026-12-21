# UJ-MCP-015 — Update an agent version through the internal MCP with its guarantees: backup, refusal of instruction edits, tags: latest run

**KNOWN** · run `12161227` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-MCP-015](../../journeys/mcp/UJ-MCP-015-internal-mcp-update-version.md) · spec: [UJ-MCP-015-internal-mcp-update-version.js](../../specs/mcp/journeys/UJ-MCP-015-internal-mcp-update-version.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-015.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-015-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **agents-temperature-not-validated** reproduced · **minor-error-text-json-wrapper** reproduced

## Step 0 ✔ Seed fixtures (API): parent agent with toolkit, nested agent, variable and tags

- ✔ fixture has a toolkit, a nested agent, a variable and two tags → "{\"tools\":[\"application:QA5-j15-sub-12161227\",\"artifact:QA5-j15-tk-12161227\"],\"vars\":[\"qa5var=v1\"],\"tags\":\"qa5-old,qa5-two\",\"status\":\"draft\",\"shared\":[null,null]}"
- ✔ fixture has no backup yet → "607:base:draft"

![UJ-MCP-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-0.png)

## Step 1 ✔ 3100: MCP update_version with llm_settings only makes a backup first (API)

- ✔ call succeeds (no isError) → "{\"agent_type\":\"openai\",\"application_id\":\"549\",\"author_id\":\"41\",\"conversation_starters\":[],\"created_at\":\"2026-12-16T06:57:49.802962Z\",\"id\":\"607\",\"instructions\":\""
- ✔ response has mcp_backup_version → "{\"id\":609,\"name\":\"mcp-backup-607-20261216T065758747343Z\"}"
- ✔ exactly one new mcp-backup-* version → "609:mcp-backup-607-20261216T065758747343Z:draft"
- ✔ llm_settings applied to the draft → "{\"max_tokens\":512,\"model_name\":\"global.anthropic.claude-haiku-5-5\",\"model_project_id\":1,\"temperature\":0.7}"

![UJ-MCP-015-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-1.png)

## Step 2 ✘ 3101: MCP update_version with instructions is rejected, nothing changes (API)

- ✔ rejected (isError) and the message names the safe patch tool → "{\"error\":\"Internal MCP instruction changes must use the safe instructions patch tool. Read the version again, then patch it using instructions_sha256.\"}"
- ✘ message is the bare text, as on the current platform (not a {"error": …} JSON object) `[minor-error-text-json-wrapper]` → "{\"error\":\"Internal MCP instruction changes must use the safe instructions patch tool. Read the version again, then patch"
- ✔ no new version → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft"
- ✔ instructions unchanged → "Line one\nRef: QA5-12161227\nLine three"

![UJ-MCP-015-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-2.png)

## Step 3 ✔ 3102: a normal edit of the instructions in the Agent editor saves with no backup (UI + REST)

- ✔ Save is enabled after typing → "Save"
- ✔ the saved instructions contain the typed text → "Line one\nRef: QA5-12161227\nLine three UI-12161227"
- ✔ no mcp-backup version was added by the UI save → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft"
- ✔ direct REST PUT with instructions answers 2xx, no 409 → "201"
- ✔ and adds no backup → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft"

![UJ-MCP-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-3.png)
![UJ-MCP-015-3-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-3-error.png)
![UJ-MCP-015-3-typed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-3-typed.png)

## Step 4 ✔ 3103: a client header claiming internal-MCP origin is ignored on REST (REST)

- ✔ X-Internal-MCP-Request: same result as without the header (2xx, no 409) → "201"
- ✔ X-Internal-MCP-Request: no backup created → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft"
- ✔ X-Elitea-Internal-Mcp: same result as without the header (2xx, no 409) → "201"
- ✔ X-Elitea-Internal-Mcp: no backup created → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft"

![UJ-MCP-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-4.png)

## Step 5 ✘ 3111: a failed MCP edit leaves no orphan backup (API; DB not readable)

- ✘ invalid llm_settings (temperature 99) is rejected `[agents-temperature-not-validated]` → "{\"agent_type\":\"openai\",\"application_id\":\"549\",\"author_id\":\"41\",\"conversation_starters\":[],\"created_at\":\"2026-12-16T06:57:49.802962Z\",\"id\":\"607\",\"instructions\":\""
- ✘ and leaves the version list unchanged (no orphan backup) `[agents-temperature-not-validated]` → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft 613:mcp-backup-607-20261216T065854396266Z:draft"
- ✘ and leaves temperature at 0.5 `[agents-temperature-not-validated]` → "99"
- ✔ agent_type nope: rejected, no backup left → "{\"error\":\"agent_type \\\"nope\\\" is not supported; allowed values are openai, pipeline (omit agent_type for a plain agent)\""
- ✔ tags with null name: rejected, no backup left → "{\"error\":\"tags must contain objects with unique non-empty names and optional object data\"}"
- ✔ variables without name: rejected, no backup left → "{\"error\":\"variables must contain objects with unique non-empty names and string values\"}"

![UJ-MCP-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-5.png)

## Step 6 ✘ 3112: safe patch on a nonexistent version or application (API)

- ✔ nonexistent version: rejected with "not found" → "{\"error\":\"Application version not found\"}"
- ✘ nonexistent version: message is the bare text `[minor-error-text-json-wrapper]` → "{\"error\":\"Application version not found\"}"
- ✔ nonexistent version: no data created → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft 613:mcp-backup-607-20261216T065854396266Z:draft"
- ✔ nonexistent application: rejected with "not found" → "{\"error\":\"Application version not found\"}"
- ✘ nonexistent application: message is the bare text `[minor-error-text-json-wrapper]` → "{\"error\":\"Application version not found\"}"
- ✔ nonexistent application: no data created → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft 613:mcp-backup-607-20261216T065854396266Z:draft"

![UJ-MCP-015-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-6.png)

## Step 7 ✘ 3117: malformed expected_instructions_sha256 is rejected before any change (API)

- ✔ too short: rejected → "{\"error\":\"expected_instructions_sha256 must be a 64-character hexadecimal string\"}"
- ✘ too short: message is the bare validation text, as on the current platform `[minor-error-text-json-wrapper]` → "{\"error\":\"expected_instructions_sha256 must be a 64-character hexadecimal string\"}"
- ✔ too short: no change → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft 613:mcp-backup-607-20261216T065854396266Z:draft"
- ✔ too long: rejected → "{\"error\":\"expected_instructions_sha256 must be a 64-character hexadecimal string\"}"
- ✘ too long: message is the bare validation text, as on the current platform `[minor-error-text-json-wrapper]` → "{\"error\":\"expected_instructions_sha256 must be a 64-character hexadecimal string\"}"
- ✔ too long: no change → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft 613:mcp-backup-607-20261216T065854396266Z:draft"
- ✔ non-hex: rejected → "{\"error\":\"expected_instructions_sha256 must be a 64-character hexadecimal string\"}"
- ✘ non-hex: message is the bare validation text, as on the current platform `[minor-error-text-json-wrapper]` → "{\"error\":\"expected_instructions_sha256 must be a 64-character hexadecimal string\"}"
- ✔ non-hex: no change → "607:base:draft 609:mcp-backup-607-20261216T065758747343Z:draft 613:mcp-backup-607-20261216T065854396266Z:draft"

![UJ-MCP-015-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-7.png)

## Step 8 ✔ 3118: the backup keeps toolkit, nested agent, variable and tags (API)

- ✔ safe patch succeeds and returns the backup → "{\"agent_type\":\"openai\",\"application_id\":\"549\",\"author_id\":\"41\",\"conversation_starters\":[],\"created_at\":\"2026-12-16T06:57"
- ✔ backup has the same toolkit, nested agent, variable and tags as before the edit → "{\"tools\":[\"application:QA5-j15-sub-12161227\",\"artifact:QA5-j15-tk-12161227\"],\"vars\":[],\"tags\":\"qa5-old,qa5-two\",\"status\":\"draft\",\"shared\":[null,null]}"
- ✔ backup holds the pre-edit instructions → "Line one\nRef: QA5-12161227\nLine three\nSpoof-X-Elitea-Interna"

![UJ-MCP-015-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-8.png)

## Step 9 ✔ 3120: the backup status is draft (API)

- ✔ source version is draft → "draft"
- ✔ backup status is draft → "draft"

![UJ-MCP-015-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-9.png)

## Step 10 ✔ 3123: an update that omits tags keeps the tags (API)

- ✔ call succeeds and makes a backup → "{\"agent_type\":\"openai\",\"application_id\":\"549\",\"author_id\":\"41\",\"conversation_starters\":[],\"created_a"
- ✔ tags are not wiped → "qa5-old,qa5-two -> qa5-old,qa5-two"

![UJ-MCP-015-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-10.png)

## Step 11 ✔ 3125: a non-empty tags list replaces the tag set (API)

- ✔ call succeeds → "{\"agent_type\":\"openai\",\"application_id\":\"549\",\"author_id\":\"41\",\"conversation_starters\":[],\"created_a"
- ✔ tags are exactly the new list → "new-tag-a,new-tag-b"

![UJ-MCP-015-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-11.png)

## Step 12 ✔ 3124: tags: [] clears the tags (API)

- ✔ call succeeds → "{\"agent_type\":\"openai\",\"application_id\":\"549\",\"author_id\":\"41\",\"conversation_starters\":[],\"created_a"
- ✔ tags are empty → ""

![UJ-MCP-015-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-12.png)

## Step 13 ✔ 3127 (first half): one safe-patch edit makes exactly one backup and a new hash (API)

- ✔ exactly one backup was added → "609:mcp-backup-607-20261216T065758747343Z:draft 613:mcp-backup-607-20261216T065854396266Z:draft 615:mcp-backup-607-20261216T065943448008Z:draft 616:mcp-backup-607-20261216T065957231579Z:draft 617:mcp-backup-607-20261216T070003888548Z:draft 618:mcp-backup-607-20261216T070009906620Z:draft 619:mcp-bac
- ✔ the response hash is the hash of the new instructions → "eae9a47c9b57b4ad"
- ℹ 3127 second half → "NOT RUN: the model reply cannot be cut off on demand; no Continue step was possible"

![UJ-MCP-015-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-13.png)

## Step 14 ✔ 3119 and 3126: not run here

- ℹ 3119 → "NOT RUN: a shared-origin version needs a published agent; publish needs a user token on dev. A plain version backup has shared_id/shared_owner_id null."
- ℹ 3126 → "NOT RUN: needs a tool call truncated mid-emission, which cannot be forced."
- ✔ plain-source backup has shared_id and shared_owner_id null → "[null,null]"

![UJ-MCP-015-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-022-14.png)

