# skills — top 5 user journeys (old ELITEA → new elitea-platform)

Written by `document-user-journeys` from `FEATURE.md`. Env: https://demo.elitea.ai, project 15, 2026-12-01.
Old app walked on dev.elitea.ai project 564 (build 2.0.8, headless PAT session), same markers as the new app.

Business value of skills: *write a focused instruction set once, version it, and reuse it across many agents and chats,
so one edit improves every consumer.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Author & prove a skill**: write it with valid name rules and prove it works before giving it to anyone | Skills → Add → New Skill; Test skill panel | ELITEA-2430, 4275, 4635; `test_skill_editor_test_button_execution.py` | `/skills/create`; **Test skill** → `Try:` chat |
| J2 | **Reuse across agents, single source of truth**: attach one skill to two agents, use it, edit once → both change | Agent → Skills `+ Skill`; Test Agent; `~` mention; skill editor Save | ELITEA-1735, 1736, 1791, 4155; `test_agent_instructions_tilde_mention.py` | Agent → Skills `+ Skill`; agent chat; `~` picker |
| J3 | **Evolve safely with versions**: make v2, compare, keep agent A on v2 while agent B stays on base | Save As Version; card `base ⌄` → Versions → v2 | ELITEA-3289–3352, 2437, 1789; `test_skill_agent_version_selector.py`, `test_skill_version_set_default.py` | version dropdown, New version, Compare, Set default; card version switch (promised by ng docs) |
| J4 | **Use a skill in chat without an agent** | Chat → `+` → Skills → participant chip (Switch Skill, version selector) | ELITEA-4263–4273; `test_chat_add_skill_participant_plus_menu.py`, `test_chat_tilde_mention_skill_without_agent.py` | model chat → pin skill / `~` picker |
| J5 | **Share & distribute**: export → import elsewhere; publish → Marketplace → attach in another agent → unpublish | ⋮ Export; Add → Import from file; ⋮ Publish | ELITEA-2438, 3749, 2602, 4194; `test_skill_export_import.py` | ⋮ Export; List tab Import; Publish → `/marketplace`; Fork |

Selection rationale: J1–J5 cover the value sentence (write → prove → reuse → version → distribute) and the heaviest
critical/high TMS areas (versions 17+, attach/limits 15, chat participant 6, run/test). Left out: Run History and per-run
analytics (no equivalent by design — new "Try" chat, FEATURE §6), Generate/Edit with AI (LLM-draft quality is hard to
assert; touched only as a control presence), folders + folder permissions and the Trusted Publishers admin setting
(need a second user / admin, shared settings), icons, chat templates.

## Steps and expected results

### J1 — Author & prove a skill
Spec: `specs/j1-author-prove.js` · repro `./run.sh 1` · video `evidence/j1-<VERDICT>.webm` · result `evidence/j1.json`
Old status: WORKS — name rules enforced, Test panel answered with the skill's marker (old/j1-2-name-invalid.png, old/j1-5-test-reply.png)

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence |
|---|---|---|---|---|
| 0 | Seed: nothing (J1 creates in the UI) | — | — | `evidence/j1-0.png` |
| 1 | `/skills/create`: Name `QA5 Bad_Name!`, Description | inline error *"Name must be lowercase letters, digits and hyphens only (no spaces), and cannot start or end with a hyphen or contain consecutive hyphens"*, **Save disabled** (`old/j1-2-name-invalid.png`) | a name error is shown and Save stays disabled (ng docs promise the same rule) | `evidence/j1-1.png` |
| 2 | Fix Name `qa5-release-notes-<run>`, Description, tag `qa5`, Instructions with `Ref: REL-<run>`; Save | (form: General/Instructions/Run settings, 50000 characters left) (`old/j1-1.yml`) | skill page opens with the name in the header | `evidence/j1-2.png` |
| 3 | Instructions → Preview | Preview default, Markdown rendered | Markdown rendered (heading text visible) | `evidence/j1-3.png` |
| 4 | **Test skill** → send "We fixed login timeouts and added dark mode." | Test panel on the right, model chip *Bedrock-GPT-6-Luna*; reply has heading **What changed** + `Ref: REL-4101` (`old/j1-5-test-reply.png`) | `Try: <name>` chat opens with the skill pinned; reply contains `Ref: REL-<run>` | `evidence/j1-4.png` |
| 5 | Skills list: search `qa5-release-notes-<run>` | (search by name: `test_skill_search.py`) | the skill is the row found | `evidence/j1-5.png` |

Docs vs observed: none. ⚠ new docs: Test/Try is a separate chat, not a side panel (redesign; result counts, not layout).
Control: if Try fails, pin the same skill in a plain model chat (J4 path). Reply OK there → Try path defect.

### J2 — Reuse across agents, single source of truth
Spec: `specs/j2-reuse-agents.js`
Old status: WORKS — attach to 2 agents, `~` mention, one edit reaches both agents (old/j2-8-agentB-after-edit.png)

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): skills `qa5-release-notes-<run>` (`Ref: REL-<run>1`), `qa5-haiku-reply-<run>` (`Seal: HK-BASE-1`); agents `QA5-Skills-A-<run>`, `QA5-Skills-B-<run>` | — | fixtures exist | `evidence/j2-0.png` |
| 1 | Agent A → Skills → `+ Skill` → pick haiku, then release-notes | picker: Search skills…, *Create new*, project skills; card shows name + `base`; counter `1/50 skills added.` (`old/j2-3-attached.png`) | both cards show; counter `2/50 skills added.` | `evidence/j2-1.png` |
| 2 | Agent B → attach both | same | counter `2/50` | `evidence/j2-2.png` |
| 3 | Agent B chat: "Write a short haiku about autumn." | reply ends `Seal: HK-…`; step row **"Skill: qa5-haiku-reply"** visible (`old/j3-5-agentA-v2-reply.png`) | reply contains `Seal: HK-BASE-1` | `evidence/j2-3.png` |
| 4 | Agent A chat: `~` → pick release-notes → "Changes: fixed login timeout; added dark mode." | **Mention skill** list with name + description of both attached skills; reply **What changed** + `Ref: REL-4101`; step row "Skill: qa5-release-notes" (`old/j2-5-tilde-reply.png`) | picker lists both; reply contains `Ref: REL-<run>1` | `evidence/j2-4.png` |
| 5 | Skill editor: change marker to `REL-<run>2`, Save | saved (`old/j2-6-edit-saved.png`) | saved (no error toast) | `evidence/j2-5.png` |
| 6 | Agent B new chat: "Write release notes: fixed login timeout; added dark mode." | reply `Ref: REL-4102` (`old/j2-8-agentB-after-edit.png`) | reply contains `Ref: REL-<run>2` | `evidence/j2-6.png` |

Docs vs observed: none. Old app shows the skill load as a step row; new app may not (not a verdict item).
Control: if an agent ignores the skill, use `~` explicitly (step 4 path); if `~` works, autonomous loading is the issue.

### J3 — Evolve safely with versions
Spec: `specs/j3-versions.js`
Old status: WORKS — card version switch keeps agent A on v2, agent B on base (old/j3-3-v2-pinned.png, old/j3-5-agentA-v2-reply.png)

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-haiku-reply-<run>` base (`Seal: HK-BASE-1`, Title Case); agents A, B each with the skill at base | — | — | `evidence/j3-0.png` |
| 1 | Skill editor → New version `v2`, instructions all-lowercase + `Seal: HK-V2-2`, save | Save As Version (`old/j5-2-menu.png` menu shows VERSION section) | version dropdown lists `base` and `v2` | `evidence/j3-1.png` |
| 2 | Compare versions | (old: editable side-by-side) | read-only diff shows both `HK-BASE-1` and `HK-V2-2` | `evidence/j3-2.png` |
| 3 | Agent A → skill card → version name → **v2** | card `base ⌄` → *Versions*: base / v2 → card shows **v2** (`old/j3-2-versions.png`, `old/j3-3-v2-pinned.png`) | card shows `v2` (ng docs: "select the version name on the card to switch") | `evidence/j3-3.png` |
| 4 | Agent A chat: "Write a short haiku about autumn." | reply lowercase, `Seal: HK-V2-2` (`old/j3-5-agentA-v2-reply.png`) | reply contains `Seal: HK-V2-2` | `evidence/j3-4.png` |
| 5 | Agent B chat: same message | (B stays on base) | reply contains `Seal: HK-BASE-1` | `evidence/j3-5.png` |
| 6 | Set `v2` as default; reopen agent B card | old menu "Set as a default" | agent B card still `base` (ng docs: default affects new attachments only) | `evidence/j3-6.png` |

Docs vs observed: none (old docs and old app agree: per-agent version pin on the card).
Control: if step 3 has no control, run step 4 anyway to show which text agent A uses; then Restore v2 onto base as the
only new-app way to propagate (affects every agent; recorded, not a pass).

### J4 — Use a skill in chat without an agent
Spec: `specs/j4-model-chat-skill.js`
Old status: WORKS — `+` → Skills participant answers with the marker (old/j4-5-reply.png)

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-release-notes-<run>` (`Ref: REL-<run>`) | — | — | `evidence/j4-0.png` |
| 1 | New chat (no agent) | composer *Type your message… # for assistants*, `plus menu` (`old/j4-1.yml`) | composer, no agent | `evidence/j4-1.png` |
| 2 | Add the skill: old `+` → Skills → pick; new: `~` picker (or pin) | `+` → Modules/Agents/Pipelines/**Skills**/Toolkits/MCPs; Skills list has project skills + **Catalog** badges; chip **Switch Skill** + `version selector menu: base` + Switch to model; composer *Reply to qa5-release-notes…* (`old/j4-4-participant.png`) | the picked skill shows in the composer | `evidence/j4-2.png` |
| 3 | Send "We fixed login timeouts and added dark mode." | reply **What changed** + `Ref: REL-4102` (`old/j4-5-reply.png`) | reply contains `Ref: REL-<run>` | `evidence/j4-3.png` |

Docs vs observed: none. ⚠ new docs: skill is *pinned to the conversation* rather than a participant that answers itself.
Control: same skill attached to an agent (J2) answering → model-chat path defect.

### J5 — Share & distribute
Spec: `specs/j5-share.js`
Old status: WORKS — export/import round trip observed; publish walked only to the dialog, Marketplace steps not observed (shared catalog)

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-release-notes-<run>` (`Ref: REL-<run>`, tag qa5); agent `QA5-Skills-C-<run>` | — | — | `evidence/j5-0.png` |
| 1 | ⋮ → Export | menu VERSION: Set as a default / Export / Share / Fork / Publish / Delete; SKILL: Share / Pin / Run History / Delete skill; downloads `qa5-release-notes.md` with frontmatter name/description/metadata (elitea-tags, model) (`old/j5-2-menu.png`, `old/files/`) | a `.md` downloads with the name in frontmatter and the marker in the body | `evidence/j5-1.png` |
| 2 | Import the file (renamed `…-imported`) — new app stays on the list; check the card, then reopen | Add → **Import from file** → dialog PROJECT + MAIN ENTITY preview → Import → opens skill on **base**, tag qa5, marker kept (`old/j5-7-import-dialog.png`, `old/j5-8-imported.png`) | import dialog → imported skill opens with marker and tag | `evidence/j5-2.png` |
| 3 | ⋮ → Publish | dialog Preparation/Validation/Publishing, Version name (*letters, numbers, dots, hyphens and underscores*), Category, Publishing Terms, Continue disabled until filled (`old/j5-3-publish.png`; **not submitted** on dev — shared Catalog) | publish wizard completes; version shows as published | `evidence/j5-3.png` |
| 4 | Marketplace → Kind Skills → search name | (not observed) | listing found | `evidence/j5-4.png` |
| 5 | From the listing: add to agent C | (not observed) | agent C card shows the skill | `evidence/j5-5.png` |
| 6 | Unpublish (on the published version `qa5-pub-<run>`) | (not observed) | listing gone from Marketplace search | `evidence/j5-6.png` |

Docs vs observed: none. Old app: publish not walked past the dialog (shared catalog hygiene, rule 8).
Control: if import fails, re-import the untouched export; if Marketplace search misses, browse with Kind=Skills.

## Rules for this round

- Fixtures may be created over the API (`api.sh`); **every verification is done in the UI** with a screenshot.
- Every fixture name starts with `qa5-` (skills/files) or `QA5-` (agents/pipelines/chats); every instruction text carries a
  unique **marker line** so the UI reply proves which text/version the product applied.
- Steps that *are* the journey (attach, edit, version switch, publish, import) are done in the UI, not seeded over the API.
- Every journey is replayed by its spec (`specs/jN-*.js`, `./run.sh N`). Spec fixtures get run-stamped names (`fresh()`),
  so the ids below are those of the last recorded run (`evidence/jN.json`).

## Old-app fixtures (dev.elitea.ai project 564, created during the old walk)

| Fixture | Kind | Marker | Id |
|---|---|---|---|
| `qa5-release-notes` | skill (base 12) | `Ref: REL-4101` → edited to `REL-4102` in UI | 10 |
| `qa5-haiku-reply` | skill (base 13, v2 14) | `Seal: HK-BASE-1` / `Seal: HK-V2-2` | 11 |
| `qa5-release-notes-imported` | skill (UI import) | `Ref: REL-4102` | 12 |
| `QA5-Skills-Agent-A` | agent (version 272): haiku **v2** (UI), release-notes base | — | 226 |
| `QA5-Skills-Agent-B` | agent (version 273): both at base | — | 227 |
| agent test chats + skill participant chat | conversations | — | (in agent test panels) |

## New-app fixtures (ids from the last recorded run, `evidence/jN.json`)

| Fixture | Kind | Created by | Marker | Id |
|---|---|---|---|---|
| `qa5-release-notes-12011145` | skill | UI (J1) | `Ref: REL-12011145` | 17 |
| `qa5-release-notes-12011150` / `qa5-haiku-reply-12011150` | skills | API (J2) | `REL-…1`→`…2` / `HK-BASE-1` | 18 / 19 |
| `QA5-Skills-A/B-12011150` | agents (versions 29/30) | API (J2), attach in UI | — | 26 / 27 |
| `qa5-haiku-reply-12011155` | skill, base 25 + v2 26 (UI) | API + UI (J3) | `HK-BASE-1` / `HK-V2-2` | 20 |
| `QA5-Ver-A/B-12011155` | agents (versions 31/32) | API (J3) | — | 28 / 29 |
| `qa5-release-notes-12011212` | skill | API (J4) | `Ref: REL-12011212` | 21 |
| `qa5-release-notes-12011227` (+ published `qa5-pub-12011227` 40) / `qa5-imported-12011227` | skills | API + UI import (J5) | `Ref: REL-12011227` | 31 / 32 |
| `QA5-Skills-C-12011227` | agent | API (J5), attach from Marketplace | — | 35 |
