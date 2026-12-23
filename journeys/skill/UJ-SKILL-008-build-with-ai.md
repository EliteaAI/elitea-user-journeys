---
id: "UJ-SKILL-008"
title: "Build a skill with AI and improve it with Edit with AI"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J8"
spec: "specs/skill/journeys/UJ-SKILL-008-build-with-ai.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1988 (critical), 1992, 1996, 1997, 1999 (high), 2000, 2001, 2611 (high), 2613, 4283, 5252 (automated `skills/build_with_ai/`)"
written: "2026-12-09 maryna-apanasik"
report: "reports/skill/2026-12-09-maryna-apanasik-UJ-SKILL-008.md"
---

# UJ-SKILL-008 — Build a skill with AI and improve it with Edit with AI

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Build a skill with AI and improve it with Edit with AI: describe → draft → adjust → create; survive a failed generation; improve it later by describing the change; make one from an agent and find it attached |
| Old app path | Skills > Add > **Build with AI** (or the button in the New Skill form) > **Generate Draft** > review > **Create Skill**. Skill page > **Edit with AI** > Generate Draft > Instructions/Summary > **Save**. Agent > Skills **+ Skill** > **Create new** > Build with AI > Create Skill > back in the agent, attached |
| Old TMS / auto cases | ELITEA-1988 (critical), 1992, 1996, 1997, 1999 (high), 2000, 2001, 2611 (high), 2613, 4283, 5252 (automated `skills/build_with_ai/`) |
| NG app equivalent | `/skills/create` > **Generate with AI** > modal "Generate skill with AI" > **Generate** > **Use draft** > page **Save**. Skill page **Edit with AI** > "Edit instructions with AI" > **Generate draft** > **Apply** > **Save**. Agent > Skills picker **Create new** (opens `/skills/create` in a new tab) |
| Spec | [`UJ-SKILL-008-build-with-ai.js`](../../specs/skill/journeys/UJ-SKILL-008-build-with-ai.js) · `./run.sh UJ-SKILL-008` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-008 evidence](../../evidence/skill/UJ-SKILL-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app: observed (dev.elitea.ai 2.0.8, 2026-12-09) | New app: expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an agent with no skills (API) | agent `qa5-j8-agent-12091205` (id 1), Skills `0/50 skills added.` (`old/j8-12-agent.png`) | the agent exists | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-0.png) |
| 1 | Open New Skill and the AI generator | Skills > **Add** menu: New Skill / Import from file / **Build with AI** ([j8-1-add.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-1-add.png)). Dialog **Build with AI**: field "Describe what your skill should do, its inputs, and expected output format.", Cancel, **Generate Draft** ([j8-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-2-dialog.png)) | `/skills/create` > **Generate with AI** opens the dialog "Generate skill with AI" with the field "What should this skill do?", **Cancel** and **Generate** | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-1.png) |
| 2 | Try to generate with an empty description | **Generate Draft** is disabled while the field is empty ([j8-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-2-dialog.png)) | generation does not start: a message asks to describe the skill, or the button is disabled | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-2.png) |
| 3 | Describe the skill (name `qa5-j8-gen-<run>`, "end every reply with `Seal: J8-GEN-<run>`") and Generate while the draft service fails (503, mocked in the browser) | alert with the server's error text "service unavailable", the prompt stays in the field and **Generate Draft** is enabled ([j8-18-fail.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-18-fail.png)) | an error is shown in the dialog, the prompt is kept and Generate can be pressed again | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-3.png) |
| 4 | Generate again (service back) | the draft is shown: Name, Description, Instructions filled, **Back to prompt**, **Create Skill** ([j8-19-retry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-19-retry.png)). With the marker prompt: Name `qa5-j8-gen-12091205`, and the Seal line in Description and Instructions ([j8-4-review.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-4-review.png)) | the draft form shows Name = `qa5-j8-gen-<run>`, a non-empty Description, and Instructions containing `J8-GEN-<run>`. **No error from the failed try is still shown** (D2) | [j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-4.png) |
| 5 | Change the draft's Description to `Edited by QA … Ref: J8-EDIT-<run>` and take the draft | **Back to prompt** keeps the prompt ([j8-5-back.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-5-back.png)). The edited Description stays in the review form ([j8-6-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-6-edited.png)). **Create Skill** creates it from the dialog | **Use draft** closes the dialog and the New Skill form holds the draft name and the edited Description | [j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-5.png) |
| 6 | Save the new skill | Create Skill opened `/skills/all/10`. Save disabled (already saved), name + edited Description shown ([j8-7-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-7-created.png)) | the skill page `/skills/all/<id>` opens with the name and the edited Description | [j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-6.png) |
| 7 | **Edit with AI**: "when the user sends an empty message, reply exactly: Nothing to review … add `Ref: J8-AIEDIT-<run>`" > Generate | Dialog **Edit with AI** (Generate Draft disabled while empty, [j8-8-editai.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-8-editai.png)). Step "1. Instructions": CURRENT vs SUGGESTED, **Apply changes** checkbox, the new rule + `Ref: J8-AIEDIT-…` highlighted, Refine Prompt / Next ([j8-9-general.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-9-general.png)) | the review shows the proposed Instructions with "Nothing to review" and `J8-AIEDIT-<run>`, with **Apply** | [j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-7.png) |
| 8 | Apply and Save, then reload the skill | Summary step with Save / **Save as Version** ([j8-10-summary.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-10-summary.png)). After Save and reload, the instructions hold the rule and the marker ([j8-11-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-11-saved.png)) | after Apply + Save + reload the Instructions contain `J8-AIEDIT-<run>` | [j8-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-8.png) |
| 9 | Agent > Skills **+ Skill** > **Create new** | picker: search, **Create new**, skill list ([j8-13-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-13-picker.png)). Opens `/skills/create?source_application_id=1&return_url=agents/…` **in the same tab** ([j8-14-createnew.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-14-createnew.png)) | the skill form opens and remembers the agent to return to (D1 if it opens a separate blank form) | [j8-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-9.png) |
| 10 | Build the skill there with AI (`qa5-j8-agentgen-<run>`) and save it | Build with AI > Generate Draft > **Create Skill** → back on the agent page, `1/50 skills added.`, the new skill in Skills ([j8-15-agentdraft.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-15-agentdraft.png), [j8-16-back-in-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-16-back-in-agent.png)) | back in the agent editor with `qa5-j8-agentgen-<run>` attached (D1) | [j8-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-10.png) |
| 11 | Reopen the agent | still attached, `1/50 skills added.` ([j8-17-reopen.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-17-reopen.png)) | the skill is still attached after reopen (D1) | [j8-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-11.png) |
| 12 | Control: attach the same skill by hand from the picker | n/a | the picker lists `qa5-j8-agentgen-<run>`. After the pick the agent shows it attached, so attaching works and only the auto-attach is missing | [j8-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-12.png) |

Step numbers are stable: the spec's `step(n, …)` blocks use the same numbers and titles.

Docs vs observed (old): old docs say Edit with AI reviews in three steps **General / Instructions / Summary**. The old app shows only the changed sections plus Summary ("1. Instructions", "2. Summary") when only the instructions change ([j8-9-general.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-9-general.png), [j8-10-summary.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-10-summary.png)). The old LLM sometimes drifts from the prompt: the retry draft for "summarize a bug report" came back as a generic skill ([j8-19-retry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j8-19-retry.png)). This is quality noise, not a flow problem.
New-app differences known from code (FEATURE §4, §6), to be confirmed by the spec:
- No **Create Skill** in the dialog: Use draft, then Save on the page.
- No **Back to prompt**.
- Edit with AI is one diff with **Apply** and no per-change checkboxes or Save as Version.
⚠ new docs: "Select **Generate with AI** in the General section" [ng docs menus/skills.mdx]. NG docs (agents.mdx:34) say a picker's **Create new** "takes you to that resource's own creation form". They do not mention returning or attaching.

Control run for J8: step 12 (attach by hand) separates "auto-attach missing" (D1) from "attach broken". If step 4 shows no draft, run Generate once more on a fresh `/skills/create` without the mocked failure. If that works, the failure path is at fault. If it does not, it is the draft service (ENV).

#### J8 — TMS cases checked (dev = source of truth)
6 cases run in this round (run `12221354`, 2026-12-22): 6 same, 0 differ, 0 blocked by an existing issue. Not run (the journey has no step for them): ELITEA-1992 field validation, 1996 Back to prompt keeps the prompt, 1997 Cancel behavior, 2000 creation failure stays on the review step, 4283 review shows no front matter.

| TMS id | Case | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1988 | Build with AI, complete happy path (steps 1, 4–6) | WORKS | SAME | Name, Description and Instructions are filled; an edited Description reaches the form and the skill page. NG makes the skill with **Use draft** and **Save** on the page; dev has **Create Skill** in the dialog. Not run: the loading text, suggested tools, editing Name and Instructions in the draft | none |
| ELITEA-1999 | Build with AI from the agent: skill attached, back in the agent (steps 9–12) | WORKS | SAME | **Create new** opens the form in the same tab and remembers the agent. After saving the agent shows the skill (`1/50 skills added.`), kept after reopen. Attaching by hand also works | [#3480](https://github.com/elitea-ng/elitea-platform/issues/3480) (closed, fixed; no longer reproduces on 2026-12-22) |
| ELITEA-2001 | Generation failure shows an error and allows a retry (steps 3–4) | WORKS | SAME | The error is shown in the dialog, the prompt stays, **Generate** works again, and the old error is gone below the new draft. The failure is simulated with a mocked 503 | [#3481](https://github.com/elitea-ng/elitea-platform/issues/3481) (closed, fixed; no longer reproduces on 2026-12-22) |
| ELITEA-2611 | Edit with AI: happy path, navigation, errors (steps 7–8) | WORKS | SAME | The review proposes the new rule and the marker; **Apply**, **Save** and a reload keep the edit. Not run: per-change checkboxes, closing without Apply, errors | none |
| ELITEA-2613 | Edit with AI: skill permissions (step 7) | WORKS | SAME | The button is shown to the owner and the dialog opens. Not run: roles Editor and Viewer, the 50 000-character limit | none |
| ELITEA-5252 | AI-assist structured output, skill Edit with AI (steps 4, 7) | WORKS | SAME | Name, Description and Instructions come back filled and the review shows the updated Instructions. Not run: that the review has no front matter, repeats per model | none |

#### J8 — Extra features in NG and notes (not defects)
- NG has no **Create Skill** button in the "Generate skill with AI" dialog: **Use draft** closes it and the skill is saved on the page. Dev creates the skill from the dialog. This comes from the code and was not asserted in the run.
- NG has no **Back to prompt** and no per-change checkboxes in Edit with AI (**Apply** takes the whole proposal). Known from the code, not asserted in the run.
- The failed generation is a mocked 503, so the run records one server error on purpose.
- The 2026-12-21 run of this journey stopped at the last step because of a spec problem, not a defect. The 2026-12-22 run passes all 22 checks.
