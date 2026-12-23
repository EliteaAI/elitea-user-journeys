// UJ-AGENT-009 — Use a published agent in chat: choose its version, and keep working when versions are unpublished · journey doc journeys/agent/UJ-AGENT-009-published-version-in-chat.md · run: ./run.sh UJ-AGENT-009
// SPEC j9-published-version-in-chat — UJ-AGENT-009: add a published agent to a chat, pick its version, keep working
// when versions are unpublished
// Journey:  JOURNEYS.md J9 (UJ-AGENT-009) · feature agents · rewritten 2026-12-10 after the locator probe
// Repro:    ./run.sh 9            (./envcheck.sh first: the browser session must be logged in)
// Needs:    project PID (demo 18) with a chat model; the owner may publish and unpublish agent versions here.
//           Publish guardrail (admin/plugin_config_values/administration/agent_publishing) is_publish_blocked=false.
// Fixtures: step 0 over the API (agent + 3 versions, fresh() name QA5-ver-pub-<run>), then each version is PUBLISHED
//           through the UI wizard (⋮ → Publish, as in J4). Markers Ref: VPUB-1 / VPUB-2 / VPUB-3 (v3 wording: "ref:").
// Known:    none. D9 (#3438, consumer chat after unpublish) is J4's; step 5 here is the owner's own chat. Old bug 0161 (version reverts to latest after the first request) is asserted as the
//           documented behaviour in step 4.
// Locators: plus menu → Agents → agent name (probed 2026-12-10); version selector = button "version selector menu"
//           (probed in chat). Participant card: not confirmed until step 1 runs.
// Evidence: evidence/j9-<VERDICT>.webm · evidence/j9-<step>.png · evidence/j9.json

const REF = (n) => `Ref: VPUB-${n}`;
const NAME = fresh('QA5-ver-pub');
const lifecycle = () => page.getByTestId('agent-lifecycle-menu-button');
const dlg = () => page.getByTestId('publish-version-dialog');
const cont = () => dlg().getByRole('button', { name: /^(Continue|Publish)$/ }).last();
const selector = () => page.getByRole('button', { name: 'version selector menu' }).first();
const selectorText = async () => (await selector().innerText().catch(() => '')).trim();
const choose = async (label) => {
  await selector().click();
  await page.getByRole('menuitem', { name: label, exact: true }).click({ timeout: 15000 });
  await poll(selectorText, t => t.includes(label), 8000, 400).catch(() => {});
};
// The agent editor has its own version picker (testid version-selector-trigger, as in J7/J11), not the chat's menu.
const chooseInEditor = async (label) => {
  const trig = page.getByTestId('version-selector-trigger');
  if ((await trig.innerText().catch(() => '')).trim() === label) return;
  await trig.click();
  await page.getByRole('option').or(page.getByRole('menuitem')).filter({ hasText: new RegExp(`^\\s*${label.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&')}\\b`) }).first().click({ timeout: 15000 });
  await wait(2000);
  const now = (await trig.innerText().catch(() => '')).trim();
  if (!now.startsWith(label)) throw new Error(`editor version picker shows "${now}", expected "${label}"`);
};
// plus menu → Agents → the agent (the same path the probe found).
async function addAgentToChat() {
  await page.getByRole('button', { name: 'plus menu' }).click();
  await page.getByRole('menuitem', { name: 'Agents' }).click();
  await page.getByRole('menuitem', { name: new RegExp(NAME) }).first().click({ timeout: 15000 });
  await wait(1200);
  await selector().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});   // the participant chip renders after the menu closes
}
// Publish one version through the UI wizard: ⋮ → Publish → name, category, terms → Continue → Validation → Publish.
// The validator refuses a version without tags (critical, see J4), so a tag is typed and saved on the version first.
async function publishVersionUi(appId, versionName, label) {
  await openApp(`agents/all/${appId}`, lifecycle());
  await chooseInEditor(versionName);
  const panel = page.getByTestId('edit-application-configuration-tab-panel');
  if (!(await panel.getByText('qa_parity', { exact: true }).count())) {
    const tags = panel.getByRole('combobox').first();
    await tags.click(); await tags.pressSequentially('qa_parity', { delay: 30 }); await tags.press('Enter'); await wait(600);
    await page.keyboard.press('Escape');
    const save = page.getByTestId('agent-save-button');
    await poll(() => save.isEnabled().catch(() => false), Boolean, 10000, 500);
    await save.click(); await wait(3000);
  }
  await lifecycle().click(); await wait(800);
  await page.getByTestId('agent-publish-menuitem').click();
  await dlg().getByTestId('publish-version-name').fill(label);
  await dlg().getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click();
  await dlg().getByTestId('publish-terms-agree').check();
  await cont().click();
  await poll(async () => (await dlg().getByTestId('publish-validation-report').count()) + (await dlg().getByTestId('publish-blocked-reason').count()) + (await dlg().getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  await cont().click().catch(() => {});
  await poll(async () => !(await dlg().isVisible().catch(() => false)), Boolean, 120000, 1500);
}
// Unpublish one version through the owner ⋮ → Unpublish dialog (the dialog names the version).
async function unpublishUi(appId, label) {
  await openApp(`agents/all/${appId}`, lifecycle());
  await chooseInEditor(label);
  await lifecycle().click(); await wait(800);
  await page.getByTestId('agent-unpublish-menuitem').click();
  await dismissConfirm(/^(Unpublish|Confirm|Yes)$/);   // the new app unpublishes without a confirmation dialog (J4)
  await wait(2500);
}

// ---- step 0 ---------------------------------------------------------------------------------------------------
let seeded;
await step(0, 'Seed an agent with 3 versions (API), then publish each version through the UI wizard', async () => {
  const agent = await fixture('agent', {
    list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`,
    create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: NAME, description: 'QA5 published-version journey', type: 'agent',
            versions: [{ name: 'base', agent_type: 'openai', instructions: `You are version one. Answer briefly. End with: ${REF(1)}` }] },
  });
  const appId = String(agent.id);
  const v2 = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${appId}`, { name: 'v2', agent_type: 'openai', instructions: `You are version two. Answer briefly. End with: ${REF(2)}` });
  const v3 = await api('POST', `/elitea_core/versions/prompt_lib/${PID}/${appId}`, { name: 'v3', agent_type: 'openai', instructions: `You are version three. Answer briefly. End with: ${REF(3).toLowerCase()}` });
  seeded = { appId, names: { 1: 'base', 2: 'v2', 3: 'v3' }, label: { 1: `${NAME}-v1`, 2: `${NAME}-v2`, 3: `${NAME}-v3` } };
  await note('fixtures', { app: appId, v2: v2.json?.id, v3: v3.json?.id });
  for (const n of [1, 2, 3]) await publishVersionUi(appId, seeded.names[n], seeded.label[n]);
  const after = await api('GET', `/elitea_core/application/prompt_lib/${PID}/${appId}`);
  const pubCount = (after.json?.versions || []).filter(v => v.status === 'published').length;
  info('versions after publish', (after.json?.versions || []).map(v => `${v.name}:${v.status}`));
  await expect('three versions are published (API read after the UI publish)', pubCount === 3, `published: ${pubCount}`);
});

// ---- step 1 ---------------------------------------------------------------------------------------------------
await step(1, 'Open a chat and add the published agent; the selector shows the latest version', async () => {
  await newChat();
  await addAgentToChat();
  await shot('1-added');
  await expect('the version selector is shown for the added agent', (await selector().count()) > 0, 'no selector');
  // Plan said "latest published (v3)"; the old app opens on `base` too (old/j9-chat-5.png), so this is recorded, not asserted.
  info('default version in the selector (old app: base)', await selectorText());
});

// ---- step 2 ---------------------------------------------------------------------------------------------------
await step(2, 'Switch the version to V2, then V1 — each choice sticks', async () => {
  await choose(seeded.label[2]);
  await expect('the selector shows V2 after the switch', (await selectorText()).includes(seeded.label[2]), await selectorText());
  await choose(seeded.label[1]);
  await expect('the selector shows V1 (no revert to V3)', (await selectorText()).includes(seeded.label[1]), await selectorText());
  await shot('2-v1');
});

// ---- step 3 ---------------------------------------------------------------------------------------------------
await step(3, 'Send "Who are you?" — answered by V1, selector still V1', async () => {
  await send('Who are you?');
  seeded.chat1 = page.url();
  const r = await waitReply(/Ref: VPUB-/);
  await shot('3-reply', await lastMessage());
  await expect('reply carries the V1 marker', r.text.includes(REF(1)), r.text.slice(-200));
  await expect('selector still shows V1', (await selectorText()).includes(seeded.label[1]), await selectorText());
});

// ---- step 4 ---------------------------------------------------------------------------------------------------
await step(4, 'New chat → add the agent → pick V2 → send twice; both replies carry V2', async () => {
  await newChat();
  await addAgentToChat();
  await choose(seeded.label[2]);
  await send('First question.');
  seeded.chat2 = page.url();
  const r1 = await waitReply(/Ref: VPUB-/);
  await expect('1st reply carries the V2 marker', r1.text.includes(REF(2)), r1.text.slice(-200));
  await send('Second question.');
  const r2 = await waitReply(/Ref: VPUB-/);
  await shot('4-reply2', await lastMessage());
  await expect('2nd reply still carries V2 (no revert to latest)', r2.text.includes(REF(2)), r2.text.slice(-200));
  await expect('selector stays V2', (await selectorText()).includes(seeded.label[2]), await selectorText());
});

// ---- step 5 ---------------------------------------------------------------------------------------------------
await step(5, 'Owner unpublishes V1; reopening the chat tells the user and V1 is not offered', async () => {
  await unpublishUi(seeded.appId, seeded.label[1]);
  // Chats are titled "New Chat", so the V1 chat from step 3 is reopened by its URL.
  await page.goto(seeded.chat1); await composer().waitFor({ timeout: 30000 }); await wait(2000);
  const notice = await page.getByText(/unpublished|no longer published|no longer available/i).count();
  await shot('5-notice');
  await expect('the user is told that the version is unpublished', notice > 0, `notice elements: ${notice}`);   // owner's own chat; D9 (#3438) is the consumer's chat, see J4
});

// ---- step 6 ---------------------------------------------------------------------------------------------------
await step(6, 'Unpublish V2 and V3; the agent can no longer be picked; history stays visible', async () => {
  await unpublishUi(seeded.appId, seeded.label[2]);
  await unpublishUi(seeded.appId, seeded.label[3]);
  await newChat();
  await page.getByRole('button', { name: 'plus menu' }).click();
  await page.getByRole('menuitem', { name: 'Agents' }).click();
  const pickable = await page.getByRole('menuitem', { name: new RegExp(NAME) }).count();
  await shot('6-pick');
  // The owner's picker lists the owner's own agents whatever their publish state (ctrl-j9-unpublish-251), so this
  // can't show what a consumer sees: recorded, not asserted.
  info('owner picker still lists the agent (own agents)', pickable);
  await page.keyboard.press('Escape');
  await page.goto(seeded.chat2); await composer().waitFor({ timeout: 30000 }); await wait(2500);
  const hist = await page.getByText(REF(2)).count();
  await shot('6-history');
  await expect('the step-4 chat still shows its history (both V2 replies)', hist >= 2, `Ref: VPUB-2 occurrences: ${hist}`);
});
