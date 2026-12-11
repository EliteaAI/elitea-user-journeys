// CTRL ctrl-fork-return — control for J3 step 10: after continuing in a fork, does "Forked from" show the fork's reply
//                         in the source chat? Only fork → continue → back, twice in a row. No edit/regenerate/delete.
// Journey:  JOURNEYS.md J3 (UJ-CHAT-003) control · written 2026-12-11 by marara-h
// Repro:    RUN_SESSION=<own session> ./run.sh ctrl-fork-return
// Needs:    a project with a default chat model
const A = `Ref: QA5-CF-${RUN}`;
var L = {
  replyItems: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('application-answer') }),
  userItems: () => page.getByTestId('chat-message-item').filter({ has: page.getByTestId('user-message') }),
  more: scope => scope.getByTestId('answer-more-actions'),
  menuFork: () => page.getByRole('menu').getByTestId('message-fork'),
  forkedFrom: () => page.getByTestId('chat-forked-from'),
};
const view = async () => {
  const n = await loc('replyItems').count(); const t = [];
  for (let i = 0; i < n; i++) t.push((await loc('replyItems').nth(i).innerText()).replace(/\s+/g, ' ').slice(0, 70));
  return { user: await loc('userItems').count(), reply: n, replies: t };
};
let src = null;

await step(1, 'Source chat with one turn', async () => {
  await newChat();
  await send(`Write a two-line poem about rain. Then end with a line that is exactly: ${A}`);
  const r = await waitReply(/QA5-CF-/, 120000);
  await expect('reply carries the marker', r.text.includes(A), r.text.slice(-120));
  src = await poll(() => chatId(), Boolean, 20000);
});

for (const k of [2, 3]) {
  await step(k, `Round ${k - 1}: fork the reply, continue in the fork, go back with "Forked from"`, async () => {
    await openApp(`chat/${src}`, loc('replyItems').first());
    const r = loc('replyItems').first();
    await r.hover(); await loc('more', r).first().click(); await loc('menuFork').first().click();
    const fork = await poll(() => chatId(), id => !!id && id !== src, 30000);
    await loc('forkedFrom').waitFor({ timeout: 20000 });
    await send(`Answer with only this line: FORKREPLY-${k}-${RUN}`);
    const fr = await waitReply(new RegExp(`FORKREPLY-${k}-`), 120000);
    info('fork answered', { fork, text: fr.text.slice(-80) });
    await loc('forkedFrom').getByRole('button').first().click();
    await poll(() => chatId(), id => id === src, 20000);
    await wait(6000);                       // let any late stream settle
    const v = await view();
    await shot(`${k}-source`);
    await expect('the source shows only its own turns (no reply from the fork)',
      v.reply === v.user && !v.replies.some(t => t.includes('FORKREPLY')), JSON.stringify(v), { defect: 'D13' });
    await page.reload({ timeout: 60000 }); await poll(() => loc('replyItems').count(), n => n >= 1, 30000); await wait(1500);
    const v2 = await view();
    await expect('after reload the source shows only its own turns', v2.reply === v2.user && !v2.replies.some(t => t.includes('FORKREPLY')), JSON.stringify(v2));
  });
}
