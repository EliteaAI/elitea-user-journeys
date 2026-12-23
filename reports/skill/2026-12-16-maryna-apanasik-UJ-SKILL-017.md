> Published 2026-12-16 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-017 "A skill picks itself up from intent" on demo.elitea.ai (2026-12-16)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver the business value of the old
ELITEA skill auto-invocation (dev.elitea.ai 2.0.8): *the agent, or a plain chat, picks the skill that fits a request on
its own, applies the attached version, uses none when nothing fits, and a sub-agent works only with its own skills.*
Journey and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`, `work/J17/plan.md` (8 TMS cases). The dev walk
(`old/j17-*.png`) came first; the verdict comes from the recorded run of `specs/j17-skill-from-intent.js`.
Code read at elitea-platform origin/main `094b9fb6`.

QA: maryna-apanasik · 2026-12-16 · Build: demo.elitea.ai, web bundle `index-c-7UEJYb.js` (redeployed on 2026-12-16)
Filed: D1 [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (P1), D2 [#3967](https://github.com/elitea-ng/elitea-platform/issues/3967) (P2).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J17 | A skill picks itself up from intent | **FAIL** | **Partly.** The spec tags D1 and D2 as known, so its own run result reads KNOWN. NG picks the right attached skill by intent, at the attached version, shows it as a step row, loads nothing for an unrelated question, and keeps sub-agents to their own skills. But the loaded skill's text reaches the model as untrusted data and is not applied (D1), and a project skill attached to nothing is never found, in an agent chat and in a chat with no agent (D2) | `12162013` |

Cases: 8 in plan · 8 run · 3 DIFFERS · 5 PARTLY RUN (`work/J17/table.md`).

## Evidence per journey

**J17. A skill picks itself up from intent**: spec `specs/j17-skill-from-intent.js`, run `12162013` → `KNOWN` by the spec,
`FAIL` here; video `evidence/j17-KNOWN.webm`, result `evidence/j17.json`. The three runs (the cap) all show the same product
results: `12161804` (2 spec faults: sub-agent row not opened, side-panel check read the chat list; project with 508 skills),
`12161812` (508 skills), `12162013` (after the delete of 485 old fixtures: 52 skills).
- Step 1 → "Loaded skill: qa5-j17-…-ledger-close", no other skill, as on dev (`evidence/j17-1.png`).
- Step 2 → no `MARK-J17-LEDGER-V2` (D1). View details shows `skill:<id>:version:<v2>`: the attached v2 is loaded, inside `<untrusted …>` (`evidence/j17-d1-details.png`).
- Step 3 → "Paris", no skill row, as on dev.
- Step 4 → no load step at all; dev loads `-haiku-poet` (D2, user call 3).
- Step 5 → "Called saved -warehouse" → inside it "Loaded skill: -pallet-count", as on dev; no `MARK-J17-PALLET` (D1).
- Step 6 → the sub-agent loads no `-ledger-close`, as on dev.
- Step 7 → chat with no agent: no skill found (D2). Step 8 → no skill for the weather; side panel Skills (0), no agent, as on dev.

## TMS cases checked

See `work/J17/table.md` (8 rows: 2607, 1735, 5309, 4407, 4630, 2608, 4157, 2610).

## Defects / quality findings

| # | Severity | Finding | Status |
|---|---|---|---|
| D1 | High | A skill loaded by the agent itself (attached, own project, made in the UI or over the API) reaches the model inside the untrusted envelope (`"trust":"untrusted"`), and its instructions are not followed. Steps 2, 5. Rule 5 control with a UI-made skill: reproduced (chat 83) | filed [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (P1), open |
| D2 | Medium | A project skill attached to nothing is never found by intent (agent chat and chat with no agent), with "Let the model use project skills" on. Reproduced in a project with 508 skills and again with 52, so the 64-skill window of #3656 does not explain it. Probable cause (a guess): the skill is missing from the `list_skills` answer, or the catalogue is not offered on these turns | filed [#3967](https://github.com/elitea-ng/elitea-platform/issues/3967) (P2), open; related, not the same: [#3656](https://github.com/elitea-ng/elitea-platform/issues/3656) |

## Extra features in NG and notes

- Chats side panel: **Let the model use project skills** (on by default) and **Skills (n)** pins for the conversation (#3642).
- Each reply carries a **Goal / Done when** line and a model-reviewed check ("Done · 2 of 2 checks").
- Step rows open inline with **View details** (the raw `load_skill` answer); sub-agent calls show **Open full transcript →**.
- The agent's reply is labelled "Elitea", not the agent's name (user call 1).

## Repro

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 17 | `specs/j17-skill-from-intent.js` | 0–8 | a default chat model; budget for 7 short replies | D1 (2, 4, 5, 7), D2 (4, 7) | `12162013` `KNOWN` (FAIL in this report) |

## Test data left on https://demo.elitea.ai

- project `<RUN_PID>`: runs `12161804`, `12161812`, `12162013` and probe `161900` (3 skills + agents `-warehouse`, `-parent` each);
  UI control `qa5-j17-ui1820` (skill 603, agent 48); chats 75, 79, 80, 83 and the runs' chats.
- dev.elitea.ai project `<OLD_PID>`: run `161737` (skills 128–130, agents 11, 12, chat 20 + one new chat).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §0 `init.sh` | A new journey of an already-run feature can't be scaffolded under its own name (F1 of J16 again): copied the J16 helpers by hand into `skills-j17/` | 1 call | tool | `init.sh --round <dir>` | open (recurring) |
| F2 | journeys §3 (old walk) | Old chat `#agent` results open only on typed keys (F6 of J16 again); the first-run "What's New" dialog blocks the composer | 4 calls | doc | `old-app-exploration.md`: click "Got it", type `#name` with key presses | open (recurring) |
| F3 | verify §2 | demo after the redeploy hangs on "Loading…" after a direct `goto` (2–3 reloads needed); the first message of the probe was lost | 6 calls | env | `openApp`: reload when the body stays "Loading…" > 15 s | open |
| F4 | verify §2 / plan | 504 skills in the project (almost all J16 fixtures) were first suspected as the cause of D2. Deleting 485 of them did not change D2, but cost 4 calls and a user confirmation | 4 calls | rule | delete a round's fixtures at its close (list of ids in a file) | open |
| F5 | plan `journey_table.py` | 1735 (`-merged_` file) shows NO CASE FILE and 4157 (`## Test Steps` list) gets no steps (known) | 0 | tool | as noted in the round process | open (recurring) |
