// UJ-CHAT-008 — Work on a chat with teammates · journey doc journeys/chat/UJ-CHAT-008-chat-with-teammates.md · run: ./run.sh UJ-CHAT-008
// SPEC j8-chat-with-teammates — Work on a chat with teammates (owner side): team project, B can't open a private chat,
//                               Make public lets B in, Restrict access shuts B out again, add B and C as participants
//                               (Participants panel), @ lists only chat members, @B and @C inserted, mention-only
//                               message sent (no AI turn), no self-notification, reload keeps everything
// Journey:  PLAN.md "J8 steps" (UJ-CHAT-008) · feature chat · written 2026-12-14 by marara-h
// Repro:    RUN_PID=21 RUN_SESSION=j8a ./run.sh 8      then, as B:  RUN_PID=21 RUN_SESSION=j8b ./run.sh ctrl-j8-as-b
//           (j8a = the owner, logged in; j8b = user B, logged in in its OWN browser window)
// Needs:    a team project (demo QA TEAM = 21) where the owner and user B are members and B can log in in a second
//           window; user C = another member who is not logged in (default "Hrach" → first other member)
// Fixtures: step 0 over the API: the private chat QA5-C8-<run> (empty, only the owner). Its id is handed to the B side
//           through evidence/j8.json fixtures. Everything else is clicks.
// Known:    D22 at step 1 (no Invite Users in a new chat's +: info check, #3708); D19 (#3705) at step 11.5: B's mention notification reads only "Chat user mentioned" (no sender, no chat) and a
//           click doesn't open the chat (NotificationMessage.tsx:99-107 eventTypeLabel fallback, legacyText.ts:277
//           chat_user_mentioned → parseNothing, mentions.go writes no meta.message); D21 (#3706) at step 11.5: adding B to the
//           chat sends B no "added" notification (chat_user_added is a legacy type only, event_types.go:60/90 — no NG
//           writer). Found by the user, outside this spec: D20 (#3707) — inviting B to the project sends no notification
//           (user_was_added_to_some_project_as_teammate legacy only, event_types.go:73/96; TMS ELITEA-4882)
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json
//
// NG differences from the old app (seen 2026-12-14, see PLAN.md J8): no "Invite Users" in + (not even before the first
// message); users are added with Participants › person-plus → "Add Participants" dialog (no Share Chat dialog, no
// Team / Externally tabs, no "People with access"); Restrict access is a plain confirm, no wizard.

const NAME = `QA5-C8-${RUN}`;
const B_LOGIN = /^autotest[._-]?user[._-]?3@/i;   // test account B (its login only, never a password)
let cid = null, bId = null, bName = null, cId = null, cName = null, me = null;

var L = {
  rail: () => page.getByTestId('shell-chats'),
  rowAny: id => page.locator(`[data-testid="shell-chats"] [data-conversation-id="${id}"]`),
  rowMore: id => L.rowAny(id).first().getByTestId('shell-conversation-more'),
  menuItem: name => page.getByRole('menuitem', { name, exact: true }),
  dialog: () => page.getByRole('dialog').last(),
  plus: () => page.getByTestId('plus-menu-button'),
  plusPaper: () => page.getByTestId('plus-menu-paper'),
  sidePanelBtn: () => page.getByRole('button', { name: 'Show side panel' }),
  participants: () => page.getByTestId('participants-container'),
  usersSection: () => page.getByTestId('users-section'),
  addBtn: () => page.getByTestId('participants-add-button'),
  addDialog: () => page.getByTestId('add-participants-dialog'),
  addSearch: () => page.getByTestId('add-participants-search'),
  addOption: id => page.getByTestId(`add-participant-option-${id}`),
  addConfirm: () => page.getByTestId('add-participants-confirm'),
  userMentions: () => page.getByTestId('chat-user-mention-list'),
  bell: () => page.getByTestId('sidebar-notification-button'),
  bellArea: () => page.getByTestId('sidebar-notification-scroll-area'),
};

// User B: its own browser window (a separate context opened from B's saved login, notes/secret/j8b-state.json,
// made by `npx @playwright/cli -s=j8b state-save`; never committed). B's evidence: evidence/j8-<step>-B.png.
const B_STATE = `${OUT}/notes/secret/j8b-state.json`;   // B's login, saved in the folder you run from; never committed
let bp = null;
const asB = async () => {
  if (!bp) { const ctx = await page.context().browser().newContext({ storageState: B_STATE, viewport: { width: 1280, height: 800 } }); bp = await ctx.newPage(); }
  return bp; };
const bShot = async name => { await bp.screenshot({ path: `${OUT}/evidence/${J}-${name}-B.png`, timeout: 15000 }).catch(() => {}); return `evidence/${J}-${name}-B.png`; };
const bOpen = async route => { await bp.goto(`${BASE}/app/${route}`, { timeout: 60000 }); await bp.waitForLoadState('domcontentloaded'); await bp.waitForTimeout(5000); };
// "Opened" = the chat's own name is shown in the header / breadcrumb and the page is not the empty new-chat greeting.
// A refused URL lands silently on the empty new-chat screen (seen 2026-12-14: no error text).
const bChatState = async () => { const t = (await bp.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ');
  const head = (await bp.locator('header, [data-testid*=breadcrumb], h1').allInnerTexts().catch(() => [])).join(' ');
  const named = head.includes(NAME) || new RegExp(`Chats ${NAME}`).test(t);
  return { open: named, url: bp.url(), text: `url=${bp.url()} · ${t.slice(0, 380)}` }; };

const railReady = async () => { await loc('rail').waitFor({ timeout: 30000 }); await wait(1500); };
const rowMenu = async (id, item) => { const r = loc('rowAny', id).first(); await r.waitFor({ timeout: 20000 }); await r.scrollIntoViewIfNeeded();
  await r.hover(); await loc('rowMore', id).click(); await loc('menuItem', item).waitFor({ timeout: 10000 }); };
const menuItems = async () => (await page.getByRole('menuitem').allInnerTexts()).map(s => s.trim());
const panelOpen = async () => { if (await loc('sidePanelBtn').isVisible().catch(() => false)) { await loc('sidePanelBtn').click(); await wait(1200); }
  await loc('participants').waitFor({ timeout: 15000 }); };
const panelUsers = async () => ((await loc('usersSection').innerText().catch(() => '')) || '').replace(/\s+/g, ' ').trim();
const openChat = async () => { await openApp(`${PID}/chat/${cid}`, composer()); await panelOpen(); };
const addUser = async (id, name) => {
  await loc('addBtn').click(); await loc('addDialog').waitFor({ timeout: 15000 });
  await loc('addSearch').fill(name.split(' ')[0]); await wait(1200);
  await loc('addOption', id).click(); await wait(500);
  await loc('addConfirm').click(); await loc('addDialog').waitFor({ state: 'hidden', timeout: 15000 }); await wait(2500);
};
const typeAt = async text => { const box = composer(); await box.click(); await box.pressSequentially(text, { delay: 60 }); await wait(1500); };
const visConfirm = async label => { const d = loc('dialog'); await d.waitFor({ timeout: 10000 });
  const txt = (await d.innerText()).replace(/\s+/g, ' '); await shot(`${curStep}-confirm`, d);
  await d.getByRole('button', { name: label, exact: true }).click(); await wait(2500); return txt; };

await step(0, 'Setup: a private chat with only you in it; read B and C from the project members', async () => {
  const u = await api('GET', `/admin/users/default/${PID}`);
  if (u.status !== 200) throw new Error(`members: HTTP ${u.status}`);
  const rows = u.json.rows || [];
  const b = rows.find(r => B_LOGIN.test(r.email));
  if (!b) throw new Error(`test user B (autotest_user_3) is not a member of project ${PID}`);
  bId = String(b.id); bName = b.name;
  const r0 = await api('POST', `/elitea_core/conversations/prompt_lib/${PID}`, { name: `${NAME}-probe`, is_private: true, participants: [] });
  me = String(r0.json.created_by || ''); await api('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${r0.json.id}`);
  const c = rows.find(r => /hrach/i.test(r.name)) || rows.find(r => !B_LOGIN.test(r.email) && String(r.id) !== me);
  cId = String(c.id); cName = c.name;
  const r = await api('POST', `/elitea_core/conversations/prompt_lib/${PID}`, { name: NAME, is_private: true, participants: [] });
  if (r.status >= 300) throw new Error(`create chat: HTTP ${r.status}`);
  cid = String(r.json.id); fixtures[NAME] = { kind: 'conversation', id: cid, uuid: r.json.uuid };
  fixtures.userB = { id: bId, name: bName }; fixtures.userC = { id: cId, name: cName };
  await note('fixtures', { chat: cid, B: bName, C: cName });
});

await step(1, 'New chat: open + (is there Invite Users?)', async () => {
  await openApp(`${PID}/chat`, composer());
  await page.getByTestId('shell-chats-new').click().catch(() => {}); await composer().waitFor({ timeout: 20000 });
  await loc('plus').click(); await loc('plusPaper').waitFor({ timeout: 10000 });
  const items = (await loc('plusPaper').innerText()).replace(/\s+/g, ' ');
  await shot('1-plus', loc('plusPaper'));
  info('NG + menu on a new chat (old app: Attach Files … MCPs, Invite Users)', items);
  await expect('+ menu opens with the participant kinds', /Agents/.test(items) && /Toolkits/.test(items), items);
  info('Invite Users in the NG + menu', /Invite Users/i.test(items) ? 'present' : 'absent: users are added in Participants');
  await page.keyboard.press('Escape');
});

await step(2, 'Open the chat: Participants shows only you', async () => {
  await openChat();
  const users = await panelUsers();
  await expect('Participants › users: only you', !users.includes(bName) && !users.includes(cName), users);
});

await step(3, 'Type @ in the composer: no user list (you are the only member)', async () => {
  await typeAt('@');
  const shown = await loc('userMentions').isVisible().catch(() => false);
  await expect('@ opens no user list (ELITEA-0393)', !shown, shown ? 'user list shown' : 'no user list');
  await composer().fill('');
});

await step(3.5, 'As B (own window, not in the chat): the private chat is not listed and its URL is refused', async () => {
  await asB(); await bOpen(`${PID}/chat`);
  const rail = (await bp.getByTestId('shell-chats').innerText().catch(() => '')).replace(/\s+/g, ' ');
  await bShot('3.5-list');
  await expect('B: private chat not in B\'s Chats list', !rail.includes(NAME), rail.slice(0, 300));
  await bOpen(`${PID}/chat/${cid}`);
  const s = await bChatState(); await bShot('3.5-url');
  await expect('B: the private chat\'s direct URL is refused', !s.open, s.text);
});

await step(4, 'Make public: confirm text, then the menu offers Restrict access', async () => {
  await rowMenu(cid, 'Make public');
  await loc('menuItem', 'Make public').click();
  const txt = await visConfirm('Make public');
  info('Make public confirmation (old: "Public conversation? Are you sure to make your conversation public?")', txt);
  await expect('confirmation explains who can open it', /Everyone in the project can open/i.test(txt), txt);
  await rowMenu(cid, 'Restrict access');
  const items = await menuItems();
  await expect('menu: Restrict access shown, Make public gone', items.includes('Restrict access') && !items.includes('Make public'), items.join(' | '));
  await page.keyboard.press('Escape');
  fixtures.publicAt = new Date().toISOString();
});

await step(4.5, 'As B: the public chat can be found and opened', async () => {
  await bOpen(`${PID}/chat`);
  const rail = (await bp.getByTestId('shell-chats').innerText().catch(() => '')).replace(/\s+/g, ' ');
  info('B: Chats list shows the public chat', rail.includes(NAME) ? 'listed' : 'not listed (may be under search only)');
  await bOpen(`${PID}/chat/${cid}`);
  const s = await bChatState(); await bShot('4.5');
  await expect('B: the public chat opens', s.open, s.text);
});

await step(5, 'Restrict access: confirm, Make public is back', async () => {
  await rowMenu(cid, 'Restrict access');
  await loc('menuItem', 'Restrict access').click();
  const txt = await visConfirm('Restrict access');
  info('Restrict access confirmation (old: a wizard listing people with access)', txt);
  await expect('confirmation says non-participants lose access', /no longer be able to open/i.test(txt), txt);
  await rowMenu(cid, 'Make public');
  const items = await menuItems();
  await expect('menu: Make public back, Restrict access gone', items.includes('Make public') && !items.includes('Restrict access'), items.join(' | '));
  await page.keyboard.press('Escape');
});

await step(5.5, 'As B (still not a participant): the restricted chat\'s URL is refused again', async () => {
  await bOpen(`${PID}/chat/${cid}`);
  const s = await bChatState(); await bShot('5.5');
  await expect('B: restricted chat refused', !s.open, s.text);
});

await step(6, 'Participants › Add: the dialog lists project members, pick B', async () => {
  await openChat();
  await loc('addBtn').click(); await loc('addDialog').waitFor({ timeout: 15000 });
  await poll(async () => (await loc('addDialog').innerText()), t => !/Loading/.test(t) && t.includes(bName), 20000, 500).catch(() => {});
  const all = (await loc('addDialog').innerText()).replace(/\s+/g, ' ');
  await expect('Add Participants lists B among project members', all.includes(bName), all.slice(0, 300));
  await loc('addSearch').fill(bName.split(' ')[0]); await wait(1200);
  const narrowed = (await loc('addDialog').innerText()).replace(/\s+/g, ' ');
  await expect('search narrows the list to B', narrowed.includes(bName) && !narrowed.includes(cName), narrowed.slice(0, 300));
  await loc('addOption', bId).click(); await wait(600);
  await shot('6-selected', loc('addDialog'));
  await loc('addConfirm').click(); await loc('addDialog').waitFor({ state: 'hidden', timeout: 15000 }); await wait(2500);
  const users = await panelUsers();
  await expect('Participants shows you and B', users.includes(bName), users);
});

await step(7, 'Type @: the list shows B, not project members outside the chat', async () => {
  await typeAt('@');
  await loc('userMentions').waitFor({ timeout: 10000 }).catch(() => {});
  const list = ((await loc('userMentions').innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  await shot('7-list', loc('userMentions'));
  await expect('@ list shows B', list.includes(bName), list || 'no list');
  await expect('@ list hides members who are not in the chat (ELITEA-0394)', !list.includes(cName), list);
});

await step(8, 'Type the first letters of B: list narrows; pick B with the mouse', async () => {
  await page.keyboard.insertText(bName.slice(0, 2)); await wait(1200);
  const list = ((await loc('userMentions').innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  await expect('list still shows B after typing', list.includes(bName), list);
  await loc('userMentions').getByText(bName, { exact: false }).first().click(); await wait(800);
  const v = await composer().inputValue();
  await expect('@B inserted in the input', v.includes(`@${bName}`) || v.includes(`@${bName.split(' ')[0]}`), v);
});

await step(9, 'Add C in Participants, then @C with the keyboard', async () => {
  const keep = await composer().inputValue();
  await addUser(cId, cName);
  const users = await panelUsers();
  await expect('Participants shows you, B and C', users.includes(bName) && users.includes(cName), users);
  const box = composer(); await box.click();
  if (!(await box.inputValue()).includes(keep.trim())) await box.fill(keep);
  await box.press('ControlOrMeta+End'); await page.keyboard.insertText(' and '); await box.pressSequentially('@', { delay: 60 }); await wait(1500);
  const list = ((await loc('userMentions').innerText().catch(() => '')) || '').replace(/\s+/g, ' ');
  info('@ list with B and C in the chat', list);
  await box.pressSequentially(cName.slice(0, 2), { delay: 60 }); await wait(1000);
  await page.keyboard.press('Enter'); await wait(800);
  const v = await composer().inputValue();
  await expect('input reads @B and @C', /@/.test(v) && v.includes(cName.split(' ')[0]) && v.includes(bName.split(' ')[0]), v);
});

await step(10, 'Send the mention-only message: both mentions in history, no AI answer', async () => {
  await composer().press('ControlOrMeta+End'); await page.keyboard.insertText(` Ref: QA5-C8-${RUN}`);
  const before = await messages().count();
  await composer().press('Enter');
  await poll(() => messages().count(), n => n > before, 20000, 500);
  await wait(8000);
  const n = await messages().count();
  const last = messages().nth(n - 1);
  const t = (await last.innerText()).replace(/\s+/g, ' ');
  await shot('10-msg', last);
  await expect('message with both mentions in history', t.includes(`QA5-C8-${RUN}`) && t.includes(bName.split(' ')[0]) && t.includes(cName.split(' ')[0]), t);
  await expect('no AI answer for a mention-only message', n === before + 1, `messages ${before} → ${n}`);
  fixtures.mentionAt = new Date().toISOString();
});

await step(11, 'Your own bell: no notification about your own mention', async () => {
  await loc('bell').click(); await wait(2000);
  const t = ((await loc('bellArea').innerText().catch(() => '')) || (await page.locator('[role=dialog],[role=tooltip],.MuiPopover-paper').last().innerText().catch(() => ''))).replace(/\s+/g, ' ');
  await shot('11-bell');
  await expect('no self-mention notification for this chat', !t.includes(NAME), t.slice(0, 400));
  await page.keyboard.press('Escape');
});

await step(11.5, 'As B: the bell shows that you added B and mentioned B; the chat opens with history', async () => {
  await bOpen(`${PID}/chat`);
  const dot = await bp.getByTestId('sidebar-notification-unread-dot').isVisible().catch(() => false);
  await bp.getByTestId('sidebar-notification-button').click(); await bp.waitForTimeout(2500);
  const t = (await bp.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ');
  await bShot('11.5-bell');
  const pop = (t.match(/Notifications.{0,600}/) || [t.slice(0, 600)])[0];
  info('B: unread dot on the bell', dot ? 'shown' : 'not shown');
  const fresh1 = (pop.match(/Chat user mentioned (less than a minute|1 minute|2 minutes) ago/ig) || []).length;
  await expect('B: one mention notification arrived for this message', fresh1 === 1, pop);
  await expect('B: the mention notification names the sender and the chat (old: "<sender> mentioned you in <chat>")',
    pop.includes('Mariam') && pop.includes(NAME), pop, { defect: 'D19' });
  await expect('B: a notification that B was added to the chat (chat_user_added)', /added/i.test(pop), pop, { defect: 'D21' });
  const item = bp.getByText(/mention/i).first(); const before = bp.url();
  await item.click().catch(() => {}); await bp.waitForTimeout(4000);
  await bShot('11.5-after-click');
  await expect('B: clicking the mention notification opens the chat', bp.url().includes(`conversation=`) || bp.url().includes(`/chat/${cid}`) || (await bChatState()).open,
    `before ${before} → after ${bp.url()}`, { defect: 'D19' });
  await bp.keyboard.press('Escape');
  await bOpen(`${PID}/chat/${cid}`);
  const s = await bChatState(); await bShot('11.5-chat');
  await expect('B (participant): the chat opens with the mention message', s.open && s.text.length > 0 && (await bp.locator('body').innerText()).includes(`QA5-C8-${RUN}`), s.text);
  const box = bp.getByTestId('chat-message-input');
  await box.fill(`B was here Ref: QA5-C8B-${RUN}`); await box.press('Enter'); await bp.waitForTimeout(5000);
  const after = (await bp.locator('body').innerText()).includes(`QA5-C8B-${RUN}`);
  await bShot('11.5-sent');
  await expect('B can send a message in the shared chat', after, after ? 'sent' : 'not in history');
});

await step(12, 'Reload: you still have the chat, its history and B + C', async () => {
  await openChat();
  const users = await panelUsers();
  const hist = (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
  await expect('after reload: B and C still participants', users.includes(bName) && users.includes(cName), users);
  await expect('after reload: the mention message is in the history', hist.includes(`QA5-C8-${RUN}`), hist.slice(-300));
  info('B\'s message visible to you after reload', hist.includes(`QA5-C8B-${RUN}`) ? 'yes' : 'no');
  if (bp) await bp.context().close().catch(() => {});
});
