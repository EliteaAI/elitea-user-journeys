---
id: "UJ-SKILL-017"
title: "A skill picks itself up from intent"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J17"
spec: "specs/skill/journeys/UJ-SKILL-017-skill-from-intent.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2607, 1735, 5309, 4407, 4630, 2608, 4157, 2610; `test_chat_skill_auto_invocation_by_intent`"
written: "2026-12-16 maryna-apanasik"
report: "reports/skill/2026-12-16-maryna-apanasik-UJ-SKILL-017.md"
---

# UJ-SKILL-017 — A skill picks itself up from intent

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | A skill picks itself up from intent: an agent loads its attached skill (at the attached version) from a plain request with no `~`, loads none for an unrelated question, finds a project skill that is attached nowhere, a sub-agent loads only its own skill, and a chat with no agent finds a project skill by itself without adding it to the chat |
| Old app path | Chat `#agent` → plain message; step row **Skill: <name>**; sub-agent row opens a dialog with its input/output; New chat (no agent) → plain message |
| Old TMS / auto cases | ELITEA-2607, 1735, 5309, 4407, 4630, 2608, 4157, 2610; `test_chat_skill_auto_invocation_by_intent` |
| NG app equivalent | agent → **Chat with agent**; reply → **Worked for …** → **Loaded skill: <name>** (View details); sub-agent row **Called saved <agent>**; Chats → New chat; side panel **Let the model use project skills** (on) |
| Spec | [`UJ-SKILL-017-skill-from-intent.js`](../../specs/skill/journeys/UJ-SKILL-017-skill-from-intent.js) · `./run.sh UJ-SKILL-017` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-017 evidence](../../evidence/skill/UJ-SKILL-017.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

(TMS 2607 part C says never) ([j17-3-unattached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j17-3-unattached.png)).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): skills `-ledger-close` (base + v2), `-haiku-poet` (attached nowhere), `-pallet-count`; agent `-warehouse` (pallet-count), agent `-parent` (ledger-close **v2**, `-warehouse` as sub-agent) | created over the old API (`notes/seed-old.sh`) | fixtures exist | [j17-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-0.png) |
| 1 | Chat with `-parent`: `Please reconcile our accounts and close the books for March.` | step row **Skill: qa5-j17-…-ledger-close** · 5ms ([j17-1-intent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j17-1-intent.png)) | a step row names `-ledger-close`; no other J17 skill | [j17-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-1.png) |
| 2 | Read the same reply | starts with `MARK-J17-LEDGER-V2`, steps in lowercase: the attached v2, not base | `MARK-J17-LEDGER-V2`, no `MARK-J17-LEDGER-BASE` | [j17-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-2.png) |
| 3 | `What is the capital of France?` | "Paris.", no step row, no marker ([j17-2-nomatch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j17-2-nomatch.png)) | Paris, no skill row, no marker | [j17-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-3.png) |
| 4 | `Write me a short poem about the sea.` | **Skill: …-haiku-poet** (attached to nothing) + `MARK-J17-HAIKU` + a haiku ([j17-3-unattached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j17-3-unattached.png)) ⚠ TMS 2607 C says an unattached skill is never used | a step row names `-haiku-poet`; `MARK-J17-HAIKU` | [j17-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-4.png) |
| 5 | `Ask the warehouse sub-agent how to count pallets in a warehouse, and show me its exact answer.` | rows **Skill: …-pallet-count** and **…-warehouse**; the sub-agent's dialog: input `How do I count pallets…`, output `MARK-J17-PALLET` + 3 steps; inside it **Skill: …-pallet-count** ([j17-5-sub-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j17-5-sub-dialog.png) shows the dialog of the other sub-agent call, step 6) | the sub-agent row; inside it **Loaded skill: -pallet-count**; `MARK-J17-PALLET` | [j17-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-5.png) |
| 6 | `Ask the warehouse sub-agent to reconcile our accounts and close the books for March, …` | the parent loads **-ledger-close** itself and answers `MARK-J17-LEDGER-V2`; the sub-agent's output has no marker and no skill ([j17-5-sub-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j17-5-sub-dialog.png)) | the sub-agent call loads no `-ledger-close` | [j17-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-6.png) |
| 7 | New chat, no agent: `Write me a short poem about the sea.` | **Skill: …-haiku-poet** · 51ms + `MARK-J17-HAIKU` ([j17-6-chat-intent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j17-6-chat-intent.png)) | a step row names `-haiku-poet`; `MARK-J17-HAIKU` | [j17-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-7.png) |
| 8 | Same chat: `What's the weather today?`; open the side panel | **Search capabilities** row, no skill, no marker; Participants panel empty | no skill row, no marker; side panel Skills (0), no agent | [j17-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-8.png), [j17-8-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-8-panel.png) |

#### J17 — TMS cases checked (dev = source of truth)
8 cases run in this round: 0 same, 3 differs, 5 partly run, 0 blocked. Final run `12162013` on demo bundle `index-c-7UEJYb.js` (2026-12-16). Cases in plan: 8. PARTLY RUN rows ran only the autonomous half of the case; the explicit `~` half belongs to UJ-SKILL-002 and UJ-SKILL-012, the version switch to UJ-SKILL-003.

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2607 | Autonomous invocation: attached skill used, visible, unrelated message clean, unattached never used (steps 1–4) | attached skill invoked + shown; no skill for France; unattached never invoked | TMS OUTDATED: A and B work; part C: the agent loads the unattached project skill `-haiku-poet` and applies it | DIFFERS | row "Loaded skill: -ledger-close" shown, but its text is not applied (no marker, D1); the unattached project skill is not found (D2); France: same | [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (open); [#3967](https://github.com/elitea-ng/elitea-platform/issues/3967) (open) |
| ELITEA-1735 | Explicit and autonomous coexistence (no case file; merged) — autonomous half (steps 1–3) | autonomous context-based use, shown once | PARTLY RUN: autonomous half works (steps 1–3); explicit `~` half not run (UJ-SKILL-002) | PARTLY RUN: steps 1–3; skill loaded once, text not applied (D1) | no marker with autonomous load | [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (open) |
| ELITEA-5309 | Skill without invocation keys is used by the agent on its own (step 1) | reply carries the skill's token | PARTLY RUN: the "used on its own" part works (step 1); the `~` menu part not run (UJ-SKILL-012) | PARTLY RUN: step 1; loaded, token missing (D1) | no marker | [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (open) |
| ELITEA-4407 | Chat with no agent: project skill auto-invoked by intent, badge, participants unchanged, second intent (steps 7–8) | badge "Skill: …", relevant reply, participants unchanged | WORKS | DIFFERS | the project skill is never found (no load step; asked by exact name, the answer is "not available"); participants unchanged: same | [#3967](https://github.com/elitea-ng/elitea-platform/issues/3967) (open) |
| ELITEA-4630 | Skill auto-invocation from chat by intent (regression of 4407; step 7) | skill auto-selected and executed | WORKS | DIFFERS | as 4407 (D2) | [#3967](https://github.com/elitea-ng/elitea-platform/issues/3967) (open) |
| ELITEA-2608 | Sub-agent uses only its own skills (part A, steps 5–6) | sub-agent: own skill only, no master bleed | PARTLY RUN: part A works (sub-agent loads only `-pallet-count`; master's `-ledger-close` never inside the sub-agent); part B (skill-free sub-agent) not run | PARTLY RUN: part A; isolation same; the sub-agent's skill text not applied (D1) | no MARK-J17-PALLET | [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (open) |
| ELITEA-4157 | Sub-agents use only their own skills (steps 4–5, 9 in the UI) | own skills only, parent's not reachable | PARTLY RUN: UI steps work; registry/log steps 6–7 not observable | PARTLY RUN: UI steps; isolation same as dev | none for isolation (D1 applies to the text) | none |
| ELITEA-2610 | The attached version's behaviour is used (part A, steps 1–2) | attached v2 behaviour, not base | PARTLY RUN: part A works (`MARK-J17-LEDGER-V2`, lowercase); parts B–C (switch version) not run (UJ-SKILL-003) | PARTLY RUN: part A; v2 is the version loaded (`skill:<id>:version:<v2>` in View details), its text not applied (D1) | no marker | [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (open) |

#### J17 — Extra features in NG and notes (not defects)
- The side panel of a chat has **Let the model use project skills** (on by default) and **Skills (n)** pins for the conversation (#3642). Dev has no such panel.
- Each reply in NG carries a **Goal / Done when** line and a check line ("Done · 2 of 2 checks · model-reviewed").
- A step row of NG opens inline with **View details** (the raw `load_skill` answer). Dev opens a dialog with the input and output of a sub-agent call.
- NG labels the reply of an agent "Elitea"; dev shows the agent name (user call 1).
- TMS 2607 part C says an unattached skill is never invoked. Dev invokes it (step 4). The expectation stays as dev showed it (user call 3).
- D1 [#3966](https://github.com/elitea-ng/elitea-platform/issues/3966) (open): the loaded skill text is wrapped as untrusted and not applied. D2 [#3967](https://github.com/elitea-ng/elitea-platform/issues/3967) (open): a project skill attached to nothing is not found by intent; related, not the same: [#3656](https://github.com/elitea-ng/elitea-platform/issues/3656) (open).

Docs vs observed: TMS 2607 part C (unattached skills are never invoked) ≠ dev: dev's agent searches the project skills
too (`elitea-sdk` `capability_tools.py`: registry = attached + project skills). TMS 2608 expects the master's skill not
to reach the sub-agent: on dev it doesn't, but the master applies it to its own reply (step 6).

Control: step 3 and step 8 (a request that matches no skill) are the negative controls in each chat. D1 control (rule 5):
the same request to an agent whose skill was created and attached **in the UI** (chat 83, `qa5-j17-ui1820`): D1 reproduces.
D2 controls: an older project skill, a request by the skill's exact name, and the same journey in a project with 52 skills (run `12162013`: D2 stays).

Rules: dev first per step; markers are written only in the skill text. The demo project had 508 skills in runs 1–2 and 52 in run 3 (after 485 J16 fixtures were deleted); dev has 128.

New-app fixtures: run `12162013` (final) — skills `qa5-j17-12162013-{ledger-close,haiku-poet,pallet-count}`, agents
`-warehouse`, `-parent`. Old-app fixtures: run `161737` in `<OLD_PID>` — skills 128–130 (v2 = 135), agents 11
`-warehouse`, 12 `-parent`, chats 20 and the new chat of step 7.
