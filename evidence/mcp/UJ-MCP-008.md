# UJ-MCP-008 — Use an MCP in an agent and in chat: latest run

**KNOWN** · run `12161509` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-008](../../journeys/mcp/UJ-MCP-008-use-mcp-in-agent-and-chat.md) · spec: [UJ-MCP-008-use-mcp-in-agent-and-chat.js](../../specs/mcp/journeys/UJ-MCP-008-use-mcp-in-agent-and-chat.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-008.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-008-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3959** reproduced · **minor-secret-dropdown-labels** reproduced · **minor-subagent-approve-step** reproduced · **minor-subagent-no-version-selector** reproduced

## Step 0 ✔ Seed fixtures (API): two MCPs with the same tools, agents QA5-J8-agent / -sub / -parent

- ℹ sub agent gets the MCP over the API → "HTTP 201"

![UJ-MCP-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-0.png)

## Step 1 ✔ Agent editor → Tools: the MCP button opens the list of project MCPs (1950)

- ✔ Tools section shows the Toolkit, MCP, Agent and Pipeline buttons → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow a"
- ✔ the MCP list opens with a search box, a Create new entry and the project MCPs → "Create new\nQA5-J10-oauth-12161438\n\nQA5 J10 fixture\n\nQA5-J10-oauth-12161446\n\nQA5 J10 fixture\n\nQA5-J12-ctx-12161436\n\nQA5 J12\n\nQA5-J12-ctx-12161454\n\nQA5 J12 fixtur"

![UJ-MCP-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-1.png)

## Step 2 ✘ Pick the MCP: it shows in the Tools list and is still there after a reload (1950)

- ✔ the picked MCP appears as a card under Tools → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-J8-ctx-12161509\nShow tools\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"
- ✔ after a reload the MCP is still attached → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-J8-ctx-12161509\nShow tools\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"
- ✘ the MCP card offers a "Log in" action (dev shows it on a not-yet-connected MCP) `[#3959]` → "QA5-J8-ctx-12161509 | Show tools"

![UJ-MCP-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-2.png)

## Step 3 ✔ Ask the agent to use the MCP: the tool is called, the call is marked in the reply (tool call in chat, tool reply marker)

- ✔ the reply answers with a React library id → "React's Context7 library ID is /react/react (alternative: /reactjs/react.dev for the official docs site)."
- ✔ the reply shows a tool call marker naming the MCP and resolve-library-id → "[\"MCP call: QA5-J8-ctx-12161509 · resolve-library-id\"]"

![UJ-MCP-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-3.png)

## Step 4 ✔ A second MCP with the same tool names on the same agent: chat still calls a tool and answers (same-name tools)

- ✔ both MCPs are attached → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-J8-ctx-12161509\nShow tools\nQA5-J8-ctx2-12161509\nShow tools\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"
- ✔ with two MCPs exposing the same tool names the chat answers, no error → "The Context7-compatible library ID for Vue is /vuejs/vue."
- ✔ a tool call marker from one of the two MCPs is shown → "[\"MCP call: QA5-J8-ctx-12161509 · QA5-J8-ctx-12161509__resolve-library-id\"]"

![UJ-MCP-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-4.png)

## Step 5 ✘ Nested agent: attach QA5-J8-sub (which has the MCP) to the parent agent under Tools → Agent (1951)

- ✘ the sub agent is added at once, with no extra approval step (dev) `[minor-subagent-approve-step]` → "NG shows \"What <agent> will be able to use\" with Approve and attach"
- ✔ the sub agent appears under Tools → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-J8-sub-12161509\nDelegation approved\nReview delegation\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"
- ✘ the sub agent card shows a version selector (base), as on dev `[minor-subagent-no-version-selector]` → "TOOLS | Toolkit | MCP | Agent | Pipeline | QA5-J8-sub-12161509 | Delegation approved | Review delegation | INTERNAL TOOLS | Attachments | Image creation | Data Analysis | Agent & Pipeline Builder | Sh"
- ✔ after a reload the sub agent is still attached → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-J8-sub-12161509\nDelegation approved\nReview delegation\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"

![UJ-MCP-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-5.png)

## Step 6 ✔ Run the parent: it invokes the sub agent and the answer carries the MCP tool result (1951)

- ✔ the parent answer contains the React library id from the MCP → "The Context7 library ID for React is /react/react."
- ✔ the reply shows the sub agent being called (dev: a call line naming it; NG: "Called saved <agent>") → "[] | Elitea Goal: Ask sub agent QA5-J8-sub-12161509 to use Context7 resolve-library-id for React and report the library ID in one line. · Done when: 2 checks Worked "

![UJ-MCP-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-6.png)

## Step 7 ✘ Chat: + → MCPs → Create MCP → Remote MCP → Client Secret in Secret mode → CREATE shows the new-secret shortcut (0725)

- ✔ the MCPs submenu has a Create MCP entry → "submenu"
- ✔ the Remote MCP form opens inside the chat page with a Client Secret field → "TTL\nClient ID\nClient Secret\nSecret\nPassword\nEnable Caching\nHEADERS\n1\n{}\nScopes\n\nEnter scopes separated by commas or spaces\n\nVerify TLS Certificates\nTimeout\nURL\n *\nTOOLS 0/0\nNo tools to display for now. To get tools from MCP press button \"Load Tools\"\nLoad Tools\nAdd files, agent
- ✘ the dropdown has a CREATE section whose entry is labelled "New Private Secret" (private project) `[minor-secret-dropdown-labels]` → "Create new secret | Saved secrets | git_secret | secrets_header_value"
- ✔ the dropdown has a SAVED SECRETS section listing the project secrets → "Create new secret | Saved secrets | git_secret | secrets_header_value"
- ✔ Settings → Secrets opens in a new tab with ?createSecret=1 → "https://demo.elitea.ai/app/settings/secrets?createSecret=1"
- ✔ the chat tab stays on the chat page → "https://demo.elitea.ai/app/chat"

![UJ-MCP-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-7.png)

## Step 8 ✔ Remove the MCP from the agent: confirm dialog, gone after reload (1950)

- ✔ a "Remove MCP?" confirm names the MCP → "Remove toolkit?\nAre you sure to remove the QA5-J8-ctx-12161509 toolkit?\nCancel\nRemove"
- ✔ after reload one MCP is left (the removed one is gone) → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-J8-ctx2-12161509\nShow tools\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"

![UJ-MCP-008-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-8.png)

