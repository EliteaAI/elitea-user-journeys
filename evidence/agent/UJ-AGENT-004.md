# UJ-AGENT-004 — Release: publish an agent through validation, find it in the catalog, take it back: latest run

**KNOWN** · run `12092322` · published 2026-12-10 07:12 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **PASS with defects** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-AGENT-004](../../journeys/agent/UJ-AGENT-004-publish-catalog-unpublish.md) · spec: [UJ-AGENT-004-publish-catalog-unpublish.js](../../specs/agent/journeys/UJ-AGENT-004-publish-catalog-unpublish.js) · report: [2026-12-10-AksanaBakovets-j4.md](../../reports/agent/2026-12-10-AksanaBakovets-j4.md) · [history](../../history/agent/UJ-AGENT-004.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-004-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D8** reproduced · **D9** reproduced

## Step 0 ✔ Seed the agent without a description + a control with one (API)

- ℹ pubbot + artifact toolkit → "HTTP 201"
- ℹ pubbot description stored → "\"\""

![UJ-AGENT-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-0.png)

## Step 1 ✔ Open the agent → ⋮ → Publish → the wizard opens on Preparation

- ✔ the publish dialog opens on Preparation → "Preparation"
- ℹ Publish button in the action bar (TMS 0205) → 0

![UJ-AGENT-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-1.png)

## Step 2 ✔ Continue stays blocked until name + category + terms are set

- ✔ with nothing set the wizard stays on Preparation → "Preparation"
- ✔ it names each missing condition (name, category, terms) → {"name": 1, "category": 1, "terms": 1}
- ✔ Continue is enabled once all three are set → "enabled"

![UJ-AGENT-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-2.png)
![UJ-AGENT-004-2-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-2-empty.png)

## Step 3 ✔ Continue → Validation shows critical findings; Publish is refused

- ℹ validation (no description, no tags) → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 209\nCritical issues\nno tags defined — add at least one relevant tag\nWarnings\nagent description is too short for meaningful discovery\nno conversation starters — users won't know how to begin\nRecommendations\n
- ✔ the wizard is on Validation → "Validation"
- ✔ validation FAILs with at least one critical issue → "no tags defined — add at least one relevant tag"
- ℹ TMS 0197 vs new: description finding is critical → false
- ℹ TMS 0197 vs new: description finding is a warning → true
- ✔ Publish is refused: the wizard stays on Validation and says why → " know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-v1-12092322'\nValidation failed. Fix the critical issues above, then run validation again.\nThis version cannot be published until validation passes.\nno tags defined — add at least one relevant tag\nCancel\
- ✔ nothing was published → "draft"

![UJ-AGENT-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-3.png)

## Step 4 ✔ Close, fix the critical issues (description + a tag), reopen with a new version name → validation passes

- ℹ saved (API read) → {"description": "QA5 agent that answers with its publish marker.", "tags": ["qa_parity"]}
- ℹ validation (fixed) → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 209\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-v2-12092322'\nCancel\nPublish"
- ✔ validation passes (no critical issues) → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 209\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-v2-12092322'\nCancel\nPublish"
- ✔ Publish is enabled → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 209\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like"

![UJ-AGENT-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-4.png)

## Step 5 ✔ Publish → success; the published version does not carry the artifact toolkit

- ✔ publish succeeds (the dialog closes, no error) → "closed"
- ℹ versions (API read) → [{"id": "209", "name": "base", "status": "draft"}, {"id": "215", "name": "qa5-v2-12092322", "status": "published"}]
- ℹ published version tools (API read) → ["artifact"]
- ℹ published version keeps the artifact toolkit (no credential to strip) → true

![UJ-AGENT-004-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-5.png)

## Step 6 ✔ Marketplace → search the agent → its card is shown

- ✔ the listing card is shown in the Marketplace → "QA5-pubbot-12092322"

![UJ-AGENT-004-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-6.png)

## Step 7 ✔ Viewer project → open the card → Try in chat → reply with the marker

- ℹ viewer chat → "/app/chat/221"
- ✔ the reply contains the marker → "I’m the publish parity agent, an AI assistant that helps with publishing-related tasks. Ref: PUB-OK-12092322"

![UJ-AGENT-004-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-7.png)

## Step 8 ✘ Back on the agent → ⋮ → Unpublish → gone from the Marketplace

- ℹ control D8: Share version link → lifecycle notice → "The link has been copied to the clipboard."
- ✔ the ⋮ menu offers Unpublish → "VERSION\nShare version link\nCompare versions\nFork\nUnpublish\nENTITY\nShare agent link\nRelease history\nGovernance"
- ✘ the notice "This version is no longer published." is shown `[D8]` → "notice"
- ✔ the Marketplace search no longer finds it → "QA5-pubbot-12092322"

![UJ-AGENT-004-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-8.png)
![UJ-AGENT-004-8-ctrl.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-8-ctrl.png)
![UJ-AGENT-004-8-notice.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-8-notice.png)

## Step 9 ✘ Reopen the Viewer chat → history intact; it says the agent is unpublished; the composer is disabled

- ✔ earlier messages are still visible → "messages 2"
- ℹ participant warning (ParticipantWarning.tsx:63-74) → 0
- ✘ the chat says the agent/version is no longer published `[D9]` → "no notice element; body checked"
- ✘ the composer is disabled `[D9]` → "disabled false"
- ℹ reply after unpublish → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n1 minute ago"

![UJ-AGENT-004-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-9.png)
![UJ-AGENT-004-9-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-9-after.png)

## Step 10 ✔ Control: the agent WITH a description passes validation on the first try

- ℹ control validation → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 210\nCritical issues\nno tags defined — add at least one relevant tag\nWarnings\nno conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-c1
- ✔ control: the description raises no critical finding → "no tags defined — add at least one relevant tag"
- ℹ control critical issues → "no tags defined — add at least one relevant tag"
- ✔ control: Publish is enabled → "enabled"

![UJ-AGENT-004-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-10.png)

