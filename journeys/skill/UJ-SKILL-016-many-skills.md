---
id: "UJ-SKILL-016"
title: "Equip an agent with many skills"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J16"
spec: "specs/skill/journeys/UJ-SKILL-016-many-skills.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4150, 4131 (= 3822), 4132 (= 3823), 4133 (= 3824), 1790, 4159, 4142, 4143, 4144, 4145, 4149, 4148, 4134, 4153; `test_agent_max_five_skills_limit.py`"
written: "2026-12-14 maryna-apanasik"
report: "reports/skill/2026-12-14-maryna-apanasik-UJ-SKILL-016.md"
---

# UJ-SKILL-016 — Equip an agent with many skills

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Equip an agent with many skills: attach and remove skills and watch the counter, find a skill among many with the attached-skills search, fill the agent to the 50-skill limit (+ Skill disabled with a reason, no other path past it), free a slot and fill it again, then call 5 skills in one message and see 6 refused |
| Old app path | Agent → **SKILLS** (`+ Skill`, counter `n/50 skills added.`, **Search attached skills**, remove ✕ + "Remove skill?"); Skills → **Discover** → skill → **Add to Agent**; Chat `#agent` + `~skill` ×5 / ×6 |
| Old TMS / auto cases | ELITEA-4150, 4131 (= 3822), 4132 (= 3823), 4133 (= 3824), 1790, 4159, 4142, 4143, 4144, 4145, 4149, 4148, 4134, 4153; `test_agent_max_five_skills_limit.py` |
| NG app equivalent | Agent → **SKILLS** (`+ Skill`, counter, trash icon); Skills → **Public** → skill → **Use this skill in an agent**; agent **Open in Chats** / **Chat with this agent** + `~` |
| Spec | [`UJ-SKILL-016-many-skills.js`](../../specs/skill/journeys/UJ-SKILL-016-many-skills.js) · `./run.sh UJ-SKILL-016` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-016 evidence](../../evidence/skill/UJ-SKILL-016.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

The old app works end to end, but not as its TMS says: Add to Agent attaches **one skill to several agents**
(not many skills to one agent, 4148) and reports the full agent in a warning toast; the 6-skill message is refused
whole with an error card (4153 lists three possible behaviours) ([j16-8-toast.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-8-toast.png), [j16-11-six.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-11-six.png)).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): 51 skills `qa5-j16-<run>-NN-<word>`, agent `-count` (none), agent `-full` (01–49) | 51 skills + 2 agents created over the old API (`notes/seed-old.sh`) | fixtures exist | [j16-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-0.png) |
| 1 | Open agent `-count` → SKILLS | `0/50 skills added.` right of **+ Skill**, above the list; no search box ([j16-7-count5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-7-count5.png)) | `0/50 skills added.`, no search box | [j16-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-1.png) |
| 2 | **+ Skill** → search `<run>-01` → pick 01 | `1/50 skills added.` at once, no reload | `1/50` | [j16-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-2.png) |
| 3 | Attach 02, 03, 04, 05 | `5/50 skills added.` ([j16-7-count5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-7-count5.png)) | `5/50` | [j16-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-3.png) |
| 4 | Remove 02 and 04 (✕ remove skill) | dialog **"Remove skill?** Are you sure to remove the … skill from agent?" Cancel / Remove → `3/50` | `3/50` | [j16-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-4.png) |
| 5 | Attach 06–10 (8 attached) | `8/50`, still no search box ([j16-7-count8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-7-count8.png)) | `8/50`, no search box | [j16-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-5.png) |
| 6 | Attach 11 (9 attached) | `9/50`; box **Search attached skills** appears between the counter and the list ([j16-7-count10-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-7-count10-search.png)) | search box "Search attached skills" appears | [j16-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-6.png) |
| 7 | Attach 12; reload | `10/50` after reload (the counter paints `0/50` for a moment while the list loads) ([j16-7-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-7-reload.png)) | `10/50` after reload | [j16-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-7.png) |
| 8 | Open agent `-full` | `49/50 skills added.`, **+ Skill** enabled, search box present ([j16-1-49.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-1-49.png)) | `49/50`, + Skill enabled | [j16-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-8.png) |
| 9 | **+ Skill** → pick 50 | picker: **Search skills...**, *Create new*, the match ([j16-2-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-2-picker.png)) → `50/50 skills added.`, 50 cards | `50/50`, 50 skills listed | [j16-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-9.png) |
| 10 | Look at **+ Skill** | greyed out, disabled | + Skill disabled | [j16-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-10.png) |
| 11 | Hover the disabled **+ Skill** | tooltip **"Maximum number of skills reached"** ([j16-3-full-tooltip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-3-full-tooltip.png)) | the same tooltip | [j16-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-11.png) |
| 12 | Search attached: `ledger`, `data`, `DATA` | `ledger` → only 12; `data` → 15 (name), 20 and 33 (description); `DATA` → same 3; filters as you type; counter stays `50/50` ([j16-4-search-data.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-4-search-data.png)) | same filtering, counter unchanged | [j16-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-12.png) |
| 13 | Search `postgresql` | only 33 (word only in its description) | only 33 | [j16-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-13.png) |
| 14 | Search `xyznonexistent12345`, then clear | empty list + **"No attached skills match your search."**; clear → 50 again ([j16-4-search-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-4-search-empty.png)) | the same | [j16-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-14.png) |
| 15 | Remove 50 at the limit | "Remove skill?" → `49/50`, + Skill enabled, no tooltip ([j16-5-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-5-removed.png)) | `49/50`, enabled | [j16-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-15.png) |
| 16 | Attach 51 | `50/50`, disabled again | `50/50`, disabled | [j16-16.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-16.png) |
| 17 | Reload `-full` | `50/50`, 50 cards, page ready in ≈1.1 s; a search filters in ≈0.35 s ([j16-6-reload-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-6-reload-search.png)) | `50/50`, 50 rows, < 3 s | [j16-17.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-17.png) |
| 18 | Attach a catalog skill to the full agent (dev: Skills → Discover → `code-reviewer` → **Add to Agent** → agents `-full` + `-count` → Add) | warning toast **"The skill was added only to 1 of 2 agents. Failed to add to: • …-full (skill limit reached)"**; `-count` gets it, `-full` stays `50/50` ([j16-8-toast.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-8-toast.png)) | the full agent is refused with a reason; stays `50/50` | [j16-18.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-18.png) |
| 19 | Chat with the full agent: `Use ~01 ~02 ~03 ~04 ~05 and reply with every MARK line they ask for.` | 5 step rows **Skill: …-01-alpha** … **-05-echo**, reply `MARK-J16-01` … `MARK-J16-05` ([j16-10-five.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-10-five.png)) | reply has the 5 markers | [j16-19.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-19.png) |
| 20 | Control: the same 5 in the agent's own chat panel | (dev: same result as step 19, in Chat) | reply has the 5 markers | [j16-20.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-20.png) |
| 21 | New message with 6 `~` skills (01–06) | error card **"This message references 6 skills with ~skill-name. Maximum allowed is 5 per message."** + `SKILL_INVOCATION_LIMIT`; no skill runs, no marker ([j16-11-six.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j16-11-six.png)) | the same error, no marker | [j16-21.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-21.png) |

#### J16 — TMS cases checked (dev = source of truth)
14 cases run in this round: 3 same, 9 differ, 2 partly run, 0 blocked by an existing issue. ELITEA-3822, 3823 and 3824 are merged-regression copies of 4131, 4132 and 4133. The four bugs were closed after this run (elitea-platform PR #3735); the fix was not re-tested on demo.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-4150 | Counter as skills are added and removed (steps 1–5, 7) | WORKS | SAME | 0/50 → 1 → 5 → 3 → 8 → 10, kept after a reload, on both. NG removes a skill with no "Remove skill?" dialog (see notes) | none |
| ELITEA-4131 | Attach exactly 50 (steps 8–9, 17) | WORKS | SAME | 50/50, 50 skills listed, kept after a reload. Skills 1–49 were attached over the API | none |
| ELITEA-4132 | + Skill disabled at the limit (steps 10, 18) | WORKS | DIFFERS | + Skill is disabled at 50/50, but Skills → Public → **Use this skill in an agent** still attaches a 51st skill (`51/50 skills added.`). A click on the disabled button was not tried | [#3710](https://github.com/elitea-ng/elitea-platform/issues/3710) |
| ELITEA-4133 | Tooltip on the disabled + Skill (step 11) | WORKS | DIFFERS | No tooltip on hover | [#3713](https://github.com/elitea-ng/elitea-platform/issues/3713) |
| ELITEA-1790 | Limit enforced, counter 0/max → max/max (steps 1, 9–10, 18) | WORKS | DIFFERS | No tooltip; the limit holds on + Skill but not on Use this skill in an agent. That the limit is read from the server was not observed on either app (both use 50) | [#3713](https://github.com/elitea-ng/elitea-platform/issues/3713), [#3710](https://github.com/elitea-ng/elitea-platform/issues/3710) |
| ELITEA-4159 | Remove one at the limit, add one back (steps 15–16) | TMS OUTDATED: the case needs an admin limit of 10; at 50 dev gives 49/50 enabled → 50/50 disabled | PARTLY RUN | 50 → 49 (enabled) → 50 (disabled), as on dev. The 10-skill limit of the case was not set up | none |
| ELITEA-4142 | Search box appears above 8 attached (steps 5–6) | WORKS | DIFFERS | No search box at 9 or at 50 skills | [#3712](https://github.com/elitea-ng/elitea-platform/issues/3712) |
| ELITEA-4143 | Search by name, case-insensitive, counter unchanged (step 12) | WORKS | DIFFERS | Cannot run: no search box | [#3712](https://github.com/elitea-ng/elitea-platform/issues/3712) |
| ELITEA-4144 | Search by description (step 13) | WORKS | DIFFERS | Cannot run: no search box | [#3712](https://github.com/elitea-ng/elitea-platform/issues/3712) |
| ELITEA-4145 | Empty state of the search (step 14) | WORKS | DIFFERS | Cannot run: no search box | [#3712](https://github.com/elitea-ng/elitea-platform/issues/3712) |
| ELITEA-4149 | Editor responsive with 50 skills (step 17) | WORKS | PARTLY RUN | Load and reload with 50 skills under 3 s, as on dev. Search speed not measured (no search box); scroll and save not checked | none |
| ELITEA-4148 | Attach from the skill catalog respects the limit (step 18) | TMS OUTDATED: Discover → Add to Agent adds one skill to several agents; a full agent is refused in a toast "(skill limit reached)" | DIFFERS | Use this skill in an agent attaches a 51st skill to a full agent with no message | [#3710](https://github.com/elitea-ng/elitea-platform/issues/3710) |
| ELITEA-4134 | 5 `~` skills in one message (steps 19–20) | WORKS | SAME | All 5 skills ran in Chats and in the agent's chat panel. By hand, Chats with this agent failed 2 of 3 times (see notes) | none |
| ELITEA-4153 | 6 `~` skills in one message (step 21) | TMS OUTDATED: the case allows three outcomes; dev refuses the whole message with an error card (`SKILL_INVOCATION_LIMIT`) | DIFFERS | No error; only some of the 6 skills run | [#3711](https://github.com/elitea-ng/elitea-platform/issues/3711) |

#### J16 — Extra features in NG and notes (not defects)
- NG removes an attached skill at once; dev first asks "Remove skill?". Not filed.
- NG attaches a catalog skill from Skills → Public → **Use this skill in an agent**, one agent at a time; dev's Discover → **Add to Agent** picks several agents in one go.
- With 50 skills, a chat in Chats with this agent twice answered as "Elitea" with "skills not available in this session" (2 of 3 tries by hand); the recorded run and the agent's own chat panel always ran all 5 skills. The same agent with 12 skills answered in Chats every time. Not filed: not reproduced by the spec.
- Step 20 repeats step 19 in the agent's own chat panel, so a failure in step 19 points at the Chats path, not at the skills. Step 21 runs in a cleared panel, so no earlier turn feeds the reply.

Docs vs observed:
- old TMS 4148 says bulk attach of many skills to one agent with a "slots remaining" indicator; old app does one skill →
  several agents, and reports a full agent as `(skill limit reached)` in the toast.
- old TMS 4153 allows three outcomes; old app refuses the whole message (error card, nothing runs).
- old docs (`menus/skills.mdx`) and ⚠ new docs (`menus/skills.mdx:77`) say "up to five skills per agent version"; both
  apps show and enforce 50 (old `DEFAULT_MAX_SKILLS_PER_AGENT = 50`, `elitea_core/utils/skill_utils.py:47`; new
  `MAX_SKILLS_PER_AGENT = 50`, `agentSkillsApi.ts:152`).
- TMS 4131 expects "50/50" or "50 of 50"; old app says `50/50 skills added.`
