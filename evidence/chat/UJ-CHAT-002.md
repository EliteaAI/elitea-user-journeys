# UJ-CHAT-002 — Bring a team of AI participants into one chat: latest run

**FAIL** · run `12190103` · published 2026-12-18 21:20 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-002](../../journeys/chat/UJ-CHAT-002-team-of-participants.md) · spec: [UJ-CHAT-002-team-of-participants.js](../../specs/chat/journeys/UJ-CHAT-002-team-of-participants.js) · report: [2026-12-18-2120-marara-h-rerun.md](../../reports/chat/2026-12-18-2120-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-002.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-002-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D3** reproduced · **D4** not reproduced · **D5** reproduced · **D6** not reproduced

## Step 0 ✔ Setup: agents, sub-agent link, pipeline, toolkit and MCP with run markers


![UJ-CHAT-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-0.png)

## Step 1 ✔ New chat, + → Agents → search → pick AgentA

- ℹ To completion in a new chat (on by default) → "was on, turned off → aria-pressed=false"
- ✔ To completion is turned off in the new chat → "aria-pressed=false"
- ✔ the + menu offers Agents, Pipelines, Toolkits and MCPs → "{\"agents\":true,\"pipelines\":true,\"toolkits\":true,\"mcps\":true}"
- ✔ AgentA is added: shown in the composer chip or the Participants panel → "chip area \"AgentA-12190103 base To completion\" · panel row true"

![UJ-CHAT-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-1.png)
![UJ-CHAT-002-1-plus-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-1-plus-menu.png)

## Step 2 ✔ Add AgentB, Relay, the toolkit and the MCP; the Participants panel lists all of them

- ✔ the Participants panel lists AgentA-12190103 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 AgentA-12190103 AgentB-12190103 Pipelines · 1 QA5-Relay-12190103 Toolkits · 1 Q qa5-files-12190103 MCPs · 1 Q qa5-wiki-12190103 Context Budget Usage not yet measured —"
- ✔ the Participants panel lists AgentB-12190103 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 AgentA-12190103 AgentB-12190103 Pipelines · 1 QA5-Relay-12190103 Toolkits · 1 Q qa5-files-12190103 MCPs · 1 Q qa5-wiki-12190103 Context Budget Usage not yet measured —"
- ✔ the Participants panel lists QA5-Relay-12190103 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 AgentA-12190103 AgentB-12190103 Pipelines · 1 QA5-Relay-12190103 Toolkits · 1 Q qa5-files-12190103 MCPs · 1 Q qa5-wiki-12190103 Context Budget Usage not yet measured —"
- ✔ the Participants panel lists qa5-files-12190103 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 AgentA-12190103 AgentB-12190103 Pipelines · 1 QA5-Relay-12190103 Toolkits · 1 Q qa5-files-12190103 MCPs · 1 Q qa5-wiki-12190103 Context Budget Usage not yet measured —"
- ✔ the Participants panel lists qa5-wiki-12190103 → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 2 AgentA-12190103 AgentB-12190103 Pipelines · 1 QA5-Relay-12190103 Toolkits · 1 Q qa5-files-12190103 MCPs · 1 Q qa5-wiki-12190103 Context Budget Usage not yet measured —"
- ℹ conversation → {"id": "338", "url": "https://demo.elitea.ai/app/chat/338"}

![UJ-CHAT-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-2.png)
![UJ-CHAT-002-2-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-2-panel.png)

## Step 3 ✔ Select AgentA in the panel, send: AgentA replies "AgentA"

- ✔ the To: chip names AgentA as the one who answers an unaddressed message → "To: AgentA-12190103"
- ℹ To completion before the send → "off → aria-pressed=false"
- ✔ To completion is off before the send → "aria-pressed=false"
- ✔ the reply is AgentA's one word: AgentA `[D3]` → "AgentA"
- ℹ turn refused because a toolkit is a participant (D3) → false
- ✔ the reply is authored by AgentA → "AgentA-12190103"

![UJ-CHAT-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-3.png)
![UJ-CHAT-002-3-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-3-error.png)
![UJ-CHAT-002-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-3-reply.png)

## Step 4 ✘ Address AgentB with #: the pick is highlighted and AgentB replies "AgentB"

- ✔ # lists the conversation's agent AgentB → "AGENTS IN THIS CONVERSATION A AgentB-12190103"
- ✔ the pick inserts #AgentB into the message → "#AgentB-12190103 "
- ℹ To completion before the send → "off → aria-pressed=false"
- ✔ To completion is off before the send → "aria-pressed=false"
- ✔ the reply is AgentB's one word: AgentB `[D3]` → "AgentB"
- ✘ the reply is authored by AgentB (# addresses it) `[D3]` → "AgentA-12190103"
- ℹ turn refused because a toolkit is a participant (D3) → false

![UJ-CHAT-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-4.png)
![UJ-CHAT-002-4-hash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-4-hash.png)
![UJ-CHAT-002-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-4-reply.png)

## Step 5 ✔ Select Relay (pipeline) in the panel, send a task: the pipeline answers with its marker

- ℹ To: chip with the pipeline selected → "To: QA5-Relay-12190103"
- ℹ To completion before the send → "absent"
- ✔ To completion is off before the send → "aria-pressed=(no chip)"
- ✔ the reply ends with the pipeline's marker `[D3]` → "The sky appears blue because Earth’s atmosphere scatters shorter blue wavelengths of sunlight more strongly than longer red wavelengths.\nRef: QA5-C2P-12190103"
- ℹ turn refused because a toolkit is a participant (D3) → false
- ✔ the reply is authored by Relay → "QA5-Relay-12190103"

![UJ-CHAT-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-5.png)
![UJ-CHAT-002-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-5-reply.png)

## Step 6 ✘ Mention a toolkit tool with /toolkit/tool and send: the tool runs and the reply has the marker

- ✔ / lists the toolkit of the conversation → "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12190103 Toolkit qa5-wiki-12190103 MCP"
- ✔ / lists the MCP of the conversation → "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12190103 Toolkit qa5-wiki-12190103 MCP"
- ✔ the second phase lists the toolkit's tools (list_files) → "QA5-FILES-12190103 AVAILABLE TOOLS list_files create_file read_file"
- ✔ the message carries /<toolkit>/list_files → "/qa5-files-12190103/list_files "
- ℹ To completion before the send → "absent"
- ✔ To completion is off before the send → "aria-pressed=(no chip)"
- ✘ the reply ends with the tool-call marker `[D3]` → "I’m unable to access the bucket contents from this environment, so I cannot list or count its files.\nRef: QA5-C2P-12190103"
- ℹ turn refused because a toolkit is a participant (D3) → false
- ℹ reply shows the tool call → {"mentionsListFiles": false, "excerpt": "QA5-Relay-12190103 Worked for <1s I’m unable to access the bucket contents from this environment, so I cannot list or count its files. Ref: QA5-C2P-12190103 Final state (1 keys) less than a minute ago"}

![UJ-CHAT-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6.png)
![UJ-CHAT-002-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6-reply.png)
![UJ-CHAT-002-6-slash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6-slash.png)
![UJ-CHAT-002-6-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-6-tools.png)

## Step 7 ✘ Mention the MCP with /: its tools are listed

- ✘ the MCP's tools are listed after /<mcp>/ → "none · \"QA5-WIKI-12190103 AVAILABLE TOOLS\""

![UJ-CHAT-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-7.png)
![UJ-CHAT-002-7-mcp-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-7-mcp-tools.png)

## Step 8 ✘ Add Lead and ask in plain language to use AgentB: the sub-agent runs and "AgentB" comes back

- ℹ To: chip → "To: QA5-Lead-12190103"
- ℹ To completion before the send → "off → aria-pressed=false"
- ✔ To completion is off before the send → "aria-pressed=false"
- ✔ the reply is authored by Lead → "QA5-Lead-12190103"
- ✔ the reply carries AgentB's answer AgentB (the sub-agent ran) `[D3]` → "AgentB"
- ℹ turn refused because a toolkit is a participant (D3) → false
- ✘ the reply shows the sub-agent call (Called saved … AgentB) `[D3]` → "QA5-Lead-12190103 Worked for 1s AgentB less than a minute ago"

![UJ-CHAT-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-8.png)
![UJ-CHAT-002-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-8-reply.png)

## Step 9 ✘ Address AgentB with @: the Participants list offers the agents, the pick is addressed and AgentB replies "AgentB"

- ✔ @ lists the conversation's agents (AgentB among them) → "PARTICIPANTS A AgentB-12190103"
- ✔ the pick inserts @AgentB into the message → "@AgentB-12190103 "
- ℹ To completion before the send → "off → aria-pressed=false"
- ✔ To completion is off before the send → "aria-pressed=false"
- ✔ the reply is AgentB's one word: AgentB `[D3]` → "AgentB"
- ✘ the reply is authored by AgentB (@ addresses it) `[D3]` → "QA5-Lead-12190103"
- ℹ turn refused because a toolkit is a participant (D3) → false

![UJ-CHAT-002-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-9.png)
![UJ-CHAT-002-9-at.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-9-at.png)
![UJ-CHAT-002-9-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-9-reply.png)

## Step 10 ✘ Name a skill: + → Skills puts ~ in the message, pick the skill, send: the reply follows the skill

- ✔ the + menu has a Skills row → "true"
- ✘ the Skills row puts ~ in the message → ""
- ✘ ~ lists the project skill → "skill not offered"
- ✘ the pick inserts ~<skill> into the message → ""
- ℹ To completion before the send → "off → aria-pressed=false"
- ✔ To completion is off before the send → "aria-pressed=false"
- ✘ the reply follows the skill (ends with the skill's marker) `[D3]` → "Moonlight floods still fields\nSilver dreams drift through pine boughs\nNight breathes soft and bright"
- ℹ turn refused because a toolkit is a participant (D3) → false

![UJ-CHAT-002-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-10.png)
![UJ-CHAT-002-10-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-10-reply.png)
![UJ-CHAT-002-10-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-10-tilde.png)

## Step 11 ✔ Create an agent on the spot: + → Agents → Create Agent, save: it joins the chat, becomes active and answers

- ✔ each + submenu offers Create (Agent, Pipeline, Toolkit, MCP) → "{\"agents\":\"Create Agent\",\"pipelines\":\"Create Pipeline\",\"toolkits\":\"Create Toolkit\",\"mcps\":\"Create MCP\"}"
- ℹ Create Skill in the + menu (old app: Skills submenu has "Create Skill"; NG: Skills row is the ~ picker) → "no Skills submenu"
- ✔ the created agent is listed in the Participants panel → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 4 AgentA-12190103 Idle 2% Context 4 873 / 269 280 tokens AgentB-12190103 Idle 2% Context 5 348 / 269 280 tokens QA5-Lead-12190103 Done 2% Context 5 682 / 269 280 tokens QA5-Maker-12190103 Pipelines · 1 QA5-Relay-12190103 Idle Toolkits · 1 Q qa
- ✔ the created agent is the active one (To: chip) `[D4]` → "To: QA5-Maker-12190103"
- ℹ To completion before the send → "off → aria-pressed=false"
- ✔ To completion is off before the send → "aria-pressed=false"
- ✔ the created agent answers with its marker `[D3]` → "I’m Maker, an AI assistant here to help answer questions and complete tasks.\nRef: QA5-C2M-12190103"
- ℹ turn refused because a toolkit is a participant (D3) → false

![UJ-CHAT-002-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11.png)
![UJ-CHAT-002-11-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11-created.png)
![UJ-CHAT-002-11-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11-editor.png)
![UJ-CHAT-002-11-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-11-reply.png)

## Step 12 ✘ Create an MCP on the spot: + → MCPs → Create MCP (Remote), fill the URL, click Load Tools, create: it joins the chat and / lists its tools

- ℹ TOOLS section before Load Tools is clicked → {"toolsListed": [], "emptyHint": true}
- ✔ Load Tools is enabled once the URL is filled `[D5]` → "true"
- ℹ Load Tools clicked → "Load Tools"
- ✔ after the Load Tools click the form lists the MCP's tools `[D5]` → "TOOLS 3/3 Ask wiki question Read wiki contents Read wiki structure Load Tools"
- ✔ the chat page stays usable after Create (no "Something went wrong") `[D6]` → "chat ok"
- ℹ the journey chat is still the open one after Create → {"same": true, "url": "https://demo.elitea.ai/app/chat/338"}
- ✔ the created MCP is listed in the Participants panel → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 4 AgentA-12190103 Idle 2% Context 4 873 / 269 280 tokens AgentB-12190103 Idle 2% Context 5 348 / 269 280 tokens QA5-Lead-12190103 Idle 2% Context 5 682 / 269 280 tokens QA5-Maker-12190103 Done 2% Context 5 598 / 269 280 tokens Pipelines · 1 QA
- ✘ / lists the tools of the MCP created in the chat `[D5]` → "none · \"\""

![UJ-CHAT-002-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12.png)
![UJ-CHAT-002-12-after-create.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12-after-create.png)
![UJ-CHAT-002-12-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12-form.png)
![UJ-CHAT-002-12-mcp-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12-mcp-tools.png)
![UJ-CHAT-002-12-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-002-12-tools.png)

