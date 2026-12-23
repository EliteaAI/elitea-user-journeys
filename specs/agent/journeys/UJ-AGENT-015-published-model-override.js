// UJ-AGENT-015 — Run a published agent on my own model without changing it for anyone else · journey doc journeys/agent/UJ-AGENT-015-published-model-override.md · run: ./run.sh UJ-AGENT-015
// SPEC j15-published-model-override — UJ-AGENT-015: run a published agent on my own model without changing it for anyone else
// Journey:  JOURNEYS.md J15 (UJ-AGENT-015) · feature agents · written 2026-12-11 by AksanaBakovets
// Repro:    ./run.sh 15           (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18) with models Claude Haiku 5.5 and GPT-6-Luna; a team project SECOND_PID (demo 23) the user can
//           open; publishing not blocked (admin guardrail agent_publishing).
// Fixtures: step 0 over the API (agent QA5-ovr-<run> on Claude Haiku 5.5, one starter, instructions say to start with OVR-1),
//           then PUBLISHED through the UI wizard (⋮ → Publish, as in J4/J9).
// Known:    D19 — the model picked in the chat is not sent for an agent turn (useChatBoxSend.helpers.ts:239-242, 318-326 omit llm_settings
//           for application turns), so replies come from the owner's model; asserted at steps 3, 4, 5 as 'reply is not the owner model'.
//           Starters: the new chat shows none (same as J13 D1), tagged D16-like on step 4; chat-agent-editor-llm-settings-button is absent for a catalog agent.
// Evidence: evidence/j15-<VERDICT>.webm · evidence/j15-<step>.png · evidence/j15.json
page.on('dialog', d => { d.accept().catch(() => {}); });

const SECOND_PID = '21';   // QA Team; 23 not accessible to every QA (rerun 2026-12-21)
const MODEL_A = 'Claude Haiku 5.5', MODEL_B = 'GPT-6-Luna';
const STARTER = `Which model are you? ${RUN}`;
const INSTR = 'You are a QA assistant used to check which model answers. Start each reply with OVR-1 and then state your model name in one short sentence. Keep every answer under thirty words.';
const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const dlg = () => page.getByTestId('publish-version-dialog');
const cont = () => dlg().getByRole('button', { name: /^(Continue|Publish)$/ }).last();
let bot;

// Catalog → card → Try in chat (the new app's "Start Chat"). Waits for the composer.
// keepProject: navigate without openApp's ensureProject(), which would reset the storage project back to PID.
async function startChatFromCatalog(keepProject = false) {
  if (keepProject) { await page.goto(`${BASE}/app/marketplace?query=${encodeURIComponent(bot.name)}`, { timeout: 60000 }); await page.getByTestId('marketplace').waitFor({ timeout: 60000 }); }
  else await openApp(`marketplace?query=${encodeURIComponent(bot.name)}`, page.getByTestId('marketplace'));
  await wait(2500);
  await page.getByTestId('marketplace').getByText(bot.name, { exact: true }).first().click();
  await page.getByTestId('marketplace-try-in-chat').click({ timeout: 30000 });
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 });
}
// Open the chat's side panel if the participant section is not on screen.
async function showAgentPanel() {
  await poll(() => page.getByTestId('participants-section-Agents').count(), n => n > 0, 15000, 500).catch(() => {});
  if (!(await page.getByTestId('participants-section-Agents').count())) { await page.getByTestId('shell-side-panel-toggle').click(); await wait(1500); }
}
const modelChip = () => page.getByTestId('model-selector-name').first();
const chip = async () => (await modelChip().innerText().catch(() => '')).trim();
async function pickModel(label) {
  await modelChip().click();
  await page.getByRole('option').filter({ hasText: label }).first().click({ timeout: 15000 });
  await wait(800);
}
const errorBanner = () => page.getByText(/LLM settings override|unexpected error|something went wrong/i).count();

await step(0, 'Seed agent QA5-ovr on model A (API), then publish it through the UI wizard', async () => {
  bot = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('QA5-ovr'), description: 'QA5 agent that states which model answers; used to check a per-chat model override (UJ-AGENT-015).', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: INSTR, tags: ['qa_parity'], variables: [], tools: [],
        llm_settings: { temperature: 0.2, max_tokens: -1, model_name: 'global.anthropic.claude-haiku-5-5', model_project_id: 1 },
        conversation_starters: [STARTER], welcome_message: '', meta: { step_limit: 25 } }] } });
  await openApp(`agents/all/${bot.id}`, lifecycle());
  await poll(() => page.getByTestId('agent-description-input').inputValue().catch(() => ''), v => v.includes('UJ-AGENT-015'), 30000, 500);   // editor loaded
  await lifecycle().click(); await wait(800);
  await page.getByTestId('agent-publish-menuitem').click();
  await dlg().waitFor({ timeout: 20000 });
  await dlg().getByTestId('publish-version-name').fill(`qa5-ovr-${RUN}`);
  await dlg().getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click();
  await dlg().getByTestId('publish-terms-agree').check();
  await cont().click();
  await poll(async () => (await dlg().getByTestId('publish-validation-report').count()) + (await dlg().getByTestId('publish-blocked-reason').count()) + (await dlg().getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  await cont().click().catch(() => {});
  await poll(async () => !(await dlg().isVisible().catch(() => false)), Boolean, 120000, 1500);
  const d = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${bot.id}`);
  const pub = (d.json?.versions || []).filter(v => v.status === 'published').length;
  await note('fixtures', { agent: bot.id });
  await expect('the agent has a published version (API read after the UI publish)', pub > 0, (d.json?.versions || []).map(v => `${v.name}:${v.status}`).join(','));
  await shot('0');
});

await step(1, 'Catalog → the published agent → Try in chat → agent panel → model settings', async () => {
  await startChatFromCatalog();
  await showAgentPanel();
  await shot('1-chat');
  const names = await page.locator('button[aria-label], button[data-testid]').evaluateAll(els => els.map(e => (e.getAttribute('data-testid') || '') + '|' + (e.getAttribute('aria-label') || '')).filter(s => /model|llm|setting/i.test(s)));
  info('model-related controls in the chat', names);
  await expect('the chat names the published agent', (await page.getByTestId('participants-section-Agents').innerText().catch(() => '')).includes(bot.name), bot.name);
  // Old app opens a published agent on its own model; the new chat opens on the project default (GPT-5.6-Terra). Recorded, tagged D20.
  await expect('the model chip shows the owner model A', (await chip()).includes(MODEL_A), await chip(), { defect: 'D20' });
});

await step(2, 'Open the model dropdown, pick model B (GPT-6-Luna)', async () => {
  await pickModel(MODEL_B);
  await shot('2-picked');
  await expect('the model chip shows GPT-6-Luna at once', (await chip()).includes(MODEL_B), await chip());
});

await step(3, 'Type a question and send; the reply carries OVR-1 and there is no error', async () => {
  await send('What is the capital of France?');
  const r = await waitReply(/OVR-1/, 150000);
  await shot('3-reply', await lastMessage());
  await expect('the reply contains OVR-1', (r?.text || '').includes('OVR-1'), (r?.text || '').slice(0, 200));
  await expect('no override error on screen', (await errorBanner()) === 0, `error-like elements: ${await errorBanner()}`);
  await expect('the reply comes from the picked model (GPT-6-Luna says OpenAI/ChatGPT, not Claude/Anthropic; ctrl-j15-model-identity)', !/claude|anthropic/i.test(r?.text || ''), (r?.text || '').slice(0, 200), { defect: 'D19' });
});

await step(4, 'New chat from the catalog → click the starter (model B picked again) → reply carries OVR-1', async () => {
  await startChatFromCatalog();
  await showAgentPanel();
  await pickModel(MODEL_B);
  const tile = page.getByText(STARTER, { exact: true }).first();
  const shown = await tile.isVisible().catch(() => false);
  await shot('4-starter');
  await expect('the starter is offered in the new chat', shown, STARTER, { defect: 'D16' });
  if (shown) { await tile.click(); await wait(800); if (!(await messages().count())) await composer().press('Enter'); }
  else { await send(STARTER); }
  const r = await waitReply(/OVR-1/, 150000);
  await shot('4-reply', await lastMessage());
  await expect('the reply contains OVR-1', (r?.text || '').includes('OVR-1'), (r?.text || '').slice(0, 200));
  await expect('no override error on screen', (await errorBanner()) === 0, `error-like elements: ${await errorBanner()}`);
  info('step 4 reply names the model? (the starter answer is evasive, so D19 is judged at steps 3 and 5 only)', (r?.text || '').slice(0, 200));
});

await step(5, 'Repeat steps 2–3 in the team project', async () => {
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, SECOND_PID);
  await startChatFromCatalog(true);
  info('project shown in the chat (must be the team project)', await page.title());
  await showAgentPanel();
  await pickModel(MODEL_B);
  await send('What is the capital of Spain?');
  const r = await waitReply(/OVR-1/, 150000);
  await shot('5-reply', await lastMessage());
  await expect('the reply in the team project contains OVR-1', (r?.text || '').includes('OVR-1'), (r?.text || '').slice(0, 200));
  await expect('the team-project reply comes from the picked model, not Claude', !/claude|anthropic/i.test(r?.text || ''), (r?.text || '').slice(0, 200), { defect: 'D19' });
  await page.evaluate(id => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', id); }, String(PID));
});

await step(6, 'Owner opens the QA5-ovr configuration: the model is still Claude Haiku 5.5', async () => {
  await openApp(`agents/all/${bot.id}`, modelChip());
  await poll(chip, v => v.includes(MODEL_A) || v.includes(MODEL_B), 20000, 500).catch(() => {});
  await shot('6');
  await expect('the owner agent still uses model A', (await chip()).includes(MODEL_A), await chip());
});
