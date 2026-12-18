// CONTROL for j5b: one-level chains. Which hop produces "requires the current execution path"?
page.on('dialog', d => d.accept().catch(() => {}));
for (const [i, id, label] of [[1, 136, 'agent → sub-agent'], [2, 137, 'agent → pipeline']]) {
  await step(i, `One-level chat: ${label}`, async () => {
    await chatWithAgent(id);
    await send('say hello code QA5ONE');
    const r = await waitReply(/./, 150000);
    await shot(`${i}-one`, await lastMessage());
    await expect(`${label}: the child answers (a Ref: marker or the echoed code)`, /Ref: QA5|QA5ONE/.test(r.text), r.text.slice(0, 250));
  });
}
