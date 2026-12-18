// CONTROL for j5b: does a plain agent (no tools) chat work in project 20? If it fails the same way, the nested failure is #2020, not nesting.
page.on('dialog', d => d.accept().catch(() => {}));
await step(1, 'Plain agent chat (no tools)', async () => {
  const a = await agentFixture(fresh('QA5-pj5-plain'), 'Reply with exactly one line: Ref: QA5-PLAIN');
  await chatWithAgent(a.id);
  await send('say hello');
  const r = await waitReply(/./, 120000);
  await shot('1-plain', await lastMessage());
  await expect('the plain agent answers', /QA5-PLAIN/.test(r.text), r.text.slice(0, 200));
});
