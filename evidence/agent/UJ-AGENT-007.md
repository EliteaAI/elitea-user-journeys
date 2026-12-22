# UJ-AGENT-007 — Review changes: compare versions side by side, fix one in place, check a fork against its public original: latest run

**KNOWN** · run `12211600` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-AGENT-007](../../journeys/agent/UJ-AGENT-007-compare-versions.md) · spec: [UJ-AGENT-007-compare-versions.js](../../specs/agent/journeys/UJ-AGENT-007-compare-versions.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-007.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-007-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D11** reproduced · **D12** not reproduced

## Step 0 ✔ Seed fixtures (API)

- ℹ artifact toolkit → "42 qa5-hitl-del"
- ℹ v2 + artifact toolkit → "HTTP 201"
- ℹ v2 + sub-agent → "HTTP 201"

![UJ-AGENT-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-0.png)

## Step 1 ✔ One-version agent: no Compare versions

- ✔ no compare icon on a one-version agent → "compare-versions-button count 0"
- ✔ the ⋮ menu has no "Compare versions" → "Share version link · Fork · Publish · Share agent link · Release history · Governance"

![UJ-AGENT-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-1.png)
![UJ-AGENT-007-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-1-menu.png)

## Step 2 ✔ Three-version agent: ⋮ → Compare versions → Compare with v2

- ✔ the ⋮ menu offers "Compare versions" → "Share version link · Compare versions · Fork · Publish · Share agent link · Release history · Governance"
- ℹ picker text → "Compare versions\nBase version\n\nbase\n\nCompare with\nv3\nCompare with\nCancel\nCompare"
- ✔ the picker shows Base version and Compare with → "Compare versions\nBase version\n\nbase\n\nCompare with\nv3\nCompare with\nCancel\nCompare"
- ✔ the result names both versions (base / v2) → "Compare versions\nInstructions\nUser Interaction\nTools & Skills\nInstructions\nbase · Aliaksandr Valadzko\nYou are a helpful assistant for version comparison.\nAlways end every answer with: Ref: CMP-BASE-1-12211600\nv2 · Aliaksandr Valadzko\nYou are a helpful assistant for version comparison.\nAlw
- ✔ D-A: the result has no per-column Save button (read-only port) → " · Change versions · Close"

![UJ-AGENT-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-2.png)

## Step 3 ✔ Instructions: the added line and the changed marker are marked, the shared first line is not

- ✔ two Instructions panes → "text-diff-modified count 2"
- ℹ marked segments → {"base": "CMP-BASE-1-12211600", "v2": "\nAlways answer in bullet points. | CMP-V2-2-12211600"}
- ✔ v2 marks the added "bullet points" line → "\nAlways answer in bullet points. | CMP-V2-2-12211600"
- ✔ v2 marks its changed Ref marker → "\nAlways answer in bullet points. | CMP-V2-2-12211600"
- ✔ base marks its own Ref marker as the difference → "CMP-BASE-1-12211600"
- ✔ the shared first line is not marked → "\nAlways answer in bullet points. | CMP-V2-2-12211600 || CMP-BASE-1-12211600"

![UJ-AGENT-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-3.png)

## Step 4 ✔ User Interaction: welcome messages and starters, differences marked

- ✔ both welcome messages shown → "Compare versions\nInstructions\nUser Interaction\nTools & Skills\nWelcome message\nbase · Aliaksandr Valadzko\nHi v1\nv2 · Aliaksandr Valadzko\nHello v2\nConversation starters\nbase · Aliaksandr Valadzko\nStart A\nStart B\nv2 · Aliaksandr Valadzko\nStart A2\nStart B\nChange versions\nClose"
- ✔ both starter lists shown → "Compare versions\nInstructions\nUser Interaction\nTools & Skills\nWelcome message\nbase · Aliaksandr Valadzko\nHi v1\nv2 · Aliaksandr Valadzko\nHello v2\nConversation starters\nbase · Aliaksandr Valadzko\nStart A\nStart B\nv2 · Aliaksandr Valadzko\nStart A2\nStart B\nChange versions\nClose"
- ✔ the differing words are marked → "Hi | v1 || Hello | v2 || A ||  || A2 || "

![UJ-AGENT-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-4.png)

## Step 5 ✔ Tools & Skills: v2 lists the toolkit and the sub-agent

- ℹ tools text → "Compare versions\nInstructions\nUser Interaction\nTools & Skills\nTools & Skills\nbase · Aliaksandr Valadzko\nv2 · Aliaksandr Valadzko\nqa5-hitl-delToolkit\nQA5-cmp-sub-12211600Agent\nChange versions\nClose"
- ✔ v2 lists the sub-agent → "Compare versions\nInstructions\nUser Interaction\nTools & Skills\nTools & Skills\nbase · Aliaksandr Valadzko\nv2 · Aliaksandr Valadzko\nqa5-hitl-delToolkit\nQA5-cmp-sub-12211600Agent\nChange versions\nClose"
- ✔ v2 lists the artifact toolkit → "Compare versions\nInstructions\nUser Interaction\nTools & Skills\nTools & Skills\nbase · Aliaksandr Valadzko\nv2 · Aliaksandr Valadzko\nqa5-hitl-delToolkit\nQA5-cmp-sub-12211600Agent\nChange versions\nClose"
- ℹ toolkit row → "qa5-hitl-delToolkit"
- ✔ the toolkit is labelled as a toolkit, not as an agent `[D12]` → "qa5-hitl-delToolkit"

![UJ-AGENT-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-5.png)

## Step 6 ✔ D-A: no Sub-agents section (parity difference)

- ✔ D-A: the sections are Instructions / User Interaction / Tools & Skills only (no Sub-agents) → "Instructions · User Interaction · Tools & Skills"

![UJ-AGENT-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-6.png)

## Step 7 ✔ Change versions → Compare with v3

- ✔ the right column now shows v3 → "Compare versions\nInstructions\nUser Interaction\nTools & Skills\nInstructions\nbase · Aliaksandr Valadzko\nYou are a helpful assistant for version comparison.\nAlways end every answer with: Ref: CMP-BASE-1-12211600\nv3 · Aliaksandr Valadzko\nYou are a helpful assistant for version comparison. v3.\

![UJ-AGENT-007-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-7.png)

## Step 8 ✔ D-A: no editable field in the dialog → fix base in the editor instead (control)

- ✔ D-A: the comparison panes are read-only (no editable field) → "editable fields 0"
- ✔ D-A: Close with nothing unsaved closes at once (no guard to answer) → "modal hidden"
- ℹ version shown in the editor → "base"
- ℹ saved version (API read) → {"id": "162", "name": "base", "has_fix": true}
- ✔ after reload the base Instructions hold the fixed marker → "You are a helpful assistant for version comparison.\nAlways end every answer with: Ref: CMP-BASE-9-12211600"

![UJ-AGENT-007-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-8.png)

## Step 9 ✔ Test the base version: reply carries the fixed marker

- ✔ the reply ends with the fixed Ref marker → "I’m an AI assistant that helps compare versions, analyze differences, and answer related questions.  \n\nRef: CMP-BASE-9-12211600"

![UJ-AGENT-007-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-9.png)

## Step 10 ✔ Close both ways: Cancel on the picker, X on the result

- ✔ Cancel on the picker closes the dialog → "hidden"
- ✔ X on the result closes the dialog (no guard) → "hidden"

![UJ-AGENT-007-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-10.png)

## Step 11 ✔ D-A: no "Compare to public version" item (parity difference)

- ✔ D-A: the ⋮ menu has no "Compare to public version" → "Share version link · Compare versions · Fork · Publish · Share agent link · Release history · Governance"
- ✔ D-A: a fork has no "Compare to public version" either → "Test Case Generator1: Share version link · Fork · Publish · Share agent link · Release history · Governance"

![UJ-AGENT-007-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-11.png)
![UJ-AGENT-007-11-fork.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-11-fork.png)

## Step 12 ✘ Viewer project: an agent with 2+ versions → what Compare shows

- ℹ viewer project agents → 89
- ✔ the Viewer project has an agent with 2+ versions → {"id": "90", "name": "Test Agent", "versions": 2}
- ℹ viewer agent → {"id": "90", "name": "Test Agent", "versions": 2}
- ℹ viewer ⋮ items → "Share version link · Compare versions · Fork · Publish · Share agent link · Release history · Governance"
- ✔ D-A: a Viewer is offered Compare (new behaviour: read-only compare for any reader) → "icon 1; menu: Share version link · Compare versions · Fork · Publish · Share agent link · Release history · Governance"
- ℹ viewer holds fork / publish permission → {"fork": true, "publish": true}
- ℹ viewer toolbar buttons → "Save As Version · Open in Chats · Stop agent · Save · Discard"
- ✘ a Viewer (no publish permission) is not offered Publish `[D11]` → "Share version link · Compare versions · Fork · Publish · Share agent link · Release history · Governance"

![UJ-AGENT-007-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-12.png)
![UJ-AGENT-007-12-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-007-12-menu.png)

