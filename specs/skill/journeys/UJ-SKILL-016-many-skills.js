// UJ-SKILL-016 — Equip an agent with many skills · journey doc journeys/skill/UJ-SKILL-016-many-skills.md · run: ./run.sh UJ-SKILL-016
// SPEC j16-many-skills — Equip an agent with many skills: counter, search in the attached list, the 50-skill limit,
//                        and the 5 `~skill` invocations per message
// Journey:  JOURNEYS.md J16 (UJ-SKILL-016) · feature skills · written 2026-12-14 by maryna-apanasik
// Repro:    ./run.sh 16           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 16
// Needs:    a default chat model in the project; at least one skill on Skills → Public (step 18 attaches it); budget
//           for 4 short agent replies. Nothing else: no admin rights, no second user.
// Fixtures: step 0 over the API: 51 skills qa5-j16-<run>-NN-<word> (01–06 tell the model to add MARK-J16-NN; 15 has
//           "data" in the name, 20 and 33 only in the description, 33 also "PostgreSQL"), agent qa5-j16-<run>-count
//           (no skills) and agent qa5-j16-<run>-full (skills 01–49). Step 18 copies one public skill into the project
//           (removed again in the last step when it was not there before).
// Known:    D1 step 18 (Use this skill in an agent attaches a 51st skill) · D2 step 19 (agent with 50 skills: `~` in
//           Chats is not applied) · D3 step 21 (6 `~` in one message: no limit error) · D4 steps 6, 12–14 (no search
//           box for attached skills) · D5 step 11 (no tooltip on the disabled + Skill)
// Evidence: evidence/j16-<VERDICT>.webm · evidence/j16-<step>.png · evidence/j16.json
//
// Rules (elitea-ng/_shared/harness/README.md): steps = JOURNEYS.md steps, same numbers and titles; every expect() reads
// the UI (text, control, row), never an api() response; a known defect is asserted as the CORRECT behaviour and tagged.

// Works with the older area harness too (no loc() / cleanShots() there): fall back to plain L lookups and full frames.
if (typeof cleanShots === 'function') cleanShots();   // public frames: no sidebar, no user name
var loc = typeof loc === 'function' ? loc : (key, ...args) => L[key](...args);
const R = `qa5-j16-${RUN}`;
const WORDS = 'alpha bravo charlie delta echo foxtrot golf hotel india juliett kilo ledger lima mike dataparser november oscar papa quebec romeo sierra tango uniform victor whiskey xray yankee zulu amber birch cedar dune ember fjord grove harbor islet jade kestrel lagoon mesa nectar opal pine quartz reef saffron tundra umber vale willow'.split(' ');
const nn = n => String(n).padStart(2, '0');
const sname = n => `${R}-${nn(n)}-${WORDS[n - 1]}`;
// wording of 2026-12-15 build: "This message references 6 skills … Maximum allowed is 5 per message."; since 2026-12-21: "This message uses 6 skills. A message can use at most 5. …"
const LIMIT_ERR = /(references|uses) 6 skills[\s\S]{0,120}(Maximum allowed is 5 per message|at most 5)/i;
const skills = {};
let count, full, publicCopy = null, publicBefore = new Set();

// `var`, not `const`: run.sh puts the spec inside try { }, and loc() (defined outside it) can't see a block-scoped L.
var L = {
  section: () => page.getByTestId('agent-skills-section'),
  counter: () => page.getByTestId('agent-skills-counter'),
  addBtn: () => page.getByTestId('agent-add-skill-button'),
  pickerSearch: () => page.getByTestId('agent-skill-search'),
  pickerOption: name => page.getByText(name, { exact: true }).last(),
  rows: () => page.getByTestId('agent-skills-section').getByText(new RegExp(`^${R}-\\d\\d-`)),
  row: name => page.getByTestId('agent-skills-section').locator('div')
    .filter({ has: page.getByText(name, { exact: true }) }).filter({ has: page.locator('[data-testid^=agent-detach-skill-]') }).last(),
  detach: name => L.row(name).locator('[data-testid^=agent-detach-skill-]').first(),
  attachedSearch: () => page.getByTestId('agent-skills-section').getByRole('textbox'),
  searchEmpty: () => page.getByText('No attached skills match your search.'),
  tooltip: () => page.getByRole('tooltip'),
  confirmRemove: () => page.getByRole('dialog').getByRole('button', { name: /^(Remove|Detach|Delete)$/ }),
  openInChats: () => page.getByRole('button', { name: 'Open in Chats' }),
  panel: () => page.getByText('CHAT WITH THIS AGENT').locator('xpath=ancestor::*[.//*[@data-testid="chat-message-input"]][1]'),
  clearPanel: () => page.getByText('Clear chat', { exact: true }),
  publicTab: () => page.getByRole('button', { name: 'Public', exact: true }),
  publicCard: () => page.locator('main').getByRole('button').filter({ hasText: /.{40,}/ }).first(),   // a card (name + description), not a category chip
  useDialog: () => page.getByRole('dialog').filter({ hasText: 'Use this skill in an agent' }),
};

const counterText = async () => (await loc('counter').innerText()).trim();
// The counter paints before the list loads (dev paints 0/50 first, too): wait for the expected value, then read it.
const counterIs = async (want, timeout = 20000) => (await poll(counterText, t => t.startsWith(want), timeout, 500)) || await counterText();
async function openAgent(a) {
  await openApp(`agents/all/${a.id}`, loc('counter'));
  await loc('addBtn').scrollIntoViewIfNeeded().catch(() => {});
}
async function attach(n) {
  await loc('addBtn').click();
  await loc('pickerSearch').fill(`${RUN}-${nn(n)}`);
  await loc('pickerOption', sname(n)).click({ timeout: 15000 });
  await loc('row', sname(n)).waitFor({ timeout: 20000 });
}
async function detach(n) {
  await loc('detach', sname(n)).click();
  await wait(800);
  if (await loc('confirmRemove').count()) await loc('confirmRemove').first().click();   // dev asks "Remove skill?"
  await poll(() => loc('row', sname(n)).count(), c => c === 0, 20000, 500);
}
const visibleNames = async () => (await loc('rows').allInnerTexts()).map(t => t.trim());
async function searchAttached(q) {
  if (!(await loc('attachedSearch').count())) return null;          // D4: no search box at all
  await loc('attachedSearch').first().fill(q);
  await wait(700);
  return visibleNames();
}
const mentions = ns => ns.map(n => `~${sname(n)}`).join(' ');
// Agent-page chat panel: Enter can be swallowed while the panel sets up (#3568): press again when the text stayed.
async function panelSend(text) {
  const box = composer();
  await box.click(); await box.fill(''); await page.keyboard.insertText(text);
  await page.keyboard.press('Escape').catch(() => {});
  await box.press('Enter'); await wait(3000);
  if ((await box.inputValue()).trim()) { await box.press('Enter'); await wait(2000); }
  await poll(async () => (await loc('panel').innerText()), t => /GPT|Thought|MARK-J16|Maximum allowed|not available/i.test(t.slice(t.lastIndexOf(text.slice(0, 24)))), 120000, 1500);
  // "GPT" (model label) is on screen from the start: wait until the run has finished before reading the reply
  await poll(async () => (await loc('panel').innerText()).slice(-1500), t => !/Agent is running/i.test(t), 150000, 1500);
  await wait(4000);
  const t = await loc('panel').innerText();
  return t.slice(t.lastIndexOf(text.slice(0, 24)) + text.length);
}

await step(0, 'Seed fixtures (API): 51 skills, agent -count (no skills), agent -full (skills 01-49)', async () => {
  for (let n = 1; n <= 51; n++) {
    const description = n === 20 ? 'Normalises customer data feeds for QA5 J16.' : n === 33 ? 'Queries PostgreSQL databases for QA5 J16.'
      : `QA5 J16 skill ${nn(n)} for the many-skills journey.`;
    const instructions = n <= 6 ? `When this skill is invoked, add the line MARK-J16-${nn(n)} to your reply, on its own line.`
      : `QA5 J16 filler skill ${nn(n)}. No special behaviour.`;
    const c = await api('POST', `/elitea_core/skills/prompt_lib/${PID}`, { name: sname(n), description, versions: [{ name: 'base', instructions, tags: ['qa5'] }] });
    if (c.status >= 300) throw new Error(`fixture skill ${sname(n)}: HTTP ${c.status} ${JSON.stringify(c.json).slice(0, 200)}`);
    skills[n] = { id: c.json.id, vid: c.json.versions?.[0]?.id };
  }
  count = await agentFixture(`${R}-count`, 'You are a QA5 test agent. When a skill is invoked, follow it exactly.');
  full = await agentFixture(`${R}-full`, 'You are a QA5 test agent. When a skill is invoked, follow it exactly.');
  for (let n = 1; n <= 49; n++) {
    const a = await api('PATCH', `/elitea_core/skill/prompt_lib/${PID}/${skills[n].id}`,
      { entity_version_id: Number(full.versionId), entity_type: 'agent', has_relation: true, skill_version_id: skills[n].vid });
    if (a.status >= 300) throw new Error(`attach ${sname(n)}: HTTP ${a.status} ${JSON.stringify(a.json).slice(0, 200)}`);
  }
  const pub = await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100`);
  publicBefore = new Set((pub.json?.items || []).map(s => s.name));
  await note('fixtures', { skills: 51, count: count.id, full: full.id });
});

await step(1, 'Agent -count: Skills shows 0/50 and no search box', async () => {
  await openAgent(count);
  const c = await counterIs('0/50');
  await shot('1');
  await expect('counter reads "0/50 skills added."', c === '0/50 skills added.', c);
  await expect('no search box above an empty list', (await loc('attachedSearch').count()) === 0, String(await loc('attachedSearch').count()));
});

await step(2, 'Attach skill 01 with + Skill: counter 1/50', async () => {
  await attach(1);
  const c = await counterIs('1/50');
  await shot('2');
  await expect('counter updates to 1/50 without a reload', c === '1/50 skills added.', c);
});

await step(3, 'Attach skills 02-05: counter 5/50', async () => {
  for (const n of [2, 3, 4, 5]) await attach(n);
  const c = await counterIs('5/50');
  await shot('3');
  await expect('counter reads 5/50', c === '5/50 skills added.', c);
});

await step(4, 'Remove skills 02 and 04: counter 3/50', async () => {
  await detach(2); await detach(4);
  const c = await counterIs('3/50');
  await shot('4');
  await expect('counter drops to 3/50 at once', c === '3/50 skills added.', c);
});

await step(5, 'Attach skills 06-10 (8 attached): still no search box', async () => {
  for (const n of [6, 7, 8, 9, 10]) await attach(n);
  const c = await counterIs('8/50');
  await shot('5');
  await expect('counter reads 8/50', c === '8/50 skills added.', c);
  await expect('no search box with 8 attached', (await loc('attachedSearch').count()) === 0, String(await loc('attachedSearch').count()));
});

await step(6, 'Attach skill 11 (9 attached): "Search attached skills" box appears above the list', async () => {
  await attach(11);
  const c = await counterIs('9/50');
  await shot('6');
  await expect('counter reads 9/50', c === '9/50 skills added.', c);
  const ph = (await loc('attachedSearch').count()) ? await loc('attachedSearch').first().getAttribute('placeholder') : null;
  await expect('a search box "Search attached skills" appears once more than 8 are attached', /search attached skills/i.test(ph || ''), String(ph), { defect: 'D4' });
});

await step(7, 'Attach skill 12 and reload: counter stays 10/50', async () => {
  await attach(12);
  await counterIs('10/50');
  await page.reload();
  const c = await counterIs('10/50');
  await shot('7');
  await expect('10/50 after the reload', c === '10/50 skills added.', c);
});

await step(8, 'Agent -full: counter 49/50 and + Skill is enabled', async () => {
  await openAgent(full);
  const c = await counterIs('49/50');
  await shot('8');
  await expect('counter reads 49/50', c === '49/50 skills added.', c);
  await expect('+ Skill is enabled below the limit', !(await loc('addBtn').isDisabled()), 'disabled=' + await loc('addBtn').isDisabled());
});

await step(9, 'Attach skill 50 with + Skill: counter 50/50, 50 skills listed', async () => {
  await attach(50);
  const c = await counterIs('50/50');
  const n = await loc('rows').count();
  await shot('9');
  await expect('counter reads 50/50', c === '50/50 skills added.', c);
  await expect('all 50 attached skills are listed', n === 50, String(n));
});

await step(10, 'At 50/50 the + Skill button is disabled', async () => {
  await shot('10', loc('section'));
  await expect('+ Skill is disabled at the limit', await loc('addBtn').isDisabled(), 'disabled=' + await loc('addBtn').isDisabled());
});

await step(11, 'Hover the disabled + Skill: tooltip "Maximum number of skills reached"', async () => {
  await loc('addBtn').locator('xpath=..').hover({ force: true });
  await wait(1500);
  const tip = (await loc('tooltip').allInnerTexts()).join(' | ');
  await shot('11');
  await expect('tooltip explains the limit', /Maximum number of skills reached/i.test(tip), tip || '(no tooltip)', { defect: 'D5' });
});

await step(12, 'Search the attached list by name: "ledger" → 1, "data" and "DATA" → 3, counter unchanged', async () => {
  const a = await searchAttached('ledger'), b = await searchAttached('data'), c = await searchAttached('DATA');
  await shot('12');
  const ok = a && a.length === 1 && a[0] === sname(12) && b && b.length === 3 && c && c.length === 3;
  await expect('name search filters as you type and ignores case', !!ok, JSON.stringify({ ledger: a, data: b?.length ?? null, DATA: c?.length ?? null }), { defect: 'D4' });
  await expect('counter still shows the total, not the filtered count', (await counterText()) === '50/50 skills added.', await counterText());
});

await step(13, 'Search by description only: "postgresql" → skill 33', async () => {
  const a = await searchAttached('postgresql');
  await shot('13');
  await expect('description text is searched too', !!(a && a.length === 1 && a[0] === sname(33)), JSON.stringify(a), { defect: 'D4' });
});

await step(14, 'Search "xyznonexistent12345": "No attached skills match your search."; clear → 50 again', async () => {
  const a = await searchAttached('xyznonexistent12345');
  const empty = a !== null && a.length === 0 && await loc('searchEmpty').isVisible().catch(() => false);
  await shot('14');
  const back = await searchAttached('');
  await expect('empty state message for no match', !!empty, JSON.stringify(a), { defect: 'D4' });
  await expect('clearing the search shows all 50 again', !!(back && back.length === 50), JSON.stringify(back?.length ?? null), { defect: 'D4' });
});

await step(15, 'Remove skill 50 at the limit: counter 49/50, + Skill enabled again', async () => {
  await detach(50);
  const c = await counterIs('49/50');
  await shot('15');
  await expect('counter drops to 49/50', c === '49/50 skills added.', c);
  await expect('+ Skill is enabled again below the limit', !(await loc('addBtn').isDisabled()), 'disabled=' + await loc('addBtn').isDisabled());
});

await step(16, 'Attach skill 51: back to 50/50 and disabled', async () => {
  await attach(51);
  const c = await counterIs('50/50');
  await shot('16');
  await expect('counter reads 50/50', c === '50/50 skills added.', c);
  await expect('+ Skill is disabled again', await loc('addBtn').isDisabled(), 'disabled=' + await loc('addBtn').isDisabled());
});

await step(17, 'Reload the full agent: 50/50 and 50 skills listed within 3 s', async () => {
  const t0 = Date.now();
  await page.reload();
  const c = await counterIs('50/50');
  const ms = Date.now() - t0;
  const n = await loc('rows').count();
  await shot('17');
  await expect('50/50 after the reload', c === '50/50 skills added.', c);
  await expect('50 skills listed', n === 50, String(n));
  await expect('the editor loads 50 skills within 3 s', ms < 3000, `${ms} ms`);
});

await step(18, 'Skills → Public → a skill → attach it to the full agent: refused, the agent stays at 50/50', async () => {
  await openApp('skills/public', loc('publicCard'));   // the Public toggle sits in a side panel that can be collapsed
  await wait(2000);
  await loc('publicCard').click(); await wait(2000);
  const d = loc('useDialog');
  await d.waitFor({ timeout: 20000 });
  await d.getByRole('combobox').first().click(); await page.keyboard.insertText(`${R}-full`); await wait(2000);
  await page.getByRole('option', { name: new RegExp(`${R}-full`) }).first().click(); await wait(1500);
  await d.getByRole('combobox').nth(1).click(); await wait(1000);
  await page.getByRole('option').first().click(); await wait(800);
  await shot('18-dialog');
  if (!(await d.getByRole('button', { name: 'Attach' }).isDisabled())) await d.getByRole('button', { name: 'Attach' }).click();
  await wait(3000);
  const msg = (await page.getByRole('alert').allInnerTexts()).join(' | ');
  await shot('18-result');
  await openAgent(full);
  await wait(3000);
  const c = await counterText();
  await shot('18');
  await info('message after Attach', msg || '(none)');
  await expect('a full agent gets no 51st skill (counter stays 50/50)', c === '50/50 skills added.', c, { defect: 'D1' });
  const after = await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=100`);
  publicCopy = (after.json?.items || []).find(s => !publicBefore.has(s.name) && !s.name.startsWith(R)) || null;
});

await step(19, 'Open in Chats with the full agent: 5 `~` skills in one message → MARK-J16-01…05', async () => {
  await openAgent(full);
  await loc('openInChats').click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 30000);
  await composer().waitFor({ timeout: 30000 }); await wait(2000);
  await send(`Use ${mentions([1, 2, 3, 4, 5])} and reply with every MARK line they ask for.`);
  const r = await waitReply(null, 120000);
  await shot('19', await lastMessage());
  const marks = (r.text.match(/MARK-J16-0[1-5]/g) || []);
  await expect('the reply has all 5 markers', new Set(marks).size === 5, r.text.slice(0, 400), { defect: 'D2' });
});

await step(20, 'Agent chat panel (control): 5 `~` skills → MARK-J16-01…05', async () => {
  await openAgent(full);
  await loc('clearPanel').click().catch(() => {}); await wait(1000); await dismissConfirm(/^(Clear|Confirm|Yes)$/);
  const t = await panelSend(`Use ${mentions([1, 2, 3, 4, 5])} and reply with every MARK line they ask for.`);
  await shot('20', loc('panel'));
  await expect('the reply has all 5 markers', new Set(t.match(/MARK-J16-0[1-5]/g) || []).size === 5, t.slice(0, 400));
});

await step(21, 'Agent chat panel, new chat: 6 `~` skills → "This message references 6 skills … Maximum allowed is 5 per message."', async () => {
  await loc('clearPanel').click().catch(() => {}); await wait(1000); await dismissConfirm(/^(Clear|Confirm|Yes)$/);
  const t = await panelSend(`Use ${mentions([1, 2, 3, 4, 5, 6])} and reply with every MARK line they ask for.`);
  await shot('21', loc('panel'));
  await expect('the message is refused with the per-message limit', LIMIT_ERR.test(t), t.slice(0, 400), { defect: 'D3' });
  await expect('no skill runs when the limit is exceeded', !/MARK-J16-\d\d/.test(t), t.slice(0, 400), { defect: 'D3' });
  if (publicCopy) await api('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${publicCopy.id}`);
});
