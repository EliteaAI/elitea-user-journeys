// CONTROL for D3 (not a journey): agent A (QA5-Ver-A-12011155, id 28) has the skill pinned to v2 over the API
// (detach + attach skill_version_id=26). Does the runtime apply v2 when the pin exists? UI-observed reply.
await step(1, 'Agent A (v2 pinned via API) answers', async () => {
  await chatWithAgent('28');
  await send('Write a short haiku about autumn.');
  const r = await waitReply(/Seal: HK-|error|requires/i, 150000);
  await shot('1-reply', await lastMessage());
  await expect('reply contains Seal: HK-V2-2', r.text.includes('Seal: HK-V2-2'), r.text.slice(-300));
});
await step(2, 'Agent A card after the API pin', async () => {
  await openApp('agents/all/28', page.getByTestId('agent-attached-skill'));
  const t = await page.getByTestId('agent-attached-skill').first().innerText();
  await expect('the card shows which version is attached', /\bv2\b/.test(t), t);
});
