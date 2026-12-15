# UJ-CHAT-012 — Make an image and a file in chat: latest run

**KNOWN** · run `12150120` · published 2026-12-14 21:35 UTC · marara-h · round · demo.elitea.ai 19 · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-012](../../journeys/chat/UJ-CHAT-012-image-and-file-in-chat.md) · spec: [UJ-CHAT-012-image-and-file-in-chat.js](../../specs/chat/journeys/UJ-CHAT-012-image-and-file-in-chat.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-012.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D36** reproduced · **D37** reproduced

## Step 0 ✔ Setup: agent QA5-Painter-<run> with Image creation on (API); markers carry the run stamp

- ℹ agent → {"id": "106", "name": "QA5-Painter-12150120"}
- ℹ markers → {"MARK": "Ref: QA5-C12-12150120", "MARKA": "Ref: QA5-C12A-12150120", "MARKD": "Ref: QA5-C12D-12150120", "MARKX": "Ref: QA5-C12X-12150120", "MARKF": "Ref: QA5-C12F-12150120", "MARKM1": "Ref: QA5-C12M1-12150120", "MARKM2": "Ref: QA5-C12M2-12150120"}

![UJ-CHAT-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-0.png)

## Step 1 ✘ New chat → + → Modules: Image creation and Data Analysis are listed; Image creation is on

- ℹ Image creation row → {"text": "Image creation", "checked": false, "disabled": false}
- ℹ Data Analysis row → {"text": "Data Analysis", "checked": false, "disabled": false}
- ✔ Modules lists Image creation and Data Analysis → "Image creation | Data Analysis"
- ℹ runtime_capabilities.internal_tools → {"attachments": true, "data_analysis": true, "image_generation": false, "internal_mcp": false, "lazy_tools_mode": true, "planner": true, "project_context_builder": true, "pyodide": false, "skills_builder": true, "subagents": true, "swarm": false}
- ✘ Image creation is on and the deployment can run it (old app: on, generates images) `[D36]` → "checked=true disabled=false worker image_generation=false · \"Image creation\""
- ℹ when the deployment cannot run it, the row is disabled with a reason (#3362 fix) → {"disabled": false, "text": "Image creation"}

![UJ-CHAT-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-1.png)
![UJ-CHAT-012-1-modules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-1-modules.png)

## Step 2 ✘ Send the image prompt: the reply shows the generated image inline and the marker

- ℹ chat → "170"
- ✔ the reply carries the marker → " less than a minute ago Elitea Goal: Generate one 1024x1024 image of a red lighthouse on a green hill in a flat cartoon style, then provide the required reference line. · Done when: 2 checks Some tool"
- ✘ the reply shows the generated image (old app: a 1024x1024 PNG thumbnail under the reply, chip "ImageGen: generate_image") `[D36]` → "[] · notice: Some tools were not available in this reply Built-in capability image_generation: this built-in capability is not available on this worker yet, so it was turned off for this agent. · reply:  less than a minute ago Elitea Goal: Generate one 1024x1024 image of a red lighthouse on a green
- ✘ no "tools were not available" notice under the reply `[D36]` → "Some tools were not available in this reply Built-in capability image_generation: this built-in capability is not available on this worker yet, so it was turned off for this agent."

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
- ✘ the chat's folder lists a .png image (old app: attachments/<chat uuid>/image_<stamp>.png) `[D36]` → "(no folder 2631d77a…)"

![UJ-CHAT-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-5.png)
![UJ-CHAT-012-5-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-5-bucket.png)

## Step 6 ✘ Agent: add QA5-Painter-<run> to a new chat and ask for an image: the image and the agent's marker

- ✔ the agent answers with its marker → "\n4 minutes ago\nQA5-Painter-12150120\nGoal: 生成一张蓝色水面上的黄色帆船图片，采用扁平卡通风格。 · Done when: 1 check\nSome tools were not available in this reply\n\nBuilt-in capability image"
- ✘ the agent's reply shows the generated image (old app: yellow_sailboat_<stamp>.png inline) `[D36]` → "[] · notice: Some tools were not available in this reply Built-in capability image_generation: this built-in capability is not available on this worker yet, so it was turned off for this agent."

![UJ-CHAT-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-6.png)
![UJ-CHAT-012-6-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-6-agent.png)

## Step 7 ✘ Delete the image from the chat (Also delete from attachment storage left off): it is gone, also after a reload

- ✘ a confirm names the file and offers "Also delete from attachment storage" (old app: "Delete confirmation") `[D36]` → "(no image to delete)"
- ✘ after Delete and a reload the image is gone and the reply text stays `[D36]` → "img=false gone=false"

![UJ-CHAT-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-7.png)
![UJ-CHAT-012-7-deleted.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-7-deleted.png)

## Step 8 ✔ Data Analysis: new chat, module on, attach a CSV and ask for a table and a bar chart PNG

- ✔ Data Analysis is on → "{\"text\":\"Data Analysis\",\"checked\":true,\"disabled\":false}"
- ✔ the reply holds a table East 150, North 120, South 80, West 50 in that order (old app: same table + "Download as xlsx") → "Region Total Sales East 150 North 120 South 80 West 50"
- ✔ the chart is offered as a PNG file (link or image) in the reply (old app: an image whose address is internal, so it does not load) → "{\"links\":[\"total_sales_by_region.png -> https://demo.elitea.ai/api/v2/artifacts/artifact/default/19/chat-attachments/93f72267-190f-4080-9b1c-c080de7339e4/total_\"],\"imgs\":[]}"

![UJ-CHAT-012-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-8.png)
![UJ-CHAT-012-8-analysis.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-8-analysis.png)

## Step 9 ✘ An image from another site in an answer shows as a link, not loaded (NG docs "Images in answers")

- ℹ platform settings: markdown_image_mode (absent → open) → "(absent)"
- ℹ old app: the <img> is kept, the image does not load (alt text shown), no link → "old/j12-12.png"
- ✘ the external image is not loaded; a link labelled "qa5 external cat" opens it instead `[D37]` → "loaded=1 links=[]"

![UJ-CHAT-012-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-9.png)
![UJ-CHAT-012-9-external.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-9-external.png)

## Step 10 ✔ Back in the image chat: switch the model twice, each follow-up about the image is answered with no error

- ℹ models → {"before": "GPT-5.6-Terra", "offered": ["Claude Haiku 5.5", "GPT-5.6-Terra", "GPT-6-Luna", "GPT-6.1-Sol"], "picked": ["Claude Haiku 5.5", "GPT-6-Luna"]}
- ℹ follow-ups → [{"model": "Claude Haiku 5.5", "ok": true, "reply": "The dominant colors are sky blue and several shades of green from the layered hills, with the red lighthouse as the main accent. Ref: QA5-C12M1-12150120", "err": false}, {"model": "GPT-6-Luna", "ok": true, "reply": "Lighthouse Ref: QA5-C12M2-12150
- ✔ two other models were offered and picked → "[\"Claude Haiku 5.5\",\"GPT-6-Luna\"]"
- ✔ the follow-up after model 1 is answered with its marker → "Claude Haiku 5.5: The dominant colors are sky blue and several shades of green from the layered hills, with the red lighthouse as the main accent. Ref: QA5-C12M1-12150120"
- ✔ the follow-up after model 2 is answered with its marker → "GPT-6-Luna: Lighthouse Ref: QA5-C12M2-12150120"
- ✔ no error in either reply after the switches → "false,false"

![UJ-CHAT-012-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-10.png)
![UJ-CHAT-012-10-model1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-10-model1.png)
![UJ-CHAT-012-10-model2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-10-model2.png)

