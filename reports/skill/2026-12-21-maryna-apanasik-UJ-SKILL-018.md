> Published 2026-12-21 by maryna-apanasik. `old/…` frames are in the Release `evidence-skill`; the latest run is in [`evidence/skill/`](../../evidence/skill/).

# skills — UJ-SKILL-018 "Publish a skill safely" on demo.elitea.ai (2026-12-21)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver the business value of the old
ELITEA skill publishing (dev.elitea.ai): *a skill reaches the shared Catalog only after a check that stops unfinished or
unsafe content and says what to fix, a stale check cannot be published, and a skill can be unpublished and published again.*
Journey: [UJ-SKILL-018](../../journeys/skill/UJ-SKILL-018-publish-safely.md) (5 TMS cases). The dev walk
(`old/j18-*.png`) came first. The NG verdict comes from the recorded run of `specs/skill/journeys/UJ-SKILL-018-publish-safely.js`.

QA: maryna-apanasik · 2026-12-21 · Build: demo.elitea.ai (skill publishing allowed again for the round)
Filed: D1 [#4240](https://github.com/elitea-ng/elitea-platform/issues/4240) (P2).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J18 | Publish a skill safely | **PARTIAL** (spec result `KNOWN`) | **Mostly.** NG blocks short instructions, a placeholder and a short description with the reason named, passes a valid skill with warnings, refuses a stale validation (nothing published), removes the listing on Unpublish (the agent keeps the skill) and lists the skill again after republishing. But an API key in the instructions is only a warning and Publish stays enabled (U3, draft D1), and a missing icon does not block as on dev (U4, NG decision). Publishing was switched off on demo at first (platform policy) and was allowed again for this run | `12211519` |

Cases: 5 in plan · 5 run · 3 DIFFERS · 2 PARTLY RUN (table in the journey page). Dev: 3 WORKS, 1 TMS OUTDATED (2598), 2 PARTLY RUN.

## Evidence per journey

**J18. Publish a skill safely**: spec `specs/skill/journeys/UJ-SKILL-018-publish-safely.js`, run `12211519` → `KNOWN` (U1, U3, U4 reproduce), video the video. Publishing was switched off on demo for the first run of the day (platform policy); this is the run after it was allowed again.
- Step 0 → fixtures made, publishing allowed. Step 1 → one dialog, no terms/checkbox (U1). Step 2 → warning only, Publish on. Step 3 → "too short (currently 4)". Step 4 → "placeholder text" (U2 rejected: same as dev). Step 5 → warning, Publish on (U3). Step 6 → warning, Publish on (U4). Step 7 → description too short. Step 8 → refused, nothing published. Steps 9–11 → listed, gone, agent keeps the skill, listed again.
- Control: step 2 passes beside every blocker, so the blocks come from the content.

## TMS cases checked

See the journey page (5 rows: 2595, 2596, 2597, 2598, 2599). TMS outdated: 2598 says a missing icon is only a warning; dev blocks ([j18-3-noicon.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-3-noicon.png)).

## Defects / quality findings

| # | Severity | Finding | Status |
|---|---|---|---|
| D1 | Medium | An API key in a skill's instructions is only a warning; Publish stays enabled (the old app blocks it). Step 5 | filed [#4240](https://github.com/elitea-ng/elitea-platform/issues/4240) (P2), open |

Also noted: U1 no Publishing Terms / checkbox / 3-step bar (design), U4 a missing icon warns (NG decision, #3359), U5 the stale-token message shows an API path (cosmetic); U2 (placeholder) is the same as the old app.

## Extra features in NG and notes

- Optional **Release notes** field (shown on the listing page); "Deterministic checks only" note instead of an AI review.
- On dev the check's AI half needs a user token or a browser login: a PAT-only session gets `400 ai_validation_failed: User token not found`.
- Dev's stale-token message says "Agent was modified since validation" for a skill.
- Not run: generic-name warning, 5-minute TTL, three published versions at once, admin one-step flow.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate / plan precondition (cost: the first run stopped, the user had to unblock) | A platform switch (`is_skill_publish_blocked`) can turn a whole feature off on demo; found only at the first run, after the old walk and the spec | ~25 calls | rule | plan precondition check: read `GET /elitea_core/platform_settings/prompt_lib` for the feature's switches (publishing, MCP, …) before any spec | open |
| F2 | journeys §3 (old walk) | A PAT-only dev session cannot run features that need a user token (AI validation: `User token not found`); the log-in through "Sign in with EPAM" worked headless from a copied browser profile | 6 calls | doc | `old-app-exploration.md`: for AI-backed features open a logged-in session, not the PAT config | open |
| F3 | `init.sh` / harness | New demo browser session needs a copied profile (`ud-<session>-chrome`) and one EPAM click; login of a new session is not described | 8 calls | tool | `./pw open --persistent` hint: copy a logged-in profile, click "Sign in with EPAM" | open (recurring) |
| F4 | plan `journey_table.py` | 2596 and 2598 show NO CASE FILE: both live in one `ELITEA-2596-merged_` file (known); NG cell has no value for "not run because of an env switch" without an issue number | 2 calls | tool | allow `NOT RUN: <why>` (used) and read `-merged_` files | open (recurring) |
