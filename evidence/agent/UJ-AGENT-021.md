# UJ-AGENT-021 — Let AI draft the project brief within the limit, then rely on it everywhere: latest run

**FAIL** · run `12212103` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-021](../../journeys/agent/UJ-AGENT-021-project-context-ai.md) · spec: [UJ-AGENT-021-project-context-ai.js](../../specs/agent/journeys/UJ-AGENT-021-project-context-ai.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-021.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-021-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D2** not reproduced

## Step 0 ✔ Seed fixtures; read the current Project Context of 18 and 25; open a chat with QA5-pc-old

- ℹ chat created before the context → "https://demo.elitea.ai/app/chat/198"
- ✔ the earlier chat exists and answered → "https://demo.elitea.ai/app/chat/198"

![UJ-AGENT-021-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-0.png)

## Step 1 ✔ Settings → Project Context → Build with AI: "amber falcon" → Generate

- ✔ a draft is shown in the review form → "{\"outcome\":\"review\",\"draft\":\"# Project\\nQA project PC-21.\\n\\n# Code Phrase\\namber falcon\",\"count\":55,\"exceeded\":false,\"prompt\":null}"
- ✔ draft contains "amber falcon" → "# Project\nQA project PC-21.\n\n# Code Phrase\namber falcon"
- ✔ draft length is at most 2 500 → "55 chars, counter 55"
- ✔ the editor holds the draft (amber falcon) and the counter is within 2 500 → "56 chars; 2445 characters left."

![UJ-AGENT-021-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-1.png)
![UJ-AGENT-021-1-draft.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-1-draft.png)

## Step 2 ✔ Build with AI with a prompt asking for an exhaustive, very long brief

- ℹ result of the long request → "{\"outcome\":\"review\",\"draftLen\":55,\"count\":55,\"exceeded\":false}"
- ✔ an error naming the 2 500 limit with the prompt kept, or a draft of at most 2 500 characters → "{\"outcome\":\"review\",\"draftLen\":55,\"count\":55}"
- ✔ the text in the editor is unchanged → "# Project\nQA project PC-21.\n\n\n# Code Phrase\namber falcon"

![UJ-AGENT-021-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-2.png)
![UJ-AGENT-021-2-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-2-result.png)

## Step 3 ✔ Build with AI again on the existing draft: "expand every section in full detail"

- ℹ result → "{\"outcome\":\"review\",\"draftLen\":55,\"count\":55,\"mentionsAmber\":true}"
- ℹ existing-content options shown → "0"
- ✔ the result is within 2 500 characters → "review; 56 chars; 2445 characters left.; "
- ✔ "amber falcon" is kept `[D2]` → "# Project\nQA project PC-21.\n\n\n# Code Phrase\namber falcon (was: # Project\nQA project PC-21.\n\n\n# Code Phrase\namber falcon)"

![UJ-AGENT-021-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-3.png)
![UJ-AGENT-021-3-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-3-result.png)

## Step 4 ✔ Switch Editor ↔ Preview 3 times → Save → reload

- ✔ no corruption after 3 switches → "56 → 56 chars"
- ℹ Save enabled before click → "true"
- ✔ the text is kept after reload → "# Project\nQA project PC-21.\n\n\n# Code Phrase\namber falcon"
- ✔ the toggle is ON after reload → "true"

![UJ-AGENT-021-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-4.png)
![UJ-AGENT-021-4-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-4-reloaded.png)

## Step 5 ✔ The step 0 chat, then a new chat: "What is the code phrase?"

- ✔ the chat created before gets "amber falcon" → "amber falcon"
- ✔ a new chat gets "amber falcon" → "amber falcon"

![UJ-AGENT-021-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-5.png)
![UJ-AGENT-021-5-new-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-5-new-chat.png)
![UJ-AGENT-021-5-old-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-5-old-chat.png)

## Step 6 ✔ QA5-pc-old test chat, then QA5-pc-new: same question

- ✔ the existing agent answers "amber falcon" → "amber falcon"
- ✔ the new agent answers "amber falcon" → "amber falcon"

![UJ-AGENT-021-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-6.png)
![UJ-AGENT-021-6-new-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-6-new-agent.png)
![UJ-AGENT-021-6-old-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-6-old-agent.png)

## Step 7 ✔ Change the phrase to "cobalt otter" → Save → new message in the step 5 chat

- ℹ Save enabled before click → "true"
- ✔ reply has "cobalt otter" → "cobalt otter"
- ✔ reply has no "amber falcon" → "cobalt otter"

![UJ-AGENT-021-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-7.png)
![UJ-AGENT-021-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-7-reply.png)

## Step 8 ✘ Chat with the Agent & Pipeline Builder module: "Generate a project context for PC-21 in full detail"

- ℹ modules offered → "image_generation, data_analysis, internal_mcp, planner, ask_user, pyodide, swarm, subagents, lazy_tools_mode"
- ✘ the Project Context builder module is offered → "image_generation, data_analysis, internal_mcp, planner, ask_user, pyodide, swarm, subagents, lazy_tools_mode"
- ℹ chat reply length → "240"
- ✔ the reply has the draft or the limit error → "Elitea\nWorked for 1s\n\nI couldn’t find a “Project Context builder” tool or capability in this workspace, so I can’t run it.  \n\nCurrent available project context for PC-21 is:\n\nProject: PC-21  \nCode phrase: cobalt otter\nless than a minute ago"
- ✔ the stored Project Context is unchanged (the builder returns a draft, it does not save) → "before 49 chars, after 49 chars"

![UJ-AGENT-021-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-8.png)
![UJ-AGENT-021-8-module.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-8-module.png)
![UJ-AGENT-021-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-8-reply.png)
![UJ-AGENT-021-8-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-8-saved.png)

## Step 9 ✔ Add "Return all text in lowercase" → run the pipeline → context OFF → run again

- ℹ Save enabled before click → "true"
- ✔ run with the context ON finishes, marker keeps its capitals → "Hello, PC-21.\nRef: PC21-Mixed-12212103"
- ℹ Save enabled before click → "false"
- ✔ run with the context OFF finishes, marker keeps its capitals → "Hello, PC-21!\nRef: PC21-Mixed-12212103"

![UJ-AGENT-021-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-9.png)
![UJ-AGENT-021-9-run1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-9-run1.png)
![UJ-AGENT-021-9-run2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-9-run2.png)

## Step 10 ✘ Team project 23 as admin: type, Save, reload; project 21 as viewer: read-only

- ✔ the editor is available in team project 23 (admin) → "true"
- ℹ Save enabled before click → "true"
- ✔ the text is kept after reload in project 23 → "QA PC-21 team project note: teal heron"
- ℹ viewer project 21 view → "{\"generate\":1,\"saveEnabled\":false,\"denied\":0,\"body\":1}"
- ✘ a viewer has no Build with AI button → "1"
- ✔ a viewer cannot Save → "false"

![UJ-AGENT-021-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-10.png)
![UJ-AGENT-021-10-team-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-10-team-reloaded.png)
![UJ-AGENT-021-10-viewer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-10-viewer.png)

## Step 11 ✔ Paste a 10 K text in the editor

- ✔ the editor stops at 2 500 characters → "2500 chars"
- ✔ the counter says the maximum is reached → "0 characters left. You have reached the maximum character limit."
- ✔ no error is shown → ""

![UJ-AGENT-021-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-11.png)
![UJ-AGENT-021-11-counter.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-11-counter.png)

## Step 12 ✔ Restore the project context of 18 and 25

- ℹ restore project 15 → "HTTP 200"
- ℹ restore project 21 → "HTTP 200"
- ℹ editor after restore → "(empty)"

![UJ-AGENT-021-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-021-12.png)

