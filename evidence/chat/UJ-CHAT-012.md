# UJ-CHAT-012 — Make an image and a file in chat: latest run

**KNOWN** · run `12211104` · published 2026-12-21 07:19 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-012](../../journeys/chat/UJ-CHAT-012-image-and-file-in-chat.md) · spec: [UJ-CHAT-012-image-and-file-in-chat.js](../../specs/chat/journeys/UJ-CHAT-012-image-and-file-in-chat.js) · report: [2026-12-21-0719-marara-h-rerun.md](../../reports/chat/2026-12-21-0719-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-012.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-012-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D36** reproduced · **D37** not reproduced

## Step 0 ✔ Setup: agent QA5-Painter-<run> with Image creation on (API); markers carry the run stamp

- ℹ agent → {"id": "258", "name": "QA5-Painter-12211104"}
- ℹ markers → {"MARK": "Ref: QA5-C12-12211104", "MARKA": "Ref: QA5-C12A-12211104", "MARKD": "Ref: QA5-C12D-12211104", "MARKX": "Ref: QA5-C12X-12211104", "MARKF": "Ref: QA5-C12F-12211104", "MARKM1": "Ref: QA5-C12M1-12211104", "MARKM2": "Ref: QA5-C12M2-12211104"}

![UJ-CHAT-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-0.png)

## Step 1 ✘ New chat → turn To completion off → + → Modules: Image creation and Data Analysis are listed; Image creation is on

- ℹ To completion → "was on, turned off → aria-pressed=false"
- ✔ To completion is turned off in the new chat → "aria-pressed=false"
- ℹ Image creation row → {"text": "Image creation No image model is configured for this deployment", "checked": false, "disabled": true}
- ℹ Data Analysis row → {"text": "Data Analysis", "checked": true, "disabled": false}
- ✔ Modules lists Image creation and Data Analysis → "Image creation No image model is configured for this deployment | Data Analysis"
- ℹ runtime_capabilities.internal_tools → {"attachments": true, "data_analysis": true, "image_generation": false, "internal_mcp": true, "lazy_tools_mode": true, "planner": true, "project_context_builder": true, "pyodide": false, "skills_builder": true, "subagents": true, "swarm": false}
- ✘ Image creation is on and the deployment can run it (old app: on, generates images) `[D36]` → "checked=false disabled=true worker image_generation=false · \"Image creation No image model is configured for this deployment\""
- ℹ when the deployment cannot run it, the row is disabled with a reason (#3362 fix) → {"disabled": true, "text": "Image creation No image model is configured for this deployment"}

![UJ-CHAT-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-1.png)
![UJ-CHAT-012-1-modules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-1-modules.png)

## Step 2 ✘ Send the image prompt: the reply shows the generated image inline and the marker

- ℹ To completion → "off → aria-pressed=false"
- ✔ To completion is off before the send → "aria-pressed=false"
- ℹ chat → "355"
- ✔ the reply carries the marker → " less than a minute ago Elitea Worked for <1s I can’t generate an image in this workspace because no image-generation capability is available. Ref: QA5-C12-12211104 less than a minute ago GPT-5.6-"
- ✘ the reply shows the generated image (old app: a 1024x1024 PNG thumbnail under the reply, chip "ImageGen: generate_image") `[D36]` → "[] · reply:  less than a minute ago Elitea Worked for <1s I can’t generate an image in this workspace because no image-generation capability is available. Ref: QA5-C12-12211104 less than a minute ago GPT-5.6-"
- ✔ no "tools were not available" notice under the reply `[D36]` → "(none)"

![UJ-CHAT-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-2.png)
![UJ-CHAT-012-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-2-reply.png)

## Step 3 ✘ Click the image: it opens full size with its file name, Download and Delete

- ✘ a full-size view opens with the image file name (old app: modal "image_<stamp>.png" with Download, Delete, Close) `[D36]` → "(no image in the reply)"

![UJ-CHAT-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-3.png)
![UJ-CHAT-012-3-full.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-3-full.png)

## Step 4 ✘ Download the image: a PNG file is saved

- ✘ the image downloads as a .png (old app: image_<stamp>.png, 1024x1024) `[D36]` → "(no download)"

![UJ-CHAT-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-4.png)
![UJ-CHAT-012-4-download.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-4-download.png)

## Step 5 ✘ Artifacts: the chat's folder in the attachments bucket holds the image

- ℹ bucket name: NG app vs old app / NG docs → {"app": "chat-attachments", "old": "attachments", "docs": "attachments"}
- ✘ the chat's folder lists a .png image (old app: attachments/<chat uuid>/image_<stamp>.png) `[D36]` → "(no folder ea888bce…)"

![UJ-CHAT-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-5.png)
![UJ-CHAT-012-5-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-5-bucket.png)

## Step 6 ✘ Agent: add QA5-Painter-<run> to a new chat, To completion off, and ask for an image: the image and the agent's marker

- ℹ To completion → "was on, turned off → aria-pressed=false"
- ✔ To completion is off in the agent chat before the send → "aria-pressed=false"
- ✔ the agent answers with its marker → "\n4 minutes ago\nQA5-Painter-12211104\nWorked for <1s\nSome tools were not available in this reply\n\nBuilt-in capability image_generation: this built-in capability i"
- ✘ the agent's reply shows the generated image (old app: yellow_sailboat_<stamp>.png inline) `[D36]` → "[] · notice: Some tools were not available in this reply Built-in capability image_generation: this built-in capability is not available on this worker yet, so it was turned off for this agent."

![UJ-CHAT-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-6.png)
![UJ-CHAT-012-6-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-6-agent.png)

## Step 7 ✘ Delete the image from the chat (Also delete from attachment storage left off): it is gone, also after a reload

- ✘ a confirm names the file and offers "Also delete from attachment storage" (old app: "Delete confirmation") `[D36]` → "(no image to delete)"
- ✘ after Delete and a reload the image is gone and the reply text stays `[D36]` → "img=false gone=false"

![UJ-CHAT-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-7.png)
![UJ-CHAT-012-7-deleted.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-7-deleted.png)

## Step 8 ✔ Data Analysis: new chat, To completion off, module on, attach a CSV and ask for a table and a bar chart PNG

- ℹ To completion → "was on, turned off → aria-pressed=false"
- ✔ To completion is off in the analysis chat before the send → "aria-pressed=false"
- ✔ Data Analysis is on → "{\"text\":\"Data Analysis\",\"checked\":true,\"disabled\":false}"
- ✔ the reply holds a table East 150, North 120, South 80, West 50 in that order (old app: same table + "Download as xlsx") → "Region Total sales East 150 North 120 South 80 West 50"
- ✔ the chart is offered as a PNG file (link or image) in the reply (old app: an image whose address is internal, so it does not load) → "{\"links\":[\"total_sales_by_region.png -> https://demo.elitea.ai/api/v2/artifacts/artifact/default/19/chat-attachments/fe9f6498-0355-41a0-95f7-f41d1f0fb72c/total_\"],\"imgs\":[{\"alt\":\"Total Sales by Region\",\"src\":\"https://demo.elitea.ai/api/v2/a"

![UJ-CHAT-012-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-8.png)
![UJ-CHAT-012-8-analysis.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-8-analysis.png)

## Step 9 ✔ New chat, To completion off: an image from another site in an answer shows as a link, not loaded (NG docs "Images in answers")

- ℹ To completion → "was on, turned off → aria-pressed=false"
- ✔ To completion is off in the new chat before the send → "aria-pressed=false"
- ℹ platform settings: markdown_image_mode (absent → open) → "allowlist"
- ℹ old app: the <img> is kept, the image does not load (alt text shown), no link → "old/j12-12.png"
- ✔ the external image is not loaded; a link labelled "qa5 external cat" opens it instead `[D37]` → "loaded=0 links=[\"qa5 external cat -> https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg\"]"

![UJ-CHAT-012-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-9.png)
![UJ-CHAT-012-9-external.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-9-external.png)

## Step 10 ✔ Back in the image chat (To completion off again after the reopen): switch the model twice, each follow-up about the image is answered with no error

- ℹ To completion → "was on, turned off → aria-pressed=false"
- ✔ To completion is off in the reopened image chat before the follow-up → "aria-pressed=false"
- ℹ models → {"before": "GPT-5.6-Terra", "offered": ["Claude Haiku 5.5", "GPT-5.6-Terra", "GPT-6-Luna", "GPT-6.1-Sol"], "picked": ["Claude Haiku 5.5", "GPT-6-Luna"]}
- ℹ To completion before follow-up 1 → "off → aria-pressed=false"
- ℹ To completion before follow-up 2 → "off → aria-pressed=false"
- ℹ follow-ups → [{"rtcOff": true, "model": "Claude Haiku 5.5", "ok": true, "reply": "There is no image to analyze, since none was generated; the colors in the request were red for the lighthouse and green for the hill. Ref: QA5-C12M1-12211104", "err": false}, {"rtcOff": true, "model": "GPT-6-Luna", "ok": true, "rep
- ✔ two other models were offered and picked → "[\"Claude Haiku 5.5\",\"GPT-6-Luna\"]"
- ✔ the follow-up after model 1 is answered with its marker → "Claude Haiku 5.5: There is no image to analyze, since none was generated; the colors in the request were red for the lighthouse and green for the hill. Ref: QA5-C12M1-12211104"
- ✔ the follow-up after model 2 is answered with its marker → "GPT-6-Luna: Lighthouse Ref: QA5-C12M2-12211104"
- ✔ To completion stayed off for both follow-ups after the model switches → "[true,true]"
- ✔ no error in either reply after the switches → "false,false"

![UJ-CHAT-012-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-10.png)
![UJ-CHAT-012-10-model1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-10-model1.png)
![UJ-CHAT-012-10-model2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-10-model2.png)

