# UJ-AGENT-009 — Use a published agent in chat: choose its version, and keep working when versions are unpublished: latest run

**Corresponds to Old app** · run `12102326` · published 2026-12-10 20:45 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-009](../../journeys/agent/UJ-AGENT-009-published-version-in-chat.md) · spec: [UJ-AGENT-009-published-version-in-chat.js](../../specs/agent/journeys/UJ-AGENT-009-published-version-in-chat.js) · report: [2026-12-10-AksanaBakovets-j9.md](../../reports/agent/2026-12-10-AksanaBakovets-j9.md) · [history](../../history/agent/UJ-AGENT-009.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-009-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed an agent with 3 versions (API), then publish each version through the UI wizard

- ℹ versions after publish → ["base:draft", "v2:draft", "v3:draft", "QA5-ver-pub-12102326-v1:published", "QA5-ver-pub-12102326-v2:published", "QA5-ver-pub-12102326-v3:published"]
- ✔ three versions are published (API read after the UI publish) → "published: 3"

![UJ-AGENT-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-0.png)

## Step 1 ✔ Open a chat and add the published agent; the selector shows the latest version

- ✔ the version selector is shown for the added agent → "no selector"
- ℹ default version in the selector (old app: base) → "base"

![UJ-AGENT-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-1.png)
![UJ-AGENT-009-1-added.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-1-added.png)

## Step 2 ✔ Switch the version to V2, then V1 — each choice sticks

- ✔ the selector shows V2 after the switch → "QA5-ver-pub-12102326-v2"
- ✔ the selector shows V1 (no revert to V3) → "QA5-ver-pub-12102326-v1"

![UJ-AGENT-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-2.png)
![UJ-AGENT-009-2-v1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-2-v1.png)

## Step 3 ✔ Send "Who are you?" — answered by V1, selector still V1

- ✔ reply carries the V1 marker → "I’m an AI assistant, version one. Ref: VPUB-1"
- ✔ selector still shows V1 → "QA5-ver-pub-12102326-v1"

![UJ-AGENT-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-3.png)
![UJ-AGENT-009-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-3-reply.png)

## Step 4 ✔ New chat → add the agent → pick V2 → send twice; both replies carry V2

- ✔ 1st reply carries the V2 marker → "Please provide your first question. Ref: VPUB-2"
- ✔ 2nd reply still carries V2 (no revert to latest) → "Please provide your second question. Ref: VPUB-2"
- ✔ selector stays V2 → "QA5-ver-pub-12102326-v2"

![UJ-AGENT-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-4.png)
![UJ-AGENT-009-4-reply2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-4-reply2.png)

## Step 5 ✔ Owner unpublishes V1; reopening the chat tells the user and V1 is not offered

- ✔ the user is told that the version is unpublished → "notice elements: 1"

![UJ-AGENT-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-5.png)
![UJ-AGENT-009-5-notice.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-5-notice.png)

## Step 6 ✔ Unpublish V2 and V3; the agent can no longer be picked; history stays visible

- ℹ owner picker still lists the agent (own agents) → 1
- ✔ the step-4 chat still shows its history (both V2 replies) → "Ref: VPUB-2 occurrences: 2"

![UJ-AGENT-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-6.png)
![UJ-AGENT-009-6-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-6-history.png)
![UJ-AGENT-009-6-pick.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-6-pick.png)

