---
id: "UJ-SKILL-006"
title: "Run a Catalog skill and keep talking"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J6"
spec: "specs/skill/journeys/UJ-SKILL-006-catalog-run.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4633, 4238, 4240–4252, 4253–4257, 4274; `test_catalog_skill_run_message_exchange.py`, `test_own_skill_run_message_exchange.py`"
written: "2026-12-07 maryna-apanasik"
report: "reports/skill/2026-12-07-maryna-apanasik.md"
---

# UJ-SKILL-006 — Run a Catalog skill and keep talking

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Run a Catalog skill and keep talking: find a published skill, run it, get an answer shaped by its instructions, ask a follow-up, switch the model, come back after a reload, delete the chat |
| Old app path | Skills → **Discover** → search → card **Run** / details **Run** → chat `Run <skill>` with the skill as participant (`<skill> · Catalog · v1.0`); participant gear → model |
| Old TMS / auto cases | ELITEA-4633, 4238, 4240–4252, 4253–4257, 4274; `test_catalog_skill_run_message_exchange.py`, `test_own_skill_run_message_exchange.py` |
| NG app equivalent | `/marketplace?kind=skills` → card / listing **Try it** → chat `Try: <skill>` on the default model with the skill pinned |
| Spec | [`UJ-SKILL-006-catalog-run.js`](../../specs/skill/journeys/UJ-SKILL-006-catalog-run.js) · `./run.sh UJ-SKILL-006` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-006 evidence](../../evidence/skill/UJ-SKILL-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-07) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a skill with a fixed answer format and publish it (fixture) | not seeded: dev's Catalog is shared (rule 8, as UJ-SKILL-005), and the wizard's validation answers 400 *"AI validation failed: User token not found"* ([j6-0-publish-step1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-0-publish-step1.png)); the walk used the published `code-reviewer` (format **Summary / Issues / Suggestions**) | skill `qa5-reviewer-<run>` (same format + line `Seal: SK6-<run>`) is published; its listing exists | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-0.png) |
| 1 | Find the skill in the catalog by name | **Discover** tab, search + Enter → `(1)`, one card with **run skill** ([j6-1-discover.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-1-discover.png)) | exactly one card of the skill under Kind = Skills, with **Try it** | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-1.png) |
| 2 | Open the skill's details | dialog: name, description, INSTRUCTIONS, **Run**, **Add to Agent**; no version selector (one version) ([j6-2-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-2-details.png)) | listing page shows the instructions and **Try it** | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-2.png) |
| 3 | Run it | new chat `/app/chat/{id}?name=Run+code-reviewer`, greeting "Hello, <name>!" (TMS 4633 says no greeting), composer "Reply to code-reviewer…" ([j6-3-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-3-chat.png)) | a new chat named `Try: qa5-reviewer-<run>` opens with an empty thread | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-3.png) |
| 4 | See what the chat runs | Skills popover: one row `code-reviewer · Catalog · v1.0` ([j6-3-participants.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-3-participants.png)) | the chat shows the skill as pinned (records badge, version, model) | [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-4.png) |
| 5 | Ask it to review `function qa5Seal<run>(a, b) { return a + b; }` | reply step row **Skill: code-reviewer** + model; answer has **Summary**, **Issues**, **Suggestions** and names `qa5Seal<run>` ([j6-4-reply-control.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-4-reply-control.png)) | the reply has `Seal: SK6-<run>`, Summary, Issues, Suggestions and names `qa5Seal<run>` | [j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-5.png) |
| 6 | Follow-up: "What was the exact name of the function I asked you to review?" | **Skill: code-reviewer** answers `qa5Seal12071620` ([j6-5-turn2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-5-turn2.png)) | the reply names `qa5Seal<run>` | [j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-6.png) |
| 7 | Switch the model for this chat and ask for one more review (`qa5Turn<run>`) | skill row gear → settings panel (Name/Description disabled, label **Public**) → model chip → *Anthropic Claude Haiku 5.5*; reply **Skill: code-reviewer** · *Claude Haiku 5.5*, Summary format, names `qa5Turn4` ([j6-8-override.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-8-override.png), [j6-9-override-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-9-override-reply.png)) | the next reply comes from the chosen model and still has the skill's format and the function name | [j6-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-7.png) |
| 8 | Reload the chat | thread kept (all three function names), chat `Run code-reviewer` in the CHATS list ([j6-10-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-10-reload.png)) | all earlier replies are shown; the chat is in the chat list | [j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-8.png) |
| 9 | Delete the chat from the chat list | item ⋮ → **Delete** → "Are you sure to delete the Run code-reviewer chat? It can't be restored." → **Delete**; list empty ([j6-11-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-11-delete.png), [j6-11-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-11-after.png)) | the chat disappears from the list | [j6-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-9.png) |

Docs vs observed: TMS ELITEA-4633 / its spec say the Run chat has no greeting; the old app shows "Hello, <name>! What can I
do for you today?" ([j6-3-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-3-chat.png)). The composer's model chip (**Switch to model**) does not change the skill's model:
it makes the *model* the active participant, so the next reply came from "Elitea" without a Skill row ([j6-8-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-8-settings.png));
the skill's model is set in its own settings panel (gear on the skill row), as TMS 4246 says.
⚠ Possible old bug: in the first walk the project held a skill `qa5-seal-runner-12071620` (description "a skill that starts
every reply with a seal line…"); the `Run code-reviewer` chat answered with **Skill: qa5-seal-runner-12071620** and
`Seal: SK6-12071620`, not with code-reviewer's format ([j6-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j6-4-reply.png)). With that skill deleted, a fresh Run answered
as code-reviewer (control). Kept as the documented expectation (the catalog skill answers); not filed (old app).
⚠ new docs: Try opens a chat on the project's default model with the skill **pinned**, "the first message just works"
[ng docs menus/skills.mdx:27]; a listing from another project is **untrusted** and its text reaches the model as quoted
data [ng docs :80]. Round 12-01 found Try failing every turn (D2). Both are checked, not assumed.

Control run for J6: if step 5 shows no skill format, (a) pick the same skill with `~` in an ordinary model chat
(UJ-SKILL-004's path) and (b) **Try** it from the project's own skill row menu. (a) working and Try failing → the Try
conversation is the fault (D2); (b) working and the listing Try failing → the listing / trust path is the fault.
