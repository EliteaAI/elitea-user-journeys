# UJ-FORK-002 — Fork a published agent into my project and keep working on it as a fork: latest run

**KNOWN** · run `12301434` · published 2026-12-30 10:42 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **PARTIAL (D1, D2, D3)** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-FORK-002](../../journeys/fork/UJ-FORK-002-fork-published-agent.md) · spec: [UJ-FORK-002-fork-published-agent.js](../../specs/fork/journeys/UJ-FORK-002-fork-published-agent.js) · report: [2026-12-30-maryna-apanasik-UJ-FORK-002.md](../../reports/fork/2026-12-30-maryna-apanasik-UJ-FORK-002.md) · [history](../../history/fork/UJ-FORK-002.md) · all files: Release [`evidence-fork`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-fork)

🎬 **Video of the whole run:** [UJ-FORK-002-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced

## Step 0 ✔ Seed the publisher agent (published as pub-v1) and a local agent (API)

- ℹ published → "pub-v1: listing 117"
- ✔ the publisher agent is published (version pub-v1 listed) → "{\"catalog_agent_id\":\"117\",\"catalog_version_id\":\"117\",\"public_agent_id\":\"180\",\"public_version_id\":\"281\",\"release_id\":\"116\",\"source_version_id\":\"280\",\"version_name\":\"pub-v1\"}"

![UJ-FORK-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-0.png)

## Step 1 ✔ Open Agent Hub and find the published agent

- ✔ the published agent is listed in Agent Hub → "qa5-fk2-pub-12301434"
- ✔ the listing shows the version pub-v1 → "Marketplace\nqa5-fk2-pub-12301434\nqa5-fk2-pub-12301434\npub-v1\n0\nHire\nTry in chat\nOverview\nCategory: Quality Assurance · by the publisher\nQA5 fork2 publisher ag"

![UJ-FORK-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-1.png)
![UJ-FORK-002-1-listing.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-1-listing.png)

## Step 2 ✔ Fork it into my project (Hire → Fork)

- ℹ fork wizard step 1 → "Hire qa5-fk2-pub-12301434\nStep 1 of 4: Version\nChoose a version\npub-v1 (current)\nCancel\nNext"
- ✔ the wizard offers the published version pub-v1 → "Hire qa5-fk2-pub-12301434\nStep 1 of 4: Version\nChoose a version\npub-v1 (current)\nCancel\nNext"
- ✔ step 2 has Fork selected ("an editable copy that remembers the version it came from") → "Hire qa5-fk2-pub-12301434\nStep 2 of 4: Mode\nChoose how to hire\nInstall (recommended)\nThe definition is read-only and pinned to this version. Upgrades are your choice.\nFork\nYou get an editable copy. It"
- ℹ target project choice in the wizard (old app: Fork parameters has a Project select, source project not offered) → "none: the fork lands in the current project"
- ℹ after Hire → "Hired. The agent is in your Workshop."
- ✔ the wizard confirms the fork ("Fork Complete" in the old app) → "Hired. The agent is in your Workshop."
- ✔ a "Got it" button leading to the fork is shown (old app) → "Open the agent / Got it"

![UJ-FORK-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-2.png)
![UJ-FORK-002-2-review.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-2-review.png)

## Step 3 ✘ The fork opens in my project with the published version's configuration and names its origin

- ✔ after the wizard the browser is on the fork → "/app/agents/all/190?name=qa5-fk2-pub-12301434"
- ✔ the page says it was forked from the published agent and version → "Forked from qa5-fk2-pub-12301434 pub-v1. Open the listing Edit bindings"
- ✔ the instructions carry the publisher's marker → "Ref: PUB-V1-12301434"
- ℹ versions of the fork → "base (old app: \"base\")"
- ✔ exactly one version → "base"
- ✘ the publisher's tag travelled with the fork (old app: tags are copied) `[D3]` → "Tags field empty"

![UJ-FORK-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-3.png)
![UJ-FORK-002-3-fork.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-3-fork.png)

## Step 4 ✘ "Forked from" in card view and table view points to the published original

- ✔ table view: the fork row shows a "Forked from" link → "qa5-fk2-pub-12301434"
- ✔ table view: the row names the source and version → "qa5-fk2-pub-12301434 QA5 fork2 publisher agent Forked from Draft · Forked from qa5-fk2-pub-12301434 pub-v1 MA Dec 30"
- ℹ table link opens → "/app/agents/all/117 — \"Agent not found\""
- ✘ the table link opens the published original (listing or agent), not an error page `[D1]` → "/app/agents/all/117 | Agents\nAgent\nAgent not found\nThis agent no longer exists."
- ✔ card view: the fork shows "Forked from" → "list text"

![UJ-FORK-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-4.png)
![UJ-FORK-002-4-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-4-card.png)
![UJ-FORK-002-4-link-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-4-link-result.png)
![UJ-FORK-002-4-table.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-4-table.png)

## Step 5 ✘ Compare to Public Version is offered on the fork and not on a local agent

- ℹ fork: lifecycle menu → "Share version link | Fork | Publish | Share agent link | Release history | Governance"
- ℹ fork: version menu → "base\nDEFAULT | Set as default | Delete version"
- ✘ the fork offers "Compare to public version" `[D2]` → "Share version link | Fork | Publish | Share agent link | Release history | Governance | base\nDEFAULT | Set as default | Delete version"
- ℹ local agent: menus → "Share version link | Fork | Publish | Share agent link | Release history | Governance | base\nDEFAULT | Set as default | Delete version"
- ✔ a local (non-fork) agent does not offer "Compare to public version" → "Share version link | Fork | Publish | Share agent link | Release history | Governance | base\nDEFAULT | Set as default | Delete version"
- ✔ a local agent shows no "Forked from" / upstream-update notice → "Agents\nqa5-fk2-local-12301434\nbase\nSave As Version\nOpen in Chats\nCopy to project\nStop agent\nSave\nDiscard\nConfiguration\nP"

![UJ-FORK-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-5.png)
![UJ-FORK-002-5-local.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-5-local.png)

## Step 6 ✘ The publisher releases pub-v2 and I edit my fork: the publisher's change shows next to my edit

- ✔ the fork page shows the instructions with my local edit → "LOCAL EDIT 12301434"
- ✔ the fork tells that the publisher released a newer version (pub-v2) → "Upstream update available: pub-v2. See the versions"
- ✔ a way to compare with the publisher's version is offered → "Review update"
- ℹ review dialog → "Review the upstream update\nBase is pub-v1, theirs is pub-v2, ours is your draft base.\nInstructions Conflict: both sides changed it\n\nBase\n\nYou are PUB, a publisher test agent used to check forking of public agents. Answer every question in one short sentence and end with the line below.\nRef: 
- ✔ the dialog opens → "Review the upstream update\nBase is pub-v1, theirs is pub-v2, ours is your draft "
- ✔ the publisher's change (pub-v2 instructions and welcome message) is shown → "Review the upstream update\nBase is pub-v1, theirs is pub-v2, ours is your draft base.\nInstructions Conflict: both sides changed it\n\nBase\n\nYou are PUB, a publisher test agent used to check forking of p"
- ✔ my local edit is shown on the same screen → "LOCAL EDIT 12301434"
- ✘ the dialog has public/your version pickers (old app: Your version / Public version) `[D2]` → "comboboxes: 0"

![UJ-FORK-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-6.png)
![UJ-FORK-002-6-review.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-6-review.png)

## Step 7 ✔ The comparison is read-only: closing it changes neither my fork nor the publisher's agent

- ℹ apply button state → "disabled until every conflict is resolved"
- ✔ the compared texts are not editable text fields → "text fields: 0"
- ✔ my fork still has my edit and the v1 text (nothing was merged) → "instructions"
- ✔ the fork still has exactly one version (no new version was created) → "base"

![UJ-FORK-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-7.png)
![UJ-FORK-002-7-after-close.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-7-after-close.png)

## Step 8 ✔ Publish the fork to Agent Hub on its own

- ℹ tag added by hand before publishing → "qa_parity"
- ℹ validation report → "Publish version\nPreparation\nValidation\nPublishing\nPASSValidation PASS for version 224\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'fork-pub-v1'\nCancel\nPublish"
- ✔ validation of the fork passes (tags and instructions travelled with the fork) → "Publish version\nPreparation\nValidation\nPublishing\nPASSValidation PASS for version 224\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'fork-pub-v1'\nCancel\nPublish"
- ✔ the fork's version is published → "base:draft,fork-pub-v1:published"
- ✔ Agent Hub lists two separate entries: the original and the fork → "entries named qa5-fk2-pub-12301434: 2"
- ✔ the fork has its own entry with version fork-pub-v1 → "entry with fork-pub-v1"
- ✔ its page differs from the original agent's page → "/app/marketplace/agents/143 vs /app/marketplace/agents/141"
- ✔ the new entry can be forked again → "Choose how to hire"

![UJ-FORK-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-8.png)
![UJ-FORK-002-8-own-listing.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-8-own-listing.png)

## Step 9 ✔ Clean up the fixtures (API)

- ℹ unpublish fork version → "HTTP 200"
- ℹ unpublish pub-v2 → "HTTP 200"
- ℹ unpublish pub-v1 → "HTTP 409"
- ℹ delete fork → "HTTP 204"
- ℹ delete local agent → "HTTP 204"
- ℹ delete publisher agent → "HTTP 204"
- ✔ cleanup requests were sent → "see info rows"

![UJ-FORK-002-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-002-9.png)

