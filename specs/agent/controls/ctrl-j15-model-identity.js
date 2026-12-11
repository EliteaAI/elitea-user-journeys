// CTRL ctrl-j15-model-identity — control for UJ-AGENT-015 step 3. Run 12111923: chip = GPT-6-Luna, reply "I am Claude ... Anthropic".
// Is that reply proof that the override was ignored? Ask each model, in a plain model chat (no agent), who it is.
// If GPT-6-Luna says it is Claude, the reply proves nothing. If it names OpenAI/GPT, step 3 shows the override is not applied.
// Repro: ./run.sh ctrl-j15-model-identity
page.on('dialog', d => { d.accept().catch(() => {}); });
const chipEl = () => page.getByTestId('model-selector-name').first();
const rows = [];
async function ask(label) {
  await newChat();
  await chipEl().click();
  await page.getByRole('option').filter({ hasText: label }).first().click({ timeout: 15000 });
  await wait(800);
  await send('Which AI model and which company made you? Answer in one short sentence.');
  const r = await waitReply(/./, 120000);
  await shot(`ctrl-${label.replace(/\W+/g, '')}`, await lastMessage());
  rows.push({ model: label, chip: (await chipEl().innerText().catch(() => '')).trim(), reply: (r?.text || '').slice(0, 200) });
}
await step(1, 'Plain chat on GPT-6-Luna, then on Claude Haiku 5.5: who are you?', async () => {
  await ask('GPT-6-Luna');
  await ask('Claude Haiku 5.5');
  info('answers', rows);
  await expect('GPT-6-Luna does not call itself Claude', !/claude|anthropic/i.test(rows[0].reply), rows[0].reply);
  await expect('Claude Haiku 5.5 calls itself Claude', /claude|anthropic/i.test(rows[1].reply), rows[1].reply);
});
