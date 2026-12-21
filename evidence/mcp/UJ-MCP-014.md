# UJ-MCP-014 — Edit an agent's instructions from chat through the safe-patch tool: latest run

**KNOWN** · run `12161248` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-MCP-014](../../journeys/mcp/UJ-MCP-014-edit-instructions-safe-patch.md) · spec: [UJ-MCP-014-edit-instructions-safe-patch.js](../../specs/mcp/journeys/UJ-MCP-014-edit-instructions-safe-patch.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-014.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-014-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **minor-error-text-json-wrapper** reproduced · **regression-builder-chat-edit** not reproduced

## Step 0 ✔ Seed fixtures (API): parent agent with tag, variable and nested agent; sub agent; chat agent

- ✔ fixture parent has a tag, a variable and the nested agent → "{\"tags\":[\"qa5-j14\"],\"vars\":[\"topic=widgets\"],\"nested\":[\"application:QA5-j14-sub-12161248\"]}"
- ✔ fixture has no backup yet → "629:base:draft"

![UJ-MCP-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-0.png)

## Step 1 ✔ 3096: get_version_details returns instructions_sha256 = sha256(instructions) (API)

- ✔ the version read succeeds and has instructions_sha256 → "{\"agent_type\":\"openai\",\"application_id\":\"560\",\"author\":{\"email\":\"<user email>\",\"id\":\"41\",\"name\":\"Thota B"
- ✔ the hash is 64 hex characters → "2a69aef569cf0375bec280d8f85e41f35397020bde162f4ed46f8c4ad8576311"
- ✔ it equals sha256 of the instructions computed outside the product → "2a69aef569cf0375bec280d8f85e41f35397020bde162f4ed46f8c4ad8576311 vs 2a69aef569cf0375bec280d8f85e41f35397020bde162f4ed46f8c4ad8576311"
- ℹ empty-instructions variant (3096 step 4) → "NOT RUN: no empty-instructions fixture"

![UJ-MCP-014-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-1.png)

## Step 2 ✔ 3097: ask the agent in chat to edit its instructions (UI)

- ✔ the chat turn is not refused with "requires the current execution path" `[regression-builder-chat-edit]` → "Done. In agent 561 (version 630), the instructions now read \"Rule one: be very brief.\" and \"Rule two: be polite.\" No other fields were changed. A backup of the previous version was saved as version 63"
- ✔ the editor shows the edited instructions "Rule one: be very brief." `[regression-builder-chat-edit]` → "Rule one: be very brief.\nRule two: be polite."

![UJ-MCP-014-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-2.png)
![UJ-MCP-014-2-builder-on.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-2-builder-on.png)
![UJ-MCP-014-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-2-reply.png)

## Step 3 ✔ 3098: a successful patch makes exactly one backup and updates the draft (API)

- ✔ the patch call succeeds → "{\"agent_type\":\"openai\",\"application_id\":\"560\",\"author_id\":\"41\",\"conversation_starters\":[],\"created_at\":\"2026-12-16T07:18:32.576986Z\",\"id\":\"629\",\"instructions\":\""
- ✔ exactly one new mcp-backup-<version>-<timestamp> version → "632:mcp-backup-629-20261216T071925742347Z:draft"
- ✔ the backup holds the pre-edit instructions → "Rule one: be brief.\nRule two: be polite.\nUnique-token ALPHA-12161248 appears onc"
- ✔ the backup keeps tag, variable and nested agent → "{\"tags\":[\"qa5-j14\"],\"vars\":[\"topic=widgets\"],\"nested\":[\"application:QA5-j14-sub-12161248\"]}"
- ✔ the draft has the replacement and both exist together → "Rule one: be brief.\nRule two: be polite.\nUnique-token BETA-12161248 appears once.\nRepeat phrase here. Repeat phrase here"

![UJ-MCP-014-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-3.png)

## Step 4 ✔ 3099: the response carries mcp_backup_version and the new hash (API)

- ✔ mcp_backup_version has the id and name of the real backup → "{\"id\":632,\"name\":\"mcp-backup-629-20261216T071925742347Z\"}"
- ✔ instructions_sha256 equals sha256 of the new instructions → "6964595f24262062d1043667d9fbbe4271191ea1df9b62836a4f771f132eaca0"

![UJ-MCP-014-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-4.png)

## Step 5 ✔ 3113: only the targeted phrase changed (API)

- ✔ the new text equals the old text with just that phrase swapped → "Rule one: be brief.\nRule two: be polite.\nUnique-token BETA-12161248 appears once.\nRepeat phrase here. Repeat phrase here"

![UJ-MCP-014-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-5.png)

## Step 6 ✔ 3129: the nested agent link survives the edit (API)

- ✔ the nested sub agent is still linked on the draft → "{\"tags\":[\"qa5-j14\"],\"vars\":[\"topic=widgets\"],\"nested\":[\"application:QA5-j14-sub-12161248\"]}"

![UJ-MCP-014-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-6.png)

## Step 7 ✘ 3104: a stale hash is rejected, no side effects (API)

- ✔ stale hash: the call is refused (isError) → "{\"error\":\"Instructions changed after they were read. Read the version again and retry.\"}"
- ✔ stale hash: the message says why → "{\"error\":\"Instructions changed after they were read. Read the version again and retry.\"}"
- ✘ stale hash: the message is the bare text, not a JSON object `[minor-error-text-json-wrapper]` → "{\"error\":\"Instructions changed after they were read. Read the version again and retry.\"}"
- ✔ stale hash: instructions unchanged → "unchanged"
- ✔ stale hash: no new backup → "632:mcp-backup-629-20261216T071925742347Z:draft"

![UJ-MCP-014-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-7.png)

## Step 8 ✘ 3105: old_text with 0 matches is rejected (API)

- ✔ 0 matches: the call is refused (isError) → "{\"error\":\"old_text must match exactly once; found 0 matches.\"}"
- ✔ 0 matches: the message says why → "{\"error\":\"old_text must match exactly once; found 0 matches.\"}"
- ✘ 0 matches: the message is the bare text, not a JSON object `[minor-error-text-json-wrapper]` → "{\"error\":\"old_text must match exactly once; found 0 matches.\"}"
- ✔ 0 matches: instructions unchanged → "unchanged"
- ✔ 0 matches: no new backup → "632:mcp-backup-629-20261216T071925742347Z:draft"

![UJ-MCP-014-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-8.png)

## Step 9 ✘ 3106: old_text with 2 matches is rejected with the count (API)

- ✔ 2 matches: the call is refused (isError) → "{\"error\":\"old_text must match exactly once; found 2 matches.\"}"
- ✔ 2 matches: the message says why → "{\"error\":\"old_text must match exactly once; found 2 matches.\"}"
- ✘ 2 matches: the message is the bare text, not a JSON object `[minor-error-text-json-wrapper]` → "{\"error\":\"old_text must match exactly once; found 2 matches.\"}"
- ✔ 2 matches: instructions unchanged → "unchanged"
- ✔ 2 matches: no new backup → "632:mcp-backup-629-20261216T071925742347Z:draft"

![UJ-MCP-014-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-9.png)

## Step 10 ✘ 3107: no old_text and no replace_all is rejected (API)

- ✔ no old_text: the call is refused (isError) → "{\"error\":\"old_text is required unless replace_all is true\"}"
- ✔ no old_text: the message says why → "{\"error\":\"old_text is required unless replace_all is true\"}"
- ✘ no old_text: the message is the bare text, not a JSON object `[minor-error-text-json-wrapper]` → "{\"error\":\"old_text is required unless replace_all is true\"}"
- ✔ no old_text: instructions unchanged → "unchanged"
- ✔ no old_text: no new backup → "632:mcp-backup-629-20261216T071925742347Z:draft"

![UJ-MCP-014-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-10.png)

## Step 11 ✘ 3108: replace_all with an empty or blank replacement is rejected (API)

- ✔ empty replacement: the call is refused (isError) → "{\"error\":\"Refusing to replace non-empty instructions with empty content.\"}"
- ✔ empty replacement: the message says why → "{\"error\":\"Refusing to replace non-empty instructions with empty content.\"}"
- ✘ empty replacement: the message is the bare text, not a JSON object `[minor-error-text-json-wrapper]` → "{\"error\":\"Refusing to replace non-empty instructions with empty content.\"}"
- ✔ empty replacement: instructions unchanged → "unchanged"
- ✔ empty replacement: no new backup → "632:mcp-backup-629-20261216T071925742347Z:draft"
- ✔ blank replacement: the call is refused (isError) → "{\"error\":\"Refusing to replace non-empty instructions with empty content.\"}"
- ✔ blank replacement: the message says why → "{\"error\":\"Refusing to replace non-empty instructions with empty content.\"}"
- ✘ blank replacement: the message is the bare text, not a JSON object `[minor-error-text-json-wrapper]` → "{\"error\":\"Refusing to replace non-empty instructions with empty content.\"}"
- ✔ blank replacement: instructions unchanged → "unchanged"
- ✔ blank replacement: no new backup → "632:mcp-backup-629-20261216T071925742347Z:draft"

![UJ-MCP-014-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-11.png)

## Step 12 ✘ 3109: a no-op replacement is rejected (API)

- ✔ no-op: the call is refused (isError) → "{\"error\":\"The patch would not change the instructions.\"}"
- ✔ no-op: the message says why → "{\"error\":\"The patch would not change the instructions.\"}"
- ✘ no-op: the message is the bare text, not a JSON object `[minor-error-text-json-wrapper]` → "{\"error\":\"The patch would not change the instructions.\"}"
- ✔ no-op: instructions unchanged → "unchanged"
- ✔ no-op: no new backup → "632:mcp-backup-629-20261216T071925742347Z:draft"

![UJ-MCP-014-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-12.png)

## Step 13 ✔ 3110: a published or embedded version blocks the patch (API)

- ℹ 3110 → "NOT RUN: no published/embedded version can be created (dev publish needs a user token); see work/J14/table.md"

![UJ-MCP-014-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-13.png)

## Step 14 ✔ 3131: no mixed or broken state after any attempt (API)

- ✔ instructions are the single well-formed text from the one successful patch → "Rule one: be brief.\nRule two: be polite.\nUnique-token BETA-12161248 appears once"
- ✔ exactly one backup exists after 1 success and 7 rejected attempts → "632:mcp-backup-629-20261216T071925742347Z:draft"
- ✔ the hash read now equals sha256 of the stored text → "ok"

![UJ-MCP-014-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-14.png)
![UJ-MCP-014-14-final.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-021-14-final.png)

