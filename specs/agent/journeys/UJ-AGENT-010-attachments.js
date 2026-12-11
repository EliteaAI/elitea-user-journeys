// UJ-AGENT-010 — Let the agent work on my files: switch attachments on, get an answer about the file, regenerate, switch off · journey doc journeys/agent/UJ-AGENT-010-attachments.md · run: ./run.sh UJ-AGENT-010
// SPEC j10-attachments — UJ-AGENT-010: switch Attachments on, get an answer about the attached file, regenerate, switch off
// Journey:  JOURNEYS-PLAN-NEXT5.md J10 (UJ-AGENT-010) · feature agents · written 2026-12-10 by AksanaBakovets
// Repro:    ./run.sh 10           (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18) with a chat model (GPT-5.6-Terra); the owner may edit agent tools
// Fixtures: step 0 over the API, fresh() name QA5-files-<run> (no internal tools = attachments off); the file
//           qa5_target.py is attached from a buffer inside the spec (class Qa5MarkerParser, function qa5_checksum)
// New UI:   Attachments is a switch in the agent Tools panel (internal-tool-attachments), not a "+ Modules" dropdown
//           (parity difference). Chat attach button = button[aria-label="attach files"] inside agent-test-chat.
// Known:    D15 — with Attachments OFF the attach button stays enabled (steps 1 and 6), and in step 6 the file still
//           becomes a chip (run 3: "chip shown=true" with the switch off, screenshot j10-6-off.png). The step-6 drop
//           is a real drag-and-drop onto the composer (the path a user can take), not a write into the hidden input.
//           Run 1's "not attached" came from a setInputFiles call that was swallowed by .catch(): not evidence.
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png · evidence/j10.json

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const NAME = fresh('QA5-files');
const FILE = 'qa5_target.py';
const FILE_TEXT = [
  '"""QA5 attachment target."""',
  'class Qa5MarkerParser:',
  '    """Parses marker lines from a log."""',
  '    def parse(self, line):',
  '        return line.strip()',
  '',
  '',
  'def qa5_checksum(data: bytes) -> int:',
  '    return sum(data) % 256',
  '',
].join('\n');
const CLASS = 'Qa5MarkerParser', FUNC = 'qa5_checksum';
let agent;

const chat = () => page.getByTestId('agent-test-chat');
const composerIn = () => chat().getByTestId('chat-message-input').first();
const attachBtn = () => chat().locator('button[aria-label="attach files"]').first();
const switchRow = () => page.getByTestId('internal-tool-attachments');
const switchInput = () => switchRow().locator('input').first();
const saveBtn = () => page.getByTestId('agent-save-button');
const fileInput = () => chat().locator('input[type="file"]').first();

async function openEditor() {
  // Editing the switch leaves the editor dirty; the next full reload raises a beforeunload prompt, which blocked run 2.
  await page.evaluate(() => { window.onbeforeunload = null; }).catch(() => {});
  await openApp(`agents/all/${agent.id}`, chat());
  await chat().waitFor({ timeout: 30000 });
}
async function setAttachments(on) {
  const cur = await switchInput().isChecked();
  if (cur !== on) await switchRow().locator('input').first().click({ force: true });
  await wait(500);
  await saveBtn().click();
  await poll(() => saveBtn().isDisabled().catch(() => true), Boolean, 20000, 500);
  await wait(1500);
}
async function attachFile() {
  await fileInput().setInputFiles({ name: FILE, mimeType: 'text/x-python', buffer: Buffer.from(FILE_TEXT) });
  await chat().getByText(FILE, { exact: false }).first().waitFor({ timeout: 20000 });
}

// ---- step 0 ---------------------------------------------------------------------------------------------------
await step(0, 'Seed agent QA5-files with attachments off (API)', async () => {
  agent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 attachments journey', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions:
        'When the user attaches a code file, summarize what it does and name its class and its function exactly as written.' }] } });
  await note('fixtures', fixtures);
  await expect('fixture agent exists', !!agent?.id, NAME);
});

// ---- step 1 ---------------------------------------------------------------------------------------------------
await step(1, 'Agent chat with attachments off: the attach control is disabled', async () => {
  await openEditor();
  await expect('the Attachments switch is off', !(await switchInput().isChecked()), 'unchecked');
  const dis = await attachBtn().isDisabled().catch(() => null);
  await shot('1-attach', chat());
  await expect('the attach control is disabled or absent', dis !== false, `attach button disabled=${dis}`, { defect: 'D15' });
});

// ---- step 2 ---------------------------------------------------------------------------------------------------
await step(2, 'Switch Attachments ON → Save → reload: the switch is still ON', async () => {
  await openEditor();
  await setAttachments(true);
  await openEditor();
  await expect('the Attachments switch is still ON after reload', await switchInput().isChecked(), 'checked');
  await shot('2-switch-on', switchRow());
});

// ---- step 3 ---------------------------------------------------------------------------------------------------
await step(3, 'In agent chat attach qa5_target.py: a file chip appears, no error', async () => {
  await expect('the attach control is enabled', await attachBtn().isEnabled().catch(() => false), 'enabled');
  await attachFile();
  const text = await chat().innerText();
  await shot('3-chip', chat());
  await expect('the file chip shows qa5_target.py', text.includes(FILE), FILE);
  await expect('no error text is shown', (await pageText(/error|failed|not allowed/i)) === 0, 'no error text');
});

// ---- step 4 ---------------------------------------------------------------------------------------------------
await step(4, 'Ask to summarize the code, name its class and function → reply names both', async () => {
  await composerIn().click();
  await composerIn().fill('Summarize what this code does, name its class and function.');
  await composerIn().press('Enter');
  const r = await waitReply(new RegExp(CLASS), 150000);
  await shot('4-reply', await lastMessage());
  await expect(`reply names the class ${CLASS}`, r.text.includes(CLASS), r.text.slice(-300));
  await expect(`reply names the function ${FUNC}`, r.text.includes(FUNC), r.text.slice(-300));
});

// ---- step 5 ---------------------------------------------------------------------------------------------------
await step(5, 'Regenerate the reply: the new reply still names the class from the file', async () => {
  const before = await lastReply();
  const regen = (await lastMessage()).getByRole('button', { name: /regenerate/i }).first();
  const regenVisible = await regen.isVisible().catch(() => false);
  info('regenerate control found in message', regenVisible);
  if (regenVisible) await regen.click();
  else await iconBtn('Regenerate').click().catch(() => {});
  await poll(() => stopBtn().isVisible().catch(() => false), Boolean, 10000, 300);
  const r = await waitReply(new RegExp(CLASS), 150000);
  await shot('5-regenerated', await lastMessage());
  await expect('the regenerated reply still names the class', r.text.includes(CLASS), r.text.slice(-300));
  info('reply changed by regenerate', r.text !== before.text);
});

// ---- step 6 ---------------------------------------------------------------------------------------------------
await step(6, 'Attachments OFF → Save → chat: the file cannot be attached', async () => {
  await openEditor();
  await setAttachments(false);
  await openEditor();
  await expect('the Attachments switch is off after reload', !(await switchInput().isChecked()), 'unchecked');
  const dis = await attachBtn().isDisabled().catch(() => null);
  // Drag the file onto the composer, as a user would. A failed drop is recorded, not swallowed.
  const dropErr = await page.evaluate(([name, text]) => {
    try {
      const dt = new DataTransfer();
      dt.items.add(new File([text], name, { type: 'text/x-python' }));
      const target = document.querySelector('[data-testid="agent-test-chat"] [data-testid="chat-input"]') || document.querySelector('[data-testid="agent-test-chat"]');
      for (const type of ['dragenter', 'dragover', 'drop']) target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt }));
      return null;
    } catch (e) { return String(e.message || e); }
  }, [FILE, FILE_TEXT]);
  if (dropErr) info('drop error', dropErr);
  await wait(1500);
  const chipShown = (await chat().innerText().catch(() => '')).includes(FILE);
  await shot('6-off', chat());
  await expect('the attach control is disabled', dis !== false, `disabled=${dis}`, { defect: 'D15' });
  await expect('the dropped file is not attached', !chipShown, `chip shown=${chipShown}`, { defect: 'D15' });
});
