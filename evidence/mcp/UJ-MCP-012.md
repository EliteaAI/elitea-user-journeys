# UJ-MCP-012 — Try a tool from the Test panel and read the run history: latest run

**KNOWN** · run `12161429` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-012](../../journeys/mcp/UJ-MCP-012-test-tool-run-history.md) · spec: [UJ-MCP-012-test-tool-run-history.js](../../specs/mcp/journeys/UJ-MCP-012-test-tool-run-history.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-012.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3955** reproduced

## Step 0 ✔ Seed fixtures (API): a reachable Remote MCP and one with Timeout 1


![UJ-MCP-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-0.png)

## Step 1 ✘ Open the MCP: Test Settings with Tool dropdown and Model selector (1937)

- ✔ the Test Settings area shows a Tool dropdown → "tool combobox"
- ✔ the dropdown lists both tools of the MCP → "Query-docs | Resolve-library-id"
- ✘ the Test Settings show a Model selector (default model) and a settings button `[#3955]` → "no Model selector"
- ✔ one input per tool argument (libraryName, query) → "inputs"

![UJ-MCP-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-1.png)

## Step 2 ✘ Fill the arguments and run the tool; the reply appears in Results (1937)

- ✔ the tool reply is shown (Available Libraries) → "clarative, component-based architectures.\\n- Code Snippets: 5837\\n- Source Reputation: High\\n- Benchmark Score: 66.09\"\n}"
- ✘ the reply sits in a Results list with the tool name and duration (e.g. "resolve-library-id (3.859s)") `[#3955]` → "raw JSON \"The tool ran and returned\""

![UJ-MCP-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-2.png)
![UJ-MCP-012-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-2-reply.png)

## Step 3 ✘ Clear the chat empties the results (1938)

- ✘ a "clear the chat" button exists next to Results `[#3955]` → "no clear button"

![UJ-MCP-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-3.png)

## Step 4 ✔ Fullscreen toggle of the test panel (1939)

- ℹ 1939 fullscreen button of the test panel → "dev has none either (its Test view is already a full page): TMS OUTDATED, nothing to compare"

![UJ-MCP-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-4.png)

## Step 5 ✘ Run History lists the run with date, event, status, duration (1940)

- ✘ Run History lists the run just made: event resolve-library-id, status Success, a duration `[#3955]` → "\"No runs yet\""

![UJ-MCP-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-5.png)
![UJ-MCP-012-5-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-5-history.png)

## Step 6 ✔ Timeout is shown, saved, and enforced (0727)

- ✔ the Timeout field shows the saved value 1 → "1"
- ✔ with Timeout 1 the 4 s tool call is stopped with an error → "ficates\nTimeout\nURL\n *\nTOOLS 2/2\nResolve-library-id\nQuery-docs\nLoad Tools\nTEST SETTINGS\nTool\nResolve-library-id\nlibraryName *\nquery *\nRUN TOOL\nRunning the tool…"
- ℹ 0727 steps 4, 6, 8 (invalid values, longer timeout, per-tool override) → "dev has no validation on Timeout (0, -5, 999999 accepted) and no per-tool timeout: nothing to compare; the 120 s rerun was not repeated"

![UJ-MCP-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-6.png)

## Step 7 ✔ delete_project_context twice is idempotent (2803)

- ℹ 2803 → "NOT RUN: an internal project-context tool with no UI in the MCP Test panel, needs project_id 13 which is not our project"

![UJ-MCP-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-012-7.png)

