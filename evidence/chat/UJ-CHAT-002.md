# UJ-CHAT-002 — Bring a team of AI participants into one chat: latest run

**FAIL** · run `12111323` · published 2026-12-11 10:11 UTC · marara-h · round · demo.elitea.ai 19 · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-002](../../journeys/chat/UJ-CHAT-002-team-of-participants.md) · spec: [UJ-CHAT-002-team-of-participants.js](../../specs/chat/journeys/UJ-CHAT-002-team-of-participants.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-002.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-002-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **[D3 #3535](https://github.com/elitea-ng/elitea-platform/issues/3535)** reproduced · **[D4 #3537](https://github.com/elitea-ng/elitea-platform/issues/3537)** reproduced · **[D5 #3538](https://github.com/elitea-ng/elitea-platform/issues/3538)** reproduced · **[D6 #3536](https://github.com/elitea-ng/elitea-platform/issues/3536)** reproduced

NG bugs (elitea-ng/elitea-platform): [#3535](https://github.com/elitea-ng/elitea-platform/issues/3535) [BUG] Chat: a toolkit or MCP participant makes every agent and pipeline turn of the chat fail · [#3536](https://github.com/elitea-ng/elitea-platform/issues/3536) [BUG] Chat: creating an MCP from + crashes the chat page, and the chat crashes again on every open · [#3537](https://github.com/elitea-ng/elitea-platform/issues/3537) [BUG] Chat: an agent made with + â†’ Create Agent does not become active when another agent is active · [#3538](https://github.com/elitea-ng/elitea-platform/issues/3538) [BUG] Chat: the Create MCP form opened from + never enables Load Tools, so the new MCP has no tools · [#3539](https://github.com/elitea-ng/elitea-platform/issues/3539) [BUG] Chat: + â†’ Skills applies the skill to one message only; it does not add the skill to the chat as in v1

## Step 0 ✔ Setup: agents, sub-agent link, pipeline, toolkit and MCP with run markers


![UJ-CHAT-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-0.png)

## Step 1 ✔ New chat, + → Agents → search → pick Scout

- ✔ the + menu offers Agents, Pipelines, Toolkits and MCPs → "{\"agents\":true,\"pipelines\":true,\"toolkits\":true,\"mcps\":true}"
- ✔ Scout is added: shown in the composer chip or the Participants panel → "chip area \"To completion\" · panel row true"

![UJ-CHAT-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-1.png)
![UJ-CHAT-002-1-plus-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-1-plus-menu.png)

## Step 2 ✔ Add Scribe, Relay, the toolkit and the MCP; the Participants panel lists all of them

- ✔ the Participants panel lists QA5-Scout-12111323 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 QA5-Scout-12111323 QA5-Scribe-12111323 Pipelines · 1 QA5-Relay-12111323 Toolkits · 1 Q qa5-files-12111323 MCPs · 1 Q qa5-wiki-12111323 Context Budget Usage not yet measured — Window: Balanced"
- ✔ the Participants panel lists QA5-Scribe-12111323 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 QA5-Scout-12111323 QA5-Scribe-12111323 Pipelines · 1 QA5-Relay-12111323 Toolkits · 1 Q qa5-files-12111323 MCPs · 1 Q qa5-wiki-12111323 Context Budget Usage not yet measured — Window: Balanced"
- ✔ the Participants panel lists QA5-Relay-12111323 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 QA5-Scout-12111323 QA5-Scribe-12111323 Pipelines · 1 QA5-Relay-12111323 Toolkits · 1 Q qa5-files-12111323 MCPs · 1 Q qa5-wiki-12111323 Context Budget Usage not yet measured — Window: Balanced"
- ✔ the Participants panel lists qa5-files-12111323 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 QA5-Scout-12111323 QA5-Scribe-12111323 Pipelines · 1 QA5-Relay-12111323 Toolkits · 1 Q qa5-files-12111323 MCPs · 1 Q qa5-wiki-12111323 Context Budget Usage not yet measured — Window: Balanced"
- ✔ the Participants panel lists qa5-wiki-12111323 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 QA5-Scout-12111323 QA5-Scribe-12111323 Pipelines · 1 QA5-Relay-12111323 Toolkits · 1 Q qa5-files-12111323 MCPs · 1 Q qa5-wiki-12111323 Context Budget Usage not yet measured — Window: Balanced"
- ℹ conversation → {"id": "66", "url": "https://demo.elitea.ai/app/chat/66"}

![UJ-CHAT-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-2.png)
![UJ-CHAT-002-2-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-2-panel.png)

## Step 3 ✘ Select Scout in the panel, send: Scout answers with its marker

- ✔ the To: chip names Scout as the one who answers an unaddressed message → "To: QA5-Scout-12111323"
- ✘ the reply ends with Scout's marker `[D3]` → "QA5-Scout-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n2 minutes ago"
- ℹ turn refused because a toolkit is a participant (D3) → true
- ✔ the reply is authored by Scout → "QA5-Scout-12111323"

![UJ-CHAT-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-3.png)
![UJ-CHAT-002-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-3-reply.png)

## Step 4 ✘ Address Scribe with #: the pick is highlighted and Scribe answers

- ✔ # lists the conversation's agent Scribe → "AGENTS IN THIS CONVERSATION Q QA5-Scribe-12111323"
- ✔ the pick inserts #Scribe into the message → "#QA5-Scribe-12111323 "
- ✘ the reply ends with Scribe's marker `[D3]` → "QA5-Scout-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n2 minutes ago"
- ✘ the reply is authored by Scribe (# addresses it) `[D3]` → "QA5-Scout-12111323"
- ℹ turn refused because a toolkit is a participant (D3) → true

![UJ-CHAT-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-4.png)
![UJ-CHAT-002-4-hash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-4-hash.png)
![UJ-CHAT-002-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-4-reply.png)

## Step 5 ✘ Select Relay (pipeline) in the panel, send a task: the pipeline answers with its marker

- ℹ To: chip with the pipeline selected → "To: QA5-Relay-12111323"
- ✘ the reply ends with the pipeline's marker `[D3]` → "QA5-Relay-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n2 minutes ago"
- ℹ turn refused because a toolkit is a participant (D3) → true
- ✔ the reply is authored by Relay → "QA5-Relay-12111323"

![UJ-CHAT-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-5.png)
![UJ-CHAT-002-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-5-reply.png)

## Step 6 ✘ Mention a toolkit tool with /toolkit/tool and send: the tool runs and the reply has the marker

- ✔ / lists the toolkit of the conversation → "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12111323 Toolkit qa5-wiki-12111323 MCP"
- ✔ / lists the MCP of the conversation → "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12111323 Toolkit qa5-wiki-12111323 MCP"
- ✔ the second phase lists the toolkit's tools (list_files) → "QA5-FILES-12111323 AVAILABLE TOOLS list_files create_file read_file"
- ✔ the message carries /<toolkit>/list_files → "/qa5-files-12111323/list_files "
- ✘ the reply ends with the tool-call marker `[D3]` → "QA5-Relay-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n2 minutes ago"
- ℹ turn refused because a toolkit is a participant (D3) → true
- ℹ reply shows the tool call → {"mentionsListFiles": false, "excerpt": "QA5-Relay-12111323 This agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent. Details for support 3 minutes ago"}

![UJ-CHAT-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6.png)
![UJ-CHAT-002-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6-reply.png)
![UJ-CHAT-002-6-slash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6-slash.png)
![UJ-CHAT-002-6-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6-tools.png)

## Step 7 ✘ Mention the MCP with /: its tools are listed

- ✘ the MCP's tools are listed after /<mcp>/ → "none · \"QA5-WIKI-12111323 AVAILABLE TOOLS\""

![UJ-CHAT-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-7.png)
![UJ-CHAT-002-7-mcp-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-7-mcp-tools.png)

## Step 8 ✘ Add Lead and ask in plain language to use Scribe: the sub-agent runs and its marker comes back

- ℹ To: chip → "To: QA5-Lead-12111323"
- ✔ the reply is authored by Lead → "QA5-Lead-12111323"
- ✘ the reply carries Scribe's marker (the sub-agent ran) `[D3]` → "QA5-Lead-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n3 minutes ago"
- ℹ turn refused because a toolkit is a participant (D3) → true
- ✘ the reply shows the sub-agent call (Called saved … Scribe) `[D3]` → "QA5-Lead-12111323 This agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent. Details for support 3 minutes ago"

![UJ-CHAT-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-8.png)
![UJ-CHAT-002-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-8-reply.png)

## Step 9 ✘ Address Scribe with @: the Participants list offers the agents, the pick is addressed and Scribe answers

- ✔ @ lists the conversation's agents (Scribe among them) → "PARTICIPANTS Q QA5-Scribe-12111323"
- ✔ the pick inserts @Scribe into the message → "@QA5-Scribe-12111323 "
- ✘ the reply ends with Scribe's marker `[D3]` → "QA5-Lead-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n2 minutes ago"
- ✘ the reply is authored by Scribe (@ addresses it) `[D3]` → "QA5-Lead-12111323"
- ℹ turn refused because a toolkit is a participant (D3) → true

![UJ-CHAT-002-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-9.png)
![UJ-CHAT-002-9-at.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-9-at.png)
![UJ-CHAT-002-9-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-9-reply.png)

## Step 10 ✘ Name a skill: + → Skills puts ~ in the message, pick the skill, send: the reply follows the skill

- ✔ the + menu has a Skills row → "true"
- ✔ the Skills row puts ~ in the message → "~"
- ✔ ~ lists the project skill → "qa5-haiku-12111323"
- ✔ the pick inserts ~<skill> into the message → "~qa5-haiku-12111323 "
- ✘ the reply follows the skill (ends with the skill's marker) `[D3]` → "QA5-Lead-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n2 minutes ago"
- ℹ turn refused because a toolkit is a participant (D3) → true

![UJ-CHAT-002-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-10.png)
![UJ-CHAT-002-10-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-10-reply.png)
![UJ-CHAT-002-10-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-10-tilde.png)

## Step 11 ✘ Create an agent on the spot: + → Agents → Create Agent, save: it joins the chat, becomes active and answers

- ✔ each + submenu offers Create (Agent, Pipeline, Toolkit, MCP) → "{\"agents\":\"Create Agent\",\"pipelines\":\"Create Pipeline\",\"toolkits\":\"Create Toolkit\",\"mcps\":\"Create MCP\"}"
- ℹ Create Skill in the + menu (old app: Skills submenu has "Create Skill"; NG: Skills row is the ~ picker) → "no Skills submenu"
- ✔ the created agent is listed in the Participants panel → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 4 QA5-Scout-12111323 QA5-Scribe-12111323 QA5-Lead-12111323 QA5-Maker-12111323 Pipelines · 1 QA5-Relay-12111323 Toolkits · 1 Q qa5-files-12111323 MCPs · 1 Q qa5-wiki-12111323 Context Budget Usage not yet measured — Window: Balanced"
- ✘ the created agent is the active one (To: chip) `[D4]` → "To: QA5-Lead-12111323"
- ✘ the created agent answers with its marker `[D3]` → "QA5-Lead-12111323\n\nThis agent turn cannot start: a toolkit is a participant of this conversation, which this path does not continue; start a new conversation with the agent.\n\nDetails for support\n2 minutes ago"
- ℹ turn refused because a toolkit is a participant (D3) → true

![UJ-CHAT-002-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11.png)
![UJ-CHAT-002-11-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11-created.png)
![UJ-CHAT-002-11-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11-editor.png)
![UJ-CHAT-002-11-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11-reply.png)

## Step 12 ✘ Create an MCP on the spot: + → MCPs → Create MCP (Remote), load its tools, create: it joins the chat and / lists its tools

- ✘ Load Tools is enabled once the URL is filled `[D5]` → "false"
- ✘ Load Tools lists the MCP's tools in the form `[D5]` → "TOOLS 0/0 No tools to display for now. To get tools from MCP press button \"Load Tools\" Load Tools"
- ✘ the chat page stays usable after Create (no "Something went wrong") `[D6]` → "error boundary: reading startsWith"
- ℹ the journey chat is still the open one after Create → {"same": true, "url": "https://demo.elitea.ai/app/chat/66"}

![UJ-CHAT-002-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12.png)
![UJ-CHAT-002-12-after-create.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12-after-create.png)
![UJ-CHAT-002-12-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12-form.png)
![UJ-CHAT-002-12-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12-tools.png)

## Step 13 ✘ Reload: every participant and every marked reply is still there

- ✘ the reopened chat loads (no "Something went wrong") `[D6]` → "error boundary: reading startsWith"
- ℹ workaround: removed the crashing MCP participant → 204
- ✔ URL still points at the same chat → "https://demo.elitea.ai/app/chat/66"
- ✔ the panel still lists every participant added before the reload → "all 7"
- ℹ MCP created in the chat still listed (removed by the D6 workaround when the page crashed) → false
- ✘ every marked reply is still in the transcript `[D3]` → "missing markers: scout, scribe, relay, tool, skill, maker"

![UJ-CHAT-002-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-13.png)
![UJ-CHAT-002-13-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-13-panel.png)
![UJ-CHAT-002-13-reopen.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-13-reopen.png)

