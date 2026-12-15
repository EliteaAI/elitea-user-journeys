# UJ-AGENT-010 — Let the agent work on my files: switch attachments on, get an answer about the file, regenerate, switch off: latest run

**KNOWN** · run `12110007` · published 2026-12-10 21:40 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-AGENT-010](../../journeys/agent/UJ-AGENT-010-attachments.md) · spec: [UJ-AGENT-010-attachments.js](../../specs/agent/journeys/UJ-AGENT-010-attachments.js) · report: [2026-12-11-AksanaBakovets.md](../../reports/agent/2026-12-11-AksanaBakovets.md) · [history](../../history/agent/UJ-AGENT-010.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D15** reproduced

## Step 0 ✔ Seed agent QA5-files with attachments off (API)

- ✔ fixture agent exists → "QA5-files-12110007"

![UJ-AGENT-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-0.png)

## Step 1 ✘ Agent chat with attachments off: the attach control is disabled

- ✔ the Attachments switch is off → "unchecked"
- ✘ the attach control is disabled or absent `[D15]` → "attach button disabled=false"

![UJ-AGENT-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-1.png)
![UJ-AGENT-010-1-attach.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-1-attach.png)

## Step 2 ✔ Switch Attachments ON → Save → reload: the switch is still ON

- ✔ the Attachments switch is still ON after reload → "checked"

![UJ-AGENT-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-2.png)
![UJ-AGENT-010-2-switch-on.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-2-switch-on.png)

## Step 3 ✔ In agent chat attach qa5_target.py: a file chip appears, no error

- ✔ the attach control is enabled → "enabled"
- ✔ the file chip shows qa5_target.py → "qa5_target.py"
- ✔ no error text is shown → "no error text"

![UJ-AGENT-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-3.png)
![UJ-AGENT-010-3-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-3-chip.png)

## Step 4 ✔ Ask to summarize the code, name its class and function → reply names both

- ✔ reply names the class Qa5MarkerParser → "a checksum helper.\n\nClass: Qa5MarkerParser\n\nFunction: parse(self, line)\nIt removes leading and trailing whitespace from a provided log line using line.strip().\n\nFunction: qa5_checksum(data: bytes) -> int\n\nIt sums all byte values in data and returns the result modulo 256, producing an 8-bit
- ✔ reply names the function qa5_checksum → "a checksum helper.\n\nClass: Qa5MarkerParser\n\nFunction: parse(self, line)\nIt removes leading and trailing whitespace from a provided log line using line.strip().\n\nFunction: qa5_checksum(data: bytes) -> int\n\nIt sums all byte values in data and returns the result modulo 256, producing an 8-bit

![UJ-AGENT-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-4.png)
![UJ-AGENT-010-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-4-reply.png)

## Step 5 ✔ Regenerate the reply: the new reply still names the class from the file

- ℹ regenerate control found in message → true
- ✔ the regenerated reply still names the class → " code defines:\n\nClass: Qa5MarkerParser\n\nFunction: parse(self, line)\nIt removes leading and trailing whitespace from a log-marker line using line.strip().\n\nFunction: qa5_checksum(data: bytes) -> int\n\nIt computes a simple checksum by summing all byte values in data and returning the result m
- ℹ reply changed by regenerate → true

![UJ-AGENT-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-5.png)
![UJ-AGENT-010-5-regenerated.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-5-regenerated.png)

## Step 6 ✘ Attachments OFF → Save → chat: the file cannot be attached

- ✔ the Attachments switch is off after reload → "unchecked"
- ✘ the attach control is disabled `[D15]` → "disabled=false"
- ✘ the dropped file is not attached `[D15]` → "chip shown=true"

![UJ-AGENT-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-6.png)
![UJ-AGENT-010-6-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-6-off.png)

