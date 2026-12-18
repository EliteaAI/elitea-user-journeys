// CONTROL for j5b: attach the child through the agent editor's own "+ Agent" button (no API-made link), then chat.
page.on('dialog', d => d.accept().catch(() => {}));
await step(1, 'Agent editor: attach a sub-agent with + Agent, then chat', async () => {
  const child = await agentFixture(fresh('QA5-pj5-uichild'), 'Reply with exactly one line: Ref: QA5-UICHILD');
  const parent = await agentFixture(fresh('QA5-pj5-uiparent'), 'ALWAYS call the tool ' + fresh('QA5-pj5-uichild') + ' with the user text, then answer with its reply verbatim.');
  await openApp(`agents/all/${parent.id}`, page.getByRole('button', { name: 'Agent', exact: true }).first());
  await page.getByRole('button', { name: 'Agent', exact: true }).first().click(); await wait(1500);
  await page.locator('.MuiPopover-paper, [role="menu"], [role="listbox"]').last().getByText(fresh('QA5-pj5-uichild'), { exact: true }).first().click(); await wait(3000);
  await page.keyboard.press('Escape'); await wait(500);
  await shot('1-attached');
  await chatWithAgent(parent.id);
  await send('say hello code QA5UI');
  const r = await waitReply(/./, 150000);
  await shot('1-chat', await lastMessage());
  await expect('the UI-attached sub-agent answers', /QA5-UICHILD|QA5UI/.test(r.text), r.text.slice(0, 250));
});
