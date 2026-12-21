# UJ-AGENT-001 — Build an agent, prove it, evolve it safely: latest run

**KNOWN** · run `12211440` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS with defect (D1 Low)** · old app **WORKS** · priority 1

Journey: [UJ-AGENT-001](../../journeys/agent/UJ-AGENT-001-build-prove-version.md) · spec: [UJ-AGENT-001-build-prove-version.js](../../specs/agent/journeys/UJ-AGENT-001-build-prove-version.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-001.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-001-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed: nothing (J1 creates in the UI)


![UJ-AGENT-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-0.png)

## Step 1 ✔ Agents → New agent: form opens, Save disabled

- ✔ create form shows Name and Description → "https://demo.elitea.ai/app/agents/create"
- ✔ Save is disabled on the empty form → ""

![UJ-AGENT-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-1.png)

## Step 2 ✔ Fill Name, Description, Instructions with SCRIBE-1

- ✔ Save becomes enabled → "enabled=true"

![UJ-AGENT-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-2.png)

## Step 3 ✔ Save

- ✔ agent page opens with the name in the header → "QA5-release-scribe-12211440"
- ✔ version selector shows the first version → "base"

![UJ-AGENT-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-3.png)

## Step 4 ✔ Test chat: send the release message (expect SCRIBE-1)

- ✔ reply contains this run's SCRIBE-1 marker → "Ref: SCRIBE1-12211440\n\nWhat changed\n\nFixed login timeouts for a more reliable sign-in experience.\nAdded dark mode for more comfortable viewing in low-light settings.\n\nRef: REL-12011227"

![UJ-AGENT-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-4.png)
![UJ-AGENT-001-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-4-reply.png)

## Step 5 ✔ Instructions → replace with SCRIBE-2

- ✔ instructions now carry SCRIBE-2 → "You write release notes. Start every reply with the line: Ref: SCRIBE2-12211440. Then give a heading 'WHAT CHANGED' in capitals and one bullet per change."
- ✔ Save becomes enabled → "enabled=true"

![UJ-AGENT-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-5.png)

## Step 6 ✔ Save As Version → v2-caps

- ✔ version selector shows v2-caps → "v2-caps · https://demo.elitea.ai/app/agents/latest/102/122"

![UJ-AGENT-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-6.png)

## Step 7 ✔ Test chat on v2-caps: same message (expect SCRIBE-2)

- ✔ reply contains this run's SCRIBE-2 marker → "Ref: SCRIBE2-12211440\n\nWHAT CHANGED\nFixed login timeout issues for a more reliable sign-in experience.\nAdded dark mode for more comfortable viewing in low-light settings.\n\nRef: REL-12011227"

![UJ-AGENT-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-7.png)
![UJ-AGENT-001-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-7-reply.png)

## Step 8 ✘ Open version selector: both versions listed, first is default

- ✔ both versions are listed → "v2-caps – 21.12.2026\nAliaksandr Valadzko · Dec 21, 2026, 2:41 PM | base | Set as default | Delete version"
- ✘ the first version carries the default marker `[D1]` → "(no default marker)"

![UJ-AGENT-001-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-8.png)

## Step 9 ✔ Select the first version: instructions show SCRIBE-1

- ✔ instructions show SCRIBE-1, not SCRIBE-2 → "You write release notes. Start every reply with the line: Ref: SCRIBE1-12211440. Then give a heading 'What changed' and one bullet per change."

![UJ-AGENT-001-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-001-9.png)

