# UJ-AGENT-014 — Tell every agent about my project once: Project Context reaches every run, can be turned off, and stays out of sub-agents: latest run

**KNOWN** · run `12111519` · published 2026-12-11 18:11 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **PASS with defects** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-014](../../journeys/agent/UJ-AGENT-014-project-context.md) · spec: [UJ-AGENT-014-project-context.js](../../specs/agent/journeys/UJ-AGENT-014-project-context.js) · report: [2026-12-09-AksanaBakovets.md](../../reports/agent/2026-12-09-AksanaBakovets.md) · [history](../../history/agent/UJ-AGENT-014.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

Known defects: **D17** reproduced

## Step 0 ✔ Seed fixtures (API): QA5-ctx, QA5-ctx-parent with QA5-ctx-child


![UJ-AGENT-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-0.png)

## Step 1 ✔ Settings → Project Context: type the phrase, Enable ON, Save, reload

- ℹ Save button enabled before click → "true"
- ✔ after reload the editor keeps the phrase → "QA-CTX-PHRASE: copper phoenix rises at noon"
- ✔ after reload the toggle is ON → "true"
- ℹ "When should this context be used?" field (old app has it, max 300) → "absent"

![UJ-AGENT-014-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-1.png)

## Step 2 ✔ Open QA5-ctx → test chat → ask for the QA-CTX-PHRASE

- ✔ reply contains "copper phoenix" → "copper phoenix rises at noon"
- ℹ agent "Ignore Project Context" switch (old app: Advanced checkbox) → "absent"

![UJ-AGENT-014-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-2.png)
![UJ-AGENT-014-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-2-reply.png)

## Step 3 ✔ Chat → new conversation with QA5-ctx as participant → same question

- ✔ reply contains "copper phoenix" → "copper phoenix rises at noon"

![UJ-AGENT-014-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-3.png)
![UJ-AGENT-014-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-3-reply.png)

## Step 4 ✔ Change the context to "silver heron", Save → ask again in the same chat

- ℹ Save button enabled before click → "true"
- ✔ reply contains "silver heron" → "silver heron lands at dusk"
- ✔ reply does not contain "copper phoenix" → "silver heron lands at dusk"

![UJ-AGENT-014-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-4.png)
![UJ-AGENT-014-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-4-reply.png)

## Step 5 ✘ QA5-ctx-parent test chat → ask the sub-agent for the phrase

- ✔ the sub-agent card is shown in the parent's Tools → "QA5-ctx-child-12111519"
- ✔ the parent called the sub-agent (a sub-agent chip / transcript in the run) → "0 chips; CHAT WITH THIS AGENT\nClear chat\nAksana Bakovets\nAsk your sub-agent QA5-ctx-child-12111519 for the QA-CTX-PHRASE and quote its answer verbatim.\nless than a minute ago\nQA5-ctx-parent-12111519\nThought for 1 sec\nQA5-ctx-child-12111519\n\nsilver heron lands at dusk\n\nless than a minute 
- ✘ the sub-agent answer has no "silver heron" (CHILD-DOES-NOT-KNOW) `[D17]` → "\nelitea_agent_334_v_425\nsilver heron lands at dusk\nllm\nsilver heron lands at dusk\n\nsilver heron lands at dusk\n\nless than a minute ago\n\nGPT-5.6-Terra"
- ℹ parent itself quotes the context too → true

![UJ-AGENT-014-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-5.png)
![UJ-AGENT-014-5-child.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-5-child.png)
![UJ-AGENT-014-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-5-reply.png)

## Step 6 ✔ Enable OFF, Save → ask QA5-ctx in a new chat; toggle OFF after reload

- ℹ Save button enabled before click → "false"
- ✔ after reload the toggle is OFF → "checked=false, banner=1"
- ✔ reply has no "silver heron" → "UNKNOWN"

![UJ-AGENT-014-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-6.png)
![UJ-AGENT-014-6-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-6-off.png)
![UJ-AGENT-014-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-6-reply.png)

## Step 7 ✔ Editor: paste 2 600 chars → stops at 2 500; Import the 2 600-char .md → rejected

- ✔ the editor holds at most 2 500 characters → "editor length 2500"
- ✔ the counter says 0 characters left / maximum reached → "0 characters left. You have reached the maximum character limit."
- ✔ the Import markdown file button is shown → "Import markdown file"
- ✔ import shows "File content exceeds 2500 characters" → "toast shown"

![UJ-AGENT-014-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-7.png)
![UJ-AGENT-014-7-counter.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-7-counter.png)

## Step 8 ✔ Restore the project context (cleanup)

- ℹ restore → "HTTP 200"
- ℹ editor after restore → "(empty)"

![UJ-AGENT-014-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-014-8.png)

