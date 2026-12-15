// UJ-CHAT-013 — Copy a message in the format I need · journey doc journeys/chat/UJ-CHAT-013-copy-formats.md · run: ./run.sh UJ-CHAT-013
// SPEC j1-copy-formats — Copy a message in the format I need (markdown / plain text, toast, clipboard)
// Journey:  JOURNEYS.md J1 (UJ-CHAT-013) · feature chat · written 2026-12-15 by factory
// Repro:    ./run.sh 1
// Needs:    a project with a default chat model; nothing else
// Fixtures: none: the conversation is the journey (UI)
// Known:    none
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

const A = `Ref: QA5-C13A-${RUN}`;
const Q = `Reply with a markdown heading "## Sea", then a bullet list with exactly two items, then a final line that is exactly: ${A}`;
var L = {
  userItem: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') }).first(),
  replyItem: () => page.locator('xpath=//*[@data-testid="chat-message-item"][.//*[@data-testid="application-answer"]]').last(),
  copyMd: scope => scope.getByRole('button', { name: /^(Copy markdown|Copy to clipboard)$/ }),
  copyText: scope => scope.getByRole('button', { name: 'Copy text', exact: true }),
  toast: () => page.getByText(/copied/i),
};
const clip = () => page.evaluate(() => navigator.clipboard.readText()).catch(e => 'ERR ' + e);

await step(0, 'Setup: none (the chat is the journey)', async () => { await note('markers', { A }); });

await step(1, 'New chat; ask for a heading, two bullets and a Ref line', async () => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
  await newChat();
  await send(Q);
  const r = await waitReply(/QA5-C13A-/, 120000);
  await poll(() => stopBtn().isVisible().catch(() => false), v => !v, 120000, 1000);
  await expect('the reply ends with its marker', r.text.includes(A), r.text.slice(-200));
});

await step(2, 'My message offers Copy markdown and Copy text', async () => {
  const u = loc('userItem'); await u.hover(); await wait(400);
  const md = await loc('copyMd', u).count(), tx = await loc('copyText', u).count();
  await shot('2-actions', u);
  await expect('my message has a Copy markdown button', (await u.getByRole('button', { name: 'Copy markdown', exact: true }).count()) > 0, `copy buttons: md/any ${md}, text ${tx}`, { defect: 'D1' });
  await expect('my message has a Copy text button', tx > 0, `copy text buttons: ${tx}`, { defect: 'D1' });
});

await step(3, 'Copy my message: a toast and my text on the clipboard', async () => {
  const u = loc('userItem'); await u.hover(); await loc('copyMd', u).first().click(); await wait(400);
  const toast = await loc('toast').first().isVisible().catch(() => false);
  await shot('3-toast');
  const c = await clip();
  await expect('the clipboard holds my message text', String(c).includes('## Sea') && String(c).includes(A), String(c).slice(-200));
  await expect('a "copied" toast is shown', toast, String(toast), { defect: 'D2' });
});

await step(4, 'Reply: Copy markdown puts the markdown on the clipboard', async () => {
  const r = loc('replyItem'); await r.hover(); await loc('copyMd', r).first().click(); await wait(400);
  const toast = await loc('toast').first().isVisible().catch(() => false);
  const c = String(await clip());
  await shot('4-copied', r);
  await expect('the clipboard holds the reply as markdown (heading, bullets, marker)', /##\s*Sea/.test(c) && /^\s*[-*]\s+\S/m.test(c) && c.includes(A), c.slice(0, 200));
  await expect('a "copied" toast is shown', toast, String(toast), { defect: 'D2' });
});

await step(5, 'Reply: Copy text puts plain text on the clipboard', async () => {
  const r = loc('replyItem'); await r.hover(); await wait(300);
  const has = await loc('copyText', r).count();
  await expect('the reply has a Copy text button', has > 0, `copy text buttons: ${has}`, { defect: 'D1' });
  let c = '';
  if (has) { await loc('copyText', r).first().click(); await wait(400); c = String(await clip()); }
  await shot('5-copied', r);
  await expect('the clipboard holds plain text: marker, no heading or bullet markup', has > 0 && c.includes(A) && !/##/.test(c) && !/^\s*[-*]\s/m.test(c), c.slice(0, 200), { defect: 'D1' });
});
