> Published 2026-12-14 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-016 "Equip an agent with many skills" on demo.elitea.ai (2026-12-14)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver the business value of the old
ELITEA agent skills section (dev.elitea.ai 2.0.8): *one agent carries a large skill library: the author sees how many
are attached and how many are left, finds one among dozens, cannot go past the limit by any path, and a user calls up to
five skills in one message, with a clear message when asking for more.*
Journey and sources: `JOURNEYS.md`, `SOURCES.md`, `work/J16/plan.md` (14 TMS cases). The old-app walk (`old/j16-*.png`)
came first; the verdict comes from the recorded run of `specs/j16-many-skills.js`. Code read at elitea-platform origin/main
46dec75a; demo web bundle `index-C1X9R6tQ.js` (older than main).

QA: maryna-apanasik · started 2026-12-14 · Build: demo.elitea.ai as of 2026-12-14
Filed: [elitea-ng/elitea-platform#3710](https://github.com/elitea-ng/elitea-platform/issues/3710) (D1, P1) · [#3711](https://github.com/elitea-ng/elitea-platform/issues/3711) (D3, P2) · [#3712](https://github.com/elitea-ng/elitea-platform/issues/3712) (D4, P2) · [#3713](https://github.com/elitea-ng/elitea-platform/issues/3713) (D5, P3)
Status after the round: all four were fixed by elitea-platform PR #3735 (merged 2026-12-14 19:23 UTC, after this run) and
closed; triage moved #3710 to P2 and #3712 to P3. This report describes the run of 2026-12-14 on the demo build of that day;
the fixes were not re-verified on demo.

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J16 | Equip an agent with many skills | **KNOWN** (D1, D3, D4, D5) | Partly. The counter, the 50 limit on **+ Skill**, free-a-slot-and-refill, the reload and 5 `~` skills per message work as in dev. A full agent still takes a 51st skill from Skills → Public (D1). 6 `~` skills get no limit error (D3). There is no search in the attached list (D4) and no reason on the disabled button (D5). | `12141736` |

Cases: 14 in plan · 14 run · 4 SAME · 9 DIFFERS · 1 PARTLY RUN (`work/J16/table.md`).

## Evidence per journey

**J16. Equip an agent with many skills**: spec `specs/j16-many-skills.js`, run `12141736` → `KNOWN`, video
`evidence/j16-KNOWN.webm`, result `evidence/j16.json`
- Steps 1–5, 7 → the counter goes 0/50 → 1 → 5 → 3 → 8 → 10/50 at once and keeps 10/50 after a reload, as in dev. NG removes a skill with no "Remove skill?" dialog (user call 1).
- Step 6 → at 9 attached no search box appears (`evidence/j16-6.png`). D4.
- Steps 8–10 → 49/50 with + Skill enabled; the 50th attach → 50/50, 50 rows, + Skill disabled (`evidence/j16-9.png`, `-10.png`).
- Step 11 → no tooltip on the disabled + Skill (`evidence/j16-11.png`). D5.
- Steps 12–14 → no search box, so name, description and empty-state search cannot run (`evidence/j16-12.png`). D4.
- Steps 15–17 → remove one at the limit → 49/50 enabled; attach 51 → 50/50 disabled; reload → 50/50, 50 rows in < 3 s.
- Step 18 → Skills → Public → **Use this skill in an agent** → the full agent → Attach: no message; the agent shows **51/50 skills added.** (`evidence/j16-18.png`). D1.
- Step 19 → Open in Chats, 5 `~` skills → MARK-J16-01…05; the reply is labelled "Elitea", not the agent (`evidence/j16-19.png`). By hand it failed in 2 of 3 tries (user call 6).
- Step 20 (control) → agent chat panel, 5 `~` skills → MARK-J16-01…05.
- Step 21 → cleared panel, 6 `~` skills → no error; the reply has only MARK-J16-06 (`evidence/j16-21.png`). D3.
- Attempts: run 1 DRIFT (harness: `const L` not visible to `loc()`), run 2 FAIL at step 18 (navigation to the Public list), run 3 KNOWN. No product check changed between runs.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 [#3710](https://github.com/elitea-ng/elitea-platform/issues/3710) | **High** | **Use this skill in an agent attaches a 51st skill to a full agent** ("51/50 skills added.", no message). Dev's Add to Agent refuses: "The skill was added only to 1 of 2 agents. Failed to add to: • … (skill limit reached)". Reproduced by hand (agent 12) and by the spec. | step 18, `notes/ng-51of50.png`, `old/j16-8-toast.png` |
| D3 [#3711](https://github.com/elitea-ng/elitea-platform/issues/3711) | **Medium** | **6 `~` skills in one message get no limit error**; an unpredictable subset runs (only MARK-06 in a cleared chat; all 6 after a 5-skill turn). Dev: error card "This message references 6 skills with ~skill-name. Maximum allowed is 5 per message." `SKILL_INVOCATION_LIMIT`, nothing runs. Cause: `agentexecution/skills.go:278` stops at 5 with `break`, no error. | step 21, `old/j16-11-six.png` |
| D4 [#3712](https://github.com/elitea-ng/elitea-platform/issues/3712) | **Medium** | **No search in the attached-skills list.** Dev shows "Search attached skills" above 8 (name or description, case-insensitive, "No attached skills match your search."). With 50 skills in a mixed order NG gives only scrolling. | steps 6, 12–14, `old/j16-4-search-data.png` |
| D5 [#3713](https://github.com/elitea-ng/elitea-platform/issues/3713) | **Low** | **No tooltip on the disabled + Skill** at 50/50 (dev: "Maximum number of skills reached"). | step 11, `old/j16-3-full-tooltip.png` |

Not filed, for the user: `bugs/user-call.md` (6 rows): no remove confirmation, counter position, list order, new docs "up to
five skills", "Blocked on" line under a correct reply, and the intermittent D2 (Chats `~` with a 50-skill agent).

Severity: High = a journey's core value is blocked or a documented rule is broken with no workaround · Medium = value
reachable only by a workaround or a documented rule is not enforced · Low = friction, cosmetic, recoverable.

## Repro

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 16 | `specs/j16-many-skills.js` | 0–21 | a default chat model; ≥ 1 skill on Skills → Public | D1 (18), D2 (19, not reproduced), D3 (21), D4 (6, 12–14), D5 (11) | `12141736` `KNOWN` |

## Parity differences (by design / docs, not defects)

- New docs `menus/skills.mdx:77` say "up to five skills per agent version"; the app allows 50 (old docs say 5 too).
- Old 4148 ("bulk attach many skills to one agent") does not match dev: dev attaches one skill to several agents. NG attaches one skill to one agent version and first copies it into the project.
- NG web code fixes the max at 50 (`MAX_SKILLS_PER_AGENT`); dev reads `max_skills` from the API (1790). The value is the same today.

## Test data left

- dev (own private project): 51 skills `qa5-j16-141650-*`, agents `qa5-j16-141650-count` (6), `-full` (7), one chat; `code-reviewer` attached to `-count`.
- demo: exploration set `qa5-j16-141655-*` (51 skills, agents 11, 12), copy `uppercase-echo` (121); spec sets `qa5-j16-12141732-*`, `qa5-j16-12141736-*` (51 skills + 2 agents each); several chats.

## Skill feedback

`work/J16/gaps.md` (10 rows). The four costliest: `const L` in the spec template is invisible to `loc()` (a lost run);
`journey_table.py plan` ignores list-style TMS cases (13 of 14 empty); init.sh has no `--round`; the local `.claude`
checkout was 8 commits behind on another branch (I ran from a `git archive` of origin/main).
