---
id: "UJ-SKILL-010"
title: "Give a skill supporting files and a script"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J10"
spec: "specs/skill/journeys/UJ-SKILL-010-skill-files.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4922, 4923, 4894 (regression), 4916–4920 (skill-packages), 4889, 4890; `test_skill_zip_package`, `test_skill_files_in_chat`"
written: "2026-12-09 maryna-apanasik"
report: "reports/skill/2026-12-09-maryna-apanasik.md"
---

# UJ-SKILL-010 — Give a skill supporting files and a script

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Give a skill supporting files and a script: import a skill ZIP with a reference file and a Python script, see the files on the skill, have an agent's reply follow the file and run the script (output file in the chat), export the package, keep the files in a new version |
| Old app path | Skills → **Add** → **Import from file** (ZIP) → skill page **Files – N** tab / Files card; agent with the skill → chat; ⋮ → **Export**; **Save As Version** |
| Old TMS / auto cases | ELITEA-4922, 4923, 4894 (regression), 4916–4920 (skill-packages), 4889, 4890; `test_skill_zip_package`, `test_skill_files_in_chat` |
| NG app equivalent | Skills → side panel **Import** (`.md,.zip,.skill`) → **Import skill** dialog "Included package files: N"; skill editor tab **Files (N)** (`skill-editor-tab-files`, rows `skill-file-row`, **View <path>**); agent chat; **Export**; **New version** — all from elitea-platform PR #3212 |
| Spec | [`UJ-SKILL-010-skill-files.js`](../../specs/skill/journeys/UJ-SKILL-010-skill-files.js) · `./run.sh UJ-SKILL-010` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-010 evidence](../../evidence/skill/UJ-SKILL-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-09) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an agent over the API; build the skill ZIP `qa5-files-<run>.zip` (SKILL.md, `references/rules.md`, `scripts/calc.py`) | agent `qa5-files-agent-12091202` over the API; ZIP from `specs/lib/mkskillzip.py` | agent `QA5-Files-Agent-<run>` exists; the ZIP is built in the spec | [j10-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-0.png) |
| 1 | Skills → Import → choose the ZIP | **Add** → **Import from file** → dialog: MAIN ENTITY `qa5-files-12091202`, "Type: Skill \| Version: base", "Files (2): references/rules.md scripts/calc.py" ([j10-1-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j10-1-preview.png)) | the **Import skill** dialog names the skill and says "Included package files: 2" | [j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-1.png) |
| 2 | Click **Import**, open the skill | skill page opens, tab **Files – 2**, card "Files: References 1 · Scripts 1" + **Open Files** ([j10-2-imported.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j10-2-imported.png)) | the skill is listed; its page has the tab **Files (2)** with rows `references/rules.md` and `scripts/calc.py` | [j10-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-2.png) |
| 3 | Open `references/rules.md` | Files tab: tree `references/rules.md`, `scripts/calc.py`; `rules.md` opens read-only with line numbers: "End every answer with the line `-- FILES-RULE-1010 --`." ([j10-3-rules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j10-3-rules.png)) | the file view shows `-- FILES-RULE-1010 --` | [j10-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-3.png) |
| 4 | Attach the skill to the agent (agent editor → Skills) | not walked in the UI: attached over the API (`PATCH /skill`, attach is UJ-SKILL-002's step) | the agent shows the skill on its Skills card | [j10-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-4.png) |
| 5 | Chat with the agent: "Use the `<skill>` skill: add 2 and 3 with its calculator script." | three step rows **Skill: qa5-files-12091202** (load, read file, run script); answer `CALC-1010 SUM=5` / `-- FILES-RULE-1010 --` ([j10-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j10-4-reply.png)) | the reply has `CALC-1010 SUM=5` and `-- FILES-RULE-1010 --` | [j10-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-5.png) |
| 6 | Look under the answer | a file chip **result.txt** ([j10-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j10-4-reply.png)) | the reply shows `result.txt` | [j10-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-6.png) |
| 7 | **Export** the skill | ⋮ → VERSION **Export** → `qa5-files-12091202.zip` with `SKILL.md`, `references/rules.md`, `scripts/calc.py` ([j10-5-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j10-5-menu.png), `old/j10-5-export.zip`) | a `.zip` downloads with the same 3 files | [j10-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-7.png) |
| 8 | Create version `v2` | **Save As Version** → **Create version** → `v2` → **Save**: v2 opens with **Files – 2**, "References 1 · Scripts 1" ([j10-6-v2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j10-6-v2.png)) | version v2 opens with the tab **Files (2)** | [j10-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-010-8.png) |

Docs vs observed: none for this path; the old app matches ELITEA-4922/4923. Note: the same skill added **directly** to a
chat (plus menu → Skills, no agent) answered "I can't access the skill files or run the calculator script in this chat.
The sum of 2 and 3 is 5." (the first chat of the walk, still in the old project; its snapshot was overwritten by the agent chat's) — files and scripts work through an agent, which
is what TMS 4923 uses. Kept out of the journey.
⚠ new docs: `menus/skills.mdx` does not mention package files, ZIP import or scripts (checked at elitea-platform origin/main 027bc175).

Control run for J10: if step 1 refuses the ZIP, (a) import a `.md` skill with the same Import button — it works → the
Import control itself is fine and only ZIP support is missing; (b) the files API `GET /skill_files/…` of an existing
skill answers like an unknown route → the backend of the deployed build has no package files. Both together, with the
code of origin/main, separate "not deployed" from "broken".

#### J10 — TMS cases checked (dev = source of truth)
9 cases run in this round (run `12221621`, 2026-12-22): 5 same, 2 differ, 2 blocked by an existing issue. Not run: ELITEA-4890 (Instructions panel Copy, SKILL.md links). ELITEA-4922, 4916, 4917 and 4918 describe one import and export scenario.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-4922 | Skill ZIP package: import, export, version (steps 1–2, 7–8) | WORKS | DIFFERS | Import and export work (dialog "Included package files: 2", **Files (2)**, the ZIP holds SKILL.md and both files). The new version `v2` opens with **Files (0)** and "No package files yet"; dev shows **Files (2)**. Not run: invalid ZIP, re-import, fork | [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (open) |
| ELITEA-4918 | Save as version keeps the files (step 8) | WORKS | DIFFERS | `v2` has no package files; dev keeps both. Not run: publish, export from Discover, fork, Add to Agent | [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (open) |
| ELITEA-4916 | ZIP import previews the files (steps 1–2) | WORKS | SAME | The Import skill dialog names the skill and counts 2 package files; the skill is listed. Not run: a ZIP with the files in the root, an invalid or too big ZIP | none |
| ELITEA-4917 | Export as ZIP re-imports to the same skill (step 7) | WORKS | SAME | The export is a `.zip` with SKILL.md, `references/rules.md` and `scripts/calc.py`. Not run: re-import of the exported file, a skill without files exports `.md` | none |
| ELITEA-4894 | Skill Files tab: tree, viewer, menus (steps 2–3) | WORKS | SAME | The tab reads **Files (2)** with both rows; `references/rules.md` opens with its rule line. Not run: folder order, binary card, file menus, URL state | none |
| ELITEA-4889 | Files tab count, tree, viewer, empty state (step 2) | WORKS | SAME | Count and rows are right. Not run: the Files card on the skill page, the empty state | none |
| ELITEA-4919 | Skill points to reference files and answers per them (step 5) | WORKS | SAME | The reply ends with `-- FILES-RULE-1010 --`. Not run: the Skill chips under the answer | none |
| ELITEA-4923 | Skill with files in chat: reference file and Python script (steps 5–6) | WORKS | BLOCKED | The reply follows `rules.md` but says "Unable to run the calculator script because its sandbox is unavailable". There is no `CALC-1010 SUM=5` and no `result.txt` chip, as on dev | [#3881](https://github.com/elitea-ng/elitea-platform/issues/3881) (open) (sandbox for demo) |
| ELITEA-4920 | Python script in chat, result file (steps 5–6) | WORKS | BLOCKED | Same as 4923: the script does not run on demo | [#3881](https://github.com/elitea-ng/elitea-platform/issues/3881) (open) (sandbox for demo) |

#### J10 — Extra features in NG and notes (not defects)
- Dev adds a **Files: References 1 · Scripts 1** card with **Open Files** on the skill page; NG shows the tab only. Not asserted.
- The same skill added straight to a chat without an agent cannot read its files or run the script on dev either. Files and scripts work through an agent, which is what ELITEA-4923 uses.
- ZIP import and the Files tab did not exist on demo on 2026-12-09 ([#3477](https://github.com/elitea-ng/elitea-platform/issues/3477) (closed)); they work on 2026-12-22.
- The new version without files was filed after this run: [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (open).
