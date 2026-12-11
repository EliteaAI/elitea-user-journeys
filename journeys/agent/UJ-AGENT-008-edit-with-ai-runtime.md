---
id: "UJ-AGENT-008"
title: "Improve with AI: let AI rewrite the instructions, keep what you want, see every runtime follow the saved text"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J8"
spec: "specs/agent/journeys/UJ-AGENT-008-edit-with-ai-runtime.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2753, 2755, 2756, 3950, 2758, 4722, 4726"
written: "2026-12-10 AksanaBakovets"
report: "reports/agent/2026-12-10-AksanaBakovets.md"
---

# UJ-AGENT-008 — Improve with AI: let AI rewrite the instructions, keep what you want, see every runtime follow the saved text

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Improve with AI: keep only the suggestions you want, every runtime follows the saved text |
| Old app path | Instructions → **Edit with AI** → Generate Draft → wizard General / Instructions / Summary → Save |
| Old TMS / auto cases | ELITEA-2753, 2755, 2756, 3950, 2758, 4722, 4726 |
| NG app equivalent | `ai-edit-instructions-button` → `AiEditReviewForm` |
| Spec | [`UJ-AGENT-008-edit-with-ai-runtime.js`](../../specs/agent/journeys/UJ-AGENT-008-edit-with-ai-runtime.js) · `./run.sh UJ-AGENT-008` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-008 evidence](../../evidence/agent/UJ-AGENT-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

the test chat, a normal chat and the pipeline all start with MANGO ([j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-1.png) … [j8-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-8.png)).
Goal (user words): *"I ask AI to improve my agent, keep only the suggestions I want, save, and from then on the agent
answers by the new rules in its test chat, in a normal chat and inside a pipeline."*

| Step | Action (UI) | Old app — observed (dev.elitea.ai 761) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): `QA5-aiedit-<run>` ("Always start your answer with the word PINEAPPLE. Ref: AIE-1"), pipeline `QA5-aiedit-pipe-<run>` with one agent node on it | 39 + pipeline 44 (relation 201) | fixtures exist | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-0.png) |
| 1 | Open the agent | Instructions in **Preview mode** (pressed), rendered ([j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-1.png)) | Instructions shown rendered | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-1.png) |
| 2 | **Edit with AI** → "Change the instructions so the answer starts with the word MANGO instead of PINEAPPLE, keep the Ref line. Also write a new short description." → **Generate Draft** | dialog "Edit with AI", **Generate Draft** disabled until text is typed; ~50 s later step **1. General**: CURRENT vs SUGGESTED, per field "Apply changes" checkbox (ticked), "N characters left" ([j8-2a.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-2a.png), [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-2.png)) | a review form with proposed Instructions and Description | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-2.png) |
| 3 | Untick Description → Next → **2. Instructions** (keep) → Next → **3. Summary** | Summary: Name QA5-aiedit, Description **unchanged**, Instructions "Always start your answer with the word MANGO. Ref: AIE-1"; buttons **Save** / **Save as Version** ([j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-3.png)) | Instructions show MANGO; Description unchanged | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-3.png) |
| 4 | Cancel path: Close the wizard before saving | closes with no prompt; Instructions still PINEAPPLE ([j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-4.png)) | nothing changes | [j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-4.png) |
| 5 | Repeat 2–3 → **Save** → reload | Instructions "…the word MANGO.", Description still "QA5 agent for Edit with AI" ([j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-5.png)) | MANGO after reload; Description unchanged | [j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-5.png) |
| 6 | Test Agent: "Hello" | "MANGO Hello! How can I help you today?" ([j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-6.png)) | reply starts with "MANGO" | [j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-6.png) |
| 7 | New chat with the agent as participant: "Hello" | "MANGO Hello! …" ([j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-7.png), chat 69) | reply starts with "MANGO" | [j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-7.png) |
| 8 | Run the pipeline with "Hello" | "MANGO Hello! …" ([j8-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j8-8.png), chat 70) | the run output starts with "MANGO" | [j8-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-008-8.png) |

Docs vs observed: the old Summary step saves directly (**Save** / **Save as Version**) — there's no separate "apply"
before the editor's Save (TMS 2756 step 6 "finalize/apply button"). Steps 7–8 were driven over the API in the walk
(conversation + participant + message) and the replies read in the old chat UI.
Control run: edit the instructions by hand to KIWI and save; if every runtime says KIWI but the AI path didn't take, the
defect is in Edit with AI.
Fixtures (new app, retest run `12100910`, demo 18): agent `QA5-aiedit-12100910` 222 (version 239), pipeline `qa5-aiedit-pipe-12100910` 223 (version 240), chat 95. Verdict `PASS` (earlier `12100012` PASS: agent 208, pipeline 209).
