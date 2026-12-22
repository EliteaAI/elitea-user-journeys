// UJ-SKILL-019 — Start chats from a template with a skill · journey doc journeys/skill/UJ-SKILL-019-chat-template.md · run: ./run.sh UJ-SKILL-019
// SPEC j19-skill-chat-template — Start chats from a template with a skill (project Chat templates, Skills tab)
// Journey:  JOURNEYS.md J19 (UJ-SKILL-019) · feature skills · written 2026-12-21 by maryna-apanasik
// Repro:    ./run.sh 19           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 19
// Needs:    nothing (no fixtures: the feature is looked for, not used)
// Fixtures: none
// Known:    D1 steps 1, 2, 3 (Chat templates do not exist in NG: no section in Settings > General, no template control
//           in a new chat, API answers 404). Asserted as dev behaves; KNOWN while NG lacks it.
// Evidence: evidence/j19-<VERDICT>.webm · evidence/j19-<step>.png · evidence/j19.json

var L = {
  generalMark: () => page.getByText('AI CONFIGURATIONS', { exact: false }),
  templatesTitle: () => page.getByText('Chat templates', { exact: true }),
  addTemplate: () => page.getByRole('button', { name: /^\+?\s*Template$/ }),
  newChatInput: () => page.getByTestId('chat-message-input'),
  anyTemplateText: () => page.getByText(/chat template/i),
};
if (typeof loc !== 'function') { var loc = (key, ...args) => L[key](...args); }

await step(1, 'Open Settings > General and look for Chat templates', async () => {
  await openApp('settings/project-general', loc('generalMark'));
  await expect('control: the General page loaded (AI configurations section is visible)', await loc('generalMark').first().isVisible(), page.url());
  await shot('1-general');
  const has = await loc('templatesTitle').first().isVisible().catch(() => false);
  await expect('a "Chat templates" section is in Settings > General', has, has ? 'visible' : 'no such section', { defect: 'D1' });
  const add = await loc('addTemplate').first().isVisible().catch(() => false);
  await expect('a "+ Template" button is offered', add, add ? 'visible' : 'no such button', { defect: 'D1' });
});

await step(2, 'Open a new chat and look for a template-applied participant', async () => {
  await newChat();
  await shot('2-new-chat');
  const txt = await page.locator('body').innerText();
  await expect('control: the new chat composer is there', await loc('newChatInput').first().isVisible(), page.url());
  const mention = /chat template/i.test(txt);
  await expect('the new chat mentions or applies a chat template', mention, mention ? 'found' : 'no template text on the page', { defect: 'D1' });
});

await step(3, 'Ask the API for the project chat templates', async () => {
  const r = await api('GET', `/elitea_core/chat_templates/prompt_lib/${PID}/templates`);
  info('GET chat_templates status', r.status);
  await expect('the chat templates endpoint answers 200', r.status === 200, `HTTP ${r.status}`, { defect: 'D1' });
});
