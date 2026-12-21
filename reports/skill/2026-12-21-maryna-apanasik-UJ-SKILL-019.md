> Published 2026-12-21 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run is in [`evidence/skill/`](../../evidence/skill/), the files themselves go to the Release `evidence-skill`.

# skills — UJ-SKILL-019 "Start chats from a template with a skill" on demo.elitea.ai (2026-12-21)

Scope: does the new platform (https://demo.elitea.ai) deliver the business value of the old ELITEA project chat templates with skills (dev.elitea.ai 2.0.8): *an admin saves a set of participants, skills included, once, and every new chat starts with them, a single participant being active at once.*
Journey and sources: `JOURNEYS.md`, `SOURCES.md`, `FEATURE.md`, `work/J19/plan.md` (6 TMS cases). The old-app walk (`old/j19-*.png`) came first; the verdict comes from the recorded run of `specs/j19-skill-chat-template.js`.

QA: maryna-apanasik · started 2026-12-21 · Build: demo.elitea.ai as of 2026-12-21 (project `RUN_PID`)
Filed: D1 [#4237](https://github.com/elitea-ng/elitea-platform/issues/4237) (P3).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J19 | Start chats from a template with a skill | **KNOWN** (D1) — feature MISSING in NG | No. NG has no Chat templates section in Settings > General, nothing applies a template in a new chat, and the API answers 404. | `12211218` |

Cases: 6 in plan · 6 run · 0 SAME · 6 DIFFERS (`work/J19/table.md`). Whether this is a gap or by design is a user call (user call).

## Evidence per journey

**J19**: spec `specs/j19-skill-chat-template.js`, run `12211218` → `KNOWN`, video `evidence/j19-KNOWN.webm`, result `evidence/j19.json`
- Step 1 → Settings > General loads (control: AI configurations visible); no "Chat templates" section, no "+ Template" (`evidence/j19-1.png`). D1.
- Step 2 → new chat composer loads; no template text or template participants (`evidence/j19-2.png`). D1.
- Step 3 → `GET /elitea_core/chat_templates/prompt_lib/<pid>/templates` → 404 (`evidence/j19-3.png`). D1.
- Attempts: run 1 DRIFT (harness: `const L` is not visible to `loc()`; changed to `var`), run 2 KNOWN. Control: in the same run the General page and the chat composer were found, so the missing section is not a page-load problem. Static check: no chat-template code, API or docs in elitea-platform (`SOURCES.md`).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **Chat templates (with Skills tab) are missing in NG.** Dev: Chat templates 0 of 5, Skills tab, default template applied to every new chat, one participant active. | `evidence/j19-1..3.png`, D1 filed as [#4237](https://github.com/elitea-ng/elitea-platform/issues/4237) (P3), open |

## TMS cases checked


| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-4401 | New chat from the default template with several participants: none active, then pick the skill (steps 1-10, J19 steps 1-6) | all pinned, no one active; skill becomes active and answers | WORKS | DIFFERS | no Chat templates in Settings > General, no template in a new chat, API 404 (`evidence/j19-1.png`, `j19-2.png`, `j19-3.png`) | draft bugs/D1-no-chat-templates.md |
| ELITEA-4402 | Deleted skill is skipped, chat still opens (steps 1-10) | info toast "1 template participant(s) were skipped", agent only | TMS OUTDATED: skill deleted over the API; the template lost it by itself, new chat opened with the agent only and no toast (`old/j19-12-deleted-skill-newchat.png`) | DIFFERS | feature missing (as 4401) | draft bugs/D1-no-chat-templates.md |
| ELITEA-4403 | Deleting a skill removes it from every template (steps 1-10) | skill chip gone from templates A and B | PARTLY RUN: one template; chip gone, card shows 2 participants (`old/j19-13-list-hover.png`) | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |
| ELITEA-4404 | Renaming a skill updates its name in templates (steps 1-10) | chip shows the new name | PARTLY RUN: the editor chip shows the new name (`old/j19-14-editor-renamed.png`); icon and position not compared | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |
| ELITEA-4405 | The same skill cannot be added twice (steps 1-10) | option disabled or grayed; one chip | TMS OUTDATED: option stays enabled and selected; clicking it again removes the chip, so one chip at most (`old/j19-06-skill-duplicate.png`) | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |
| ELITEA-4406 | List cards and editor show skill icons and names (steps 1-10) | icon + name, Catalog badge | PARTLY RUN: card shows type icons and participant count (not names); project skill only, no Catalog skill (`old/j19-13-list-hover.png`) | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |

## Extra features in NG and notes

- NG chats have the side panel "Let the model use project skills" and per-conversation Skills pins; nothing is project-wide or saved as a default set.
- TMS 4402 (skipped toast) and 4405 (disabled option) do not match dev: dev's backend removes a deleted skill from templates itself, and the picker toggles a skill off on a second click.
- TMS 4398–4400 are Analytics cases (issue 7033) listed by mistake in GAP.md for this journey.
- Old-app only: deleted-skill and rename checks were done with an API delete/rename, not in the UI.

## Skill feedback

| # | Skill / file | Finding |
|---|---|---|
| F1 | GAP.md row UJ-SKILL-019 | lists TMS 4398–4400 (Analytics); the right range is 4401–4406 |
| F2 | verify-ng-application / spec template | `_template.js` uses `const L`, which `loc()` cannot see: the first run of every new spec is a DRIFT; should be `var L` |
| F3 | verify-ng-application (login) | no documented way to get a logged-in NG session for a new round; a copied profile of an earlier round had expired |

## Fixtures

Old app (project <OLD_PID>): skill 131 and agent 13 deleted, skill 132 deleted in the walk, template deleted; one chat "Rev review one-line plan." remains. NG: none created.
