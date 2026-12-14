// ctrl-j6-reasoning-save: does Apply in the chip's Model settings write reasoning_effort? (network + reload)
const reqs = [];
page.on('response', async r => { const m = r.request().method(); if (m !== 'GET' && /\/api\/v2\//.test(r.url())) reqs.push(`${m} ${r.url().replace(/^.*\/api\/v2/, '')} → ${r.status()} ${(r.request().postData() || '').slice(0, 300)}`); });
const dlg = () => page.locator('.MuiModal-root').filter({ has: page.getByRole('heading', { name: 'Model settings' }) }).last();
await step(1, 'New chat, send one message, open the gear, Reasoning → High, Apply', async () => {
  await openApp('chat', page.getByTestId('chat-message-input'));
  await page.getByTestId('shell-chats-new').first().click(); await wait(2000);
  await send('Say OK.'); await waitReply(null, 90000); await wait(4000);
  await page.getByRole('button', { name: 'model settings menu' }).first().click(); await dlg().waitFor();
  info('before', await dlg().getByRole('slider').first().getAttribute('aria-valuenow'));
  await dlg().getByRole('slider').first().focus(); await page.keyboard.press('End'); await wait(400);
  info('after End', await dlg().getByRole('slider').first().getAttribute('aria-valuenow'));
  await dlg().getByRole('button', { name: 'Apply' }).click(); await wait(4000);
  info('writes on Apply', reqs.splice(0));
  await page.getByRole('button', { name: 'model settings menu' }).first().click(); await dlg().waitFor();
  await expect('High right after Apply (no reload)', (await dlg().getByRole('slider').first().getAttribute('aria-valuenow')) === '2', await dlg().getByRole('slider').first().getAttribute('aria-valuenow'));
  await shot('1');
  await dlg().getByRole('button', { name: 'Cancel' }).click();
});
await step(2, 'Reload: Reasoning is still High', async () => {
  await page.reload(); await page.getByTestId('chat-message-input').waitFor(); await wait(3000);
  await page.getByRole('button', { name: 'model settings menu' }).first().click(); await dlg().waitFor();
  const v = await dlg().getByRole('slider').first().getAttribute('aria-valuenow');
  await shot('2', dlg());
  await expect('High after reload', v === '2', v);
  const c = await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${chatId()}`);
  info('stored participants (root cause read)', ((c.json && c.json.participants) || []).map(p => `${p.entity_name}: ${JSON.stringify(p.entity_settings).slice(0, 200)}`));
});
