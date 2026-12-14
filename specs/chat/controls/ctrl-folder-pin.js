// CONTROL ctrl-folder-pin — separates "the folder pin is not saved" from "the spec's reload/locators are wrong" (J7 step 11).
// A new folder, ⋯ → Pin (UI), then: the folder's ⋯ offers Unpin; a SECOND browser tab opened on the same project (no
// reload of the first) shows Pin or Unpin; the requests sent by the Pin click are recorded. Cleans its folder.
const F = `qa5-ctrl-pin-${RUN}`;
var L = {
  rail: () => page.getByTestId('shell-chats'),
  folder: (p, n) => p.getByTestId('shell-chats').getByTestId('shell-chats-folder').filter({ has: p.getByText(n, { exact: true }) }).first(),
  more: (p, n) => L.folder(p, n).getByTestId('shell-chats-folder-more'),
  item: (p, n) => p.getByRole('menuitem', { name: n, exact: true }),
};
const menuOf = async (p, n) => { await loc('folder', p, n).hover(); await loc('more', p, n).click(); await p.getByRole('menu').waitFor({ timeout: 10000 }); const t = (await p.getByRole('menu').innerText()).split('\n').map(s => s.trim()).filter(Boolean); await p.keyboard.press('Escape'); return t; };
let fid = null; const sent = [];
await step(0, 'Setup: a new folder over the API', async () => {
  const r = await api('POST', `/elitea_core/folder/prompt_lib/${PID}`, { name: F });
  fid = String(r.json.id || (r.json.data && r.json.data.id)); fixtures[F] = { kind: 'folder', id: fid };
  await openApp('chat', loc('rail')); await loc('folder', page, F).waitFor({ timeout: 20000 });
});
await step(1, 'Pin the folder from its menu', async () => {
  const on = req => { if (/\/folder\/prompt_lib\//.test(req.url()) && req.method() !== 'GET') sent.push(`${req.method()} ${req.url().replace(BASE, '')} ${req.postData() || ''}`); };
  page.on('request', on);
  await loc('folder', page, F).hover(); await loc('more', page, F).click(); await loc('item', page, 'Pin').click(); await wait(2500);
  page.off('request', on);
  info('requests sent by Pin', sent);
  const m = await menuOf(page, F); await shot('1');
  await expect('same tab: the folder menu offers Unpin after Pin', m.includes('Unpin'), m.join(' | '));
});
await step(2, 'A second tab (fresh load, no reload of the first) shows the folder pinned', async () => {
  const p2 = await page.context().newPage();
  await p2.goto(`${BASE}/app/chat`, { timeout: 60000 }); await loc('folder', p2, F).waitFor({ timeout: 30000 });
  const m = await menuOf(p2, F);
  await p2.screenshot({ path: `${OUT}/evidence/${J}-2.png` }).catch(() => {});
  await expect('fresh load: the folder is still pinned (menu offers Unpin)', m.includes('Unpin'), m.join(' | '), { defect: 'D17' });
  await p2.close();
  await api('DELETE', `/elitea_core/folder/prompt_lib/${PID}/${fid}`);
});
