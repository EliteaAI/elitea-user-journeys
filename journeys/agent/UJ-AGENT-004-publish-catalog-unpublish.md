---
id: "UJ-AGENT-004"
title: "Release: publish an agent through validation, find it in the catalog, take it back"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J4"
spec: "specs/agent/journeys/UJ-AGENT-004-publish-catalog-unpublish.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0205, 0204, 0203, 0198, 0197, 0196, 0201, 0202, 0200, 0199"
written: "2026-12-10 AksanaBakovets"
report: "reports/agent/2026-12-10-AksanaBakovets-j4.md"
---

# UJ-AGENT-004 — Release: publish an agent through validation, find it in the catalog, take it back

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | Release: publish through validation, find it in the catalog, take it back |
| Old app path | agent ⋮ → VERSION → **Publish** → Preparation (name, category, terms) → Validation → Publishing → Discover → chat → Unpublish |
| Old TMS / auto cases | ELITEA-0205, 0204, 0203, 0198, 0197, 0196, 0201, 0202, 0200, 0199 |
| NG app equivalent | `publish-version-dialog` → `/marketplace` → menu **Unpublish** |
| Spec | [`UJ-AGENT-004-publish-catalog-unpublish.js`](../../specs/agent/journeys/UJ-AGENT-004-publish-catalog-unpublish.js) · `./run.sh UJ-AGENT-004` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-004 evidence](../../evidence/agent/UJ-AGENT-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

the walk's PAT-header session has no user token for the AI validator: `publish_validate` → 400 `ai_validation_failed:
User token not found. Please create user_token` (3/3 tries, on `QA5-pubbot` and on the control `QA5-pubok`). Steps 3–9
come from TMS 0196–0201. ⚠ A logged-in browser session is needed for this walk (question 1 below).
Goal (user words): *"I publish my agent. The platform stops me while something critical is missing, lets me publish
once I fix it, colleagues find it in the catalog and chat with it, and when I unpublish it disappears but their old
chats stay readable."*

| Step | Action (UI) | Old app — observed (dev.elitea.ai 761) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): `QA5-pubbot-<run>` (no description, `Ref: PUB-OK-1`, + artifact toolkit), control `QA5-pubok-<run>` (with description) | `QA5-pubbot` 33, `QA5-pubok` 34 created | both agents in the Agents list | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-0.png) |
| 1 | Open the agent → **Publish** | no Publish button in the action bar: ⋮ → VERSION group → **Publish** opens "Publish version" with steps Preparation / Validation / Publishing ([j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j4-1.png)). ⚠ TMS 0205 says "Publish button in the action bar" | `publish-version-dialog` opens on **Preparation**; nothing published yet | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-1.png) |
| 2 | Leave the name empty → then fill name, pick a category, tick the terms | **Continue** disabled until all three: version name (hint "Only letters, numbers, dots, hyphens and underscores allowed."), **Category** (Business Analyst … Other, 9 values), "I agree with the Publishing Terms." ([j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j4-2.png)). TMS 0203 names only 2 conditions | **Continue** disabled, then enabled once name + category + terms are set | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-2.png) |
| 3 | Continue → wait for Validation | not observed (validator 400, see Old status) — TMS 0197: red banner, Critical > 0, "Description is missing", Publish disabled | Validation shows a critical finding about the description; **Publish** disabled | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-3.png) |
| 4 | Close, add a description, reopen, new version name, Continue | not observed — TMS 0196: green banner, Publish enabled | validation passes; **Publish** enabled | [j4-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-4.png) |
| 5 | Publish | not observed — terms text (observed): "Credentials and API keys … are stripped"; "attached Skills and sub-agents are not stripped" | success; the published version doesn't carry the artifact toolkit | [j4-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-5.png) |
| 6 | Agents → **Discover** (old) / `/marketplace` (new) → search `QA5-pubbot-<run>` | Discover lists published agents as cards (name, author, Like) (`old/j6-5a.png`) | the listing card is shown | [j4-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-6.png) |
| 7 | In Viewer project 21 (old 282): open the card → chat "Who are you?" | not observed (nothing published) — Discover card → **Start Chat** exists (`old/j6-5b.png`) | reply contains `Ref: PUB-OK-1` | [j4-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-7.png) |
| 8 | Back on the agent → **Unpublish** | not observed — TMS 0200: removed from the catalog at once | search finds no `QA5-pubbot-<run>` | [j4-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-8.png) |
| 9 | Reopen the chat from step 7 | not observed — TMS 0199: history intact, unpublished notice, input disabled | earlier messages visible; a notice (new code: "This version is no longer published."); composer disabled | [j4-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-004-9.png) |

Docs vs observed: TMS 0205 says Publish is an action-bar button; the old app has it under ⋮ → VERSION. TMS 0203 says
"version name + I agree"; the old app also requires a **Category**.
Control run: publish `QA5-pubok-<run>` (has a description). It must pass validation on the first try, which shows that
step 3's block comes from the missing description.
Fixtures (run 12091934, demo 18): agent `QA5-pubbot-12091934` 174 (versions base 185, published `qa5-v2-12091934` 187, now unpublished), control `QA5-pubok-12091934` 175 (base 186); consumer chat 220 in Viewer project 21. Retest run 12092322: `QA5-pubbot-12092322` 197 (base 209, published `qa5-v2-12092322` 215), `QA5-pubok-12092322` 198 (base 210); chat 221.
NG verdict: KNOWN (D8 step 8 → elitea-ng/elitea-platform#3439, D9 step 9 → #3438); retest run 12092322 KNOWN — `REPORT.md`.
