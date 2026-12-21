// UJ-AGENT-011 — Use a teammate's agent as a Viewer: read it, switch versions, chat — never change it · journey doc journeys/agent/UJ-AGENT-011-viewer-agent.md · run: ./run.sh UJ-AGENT-011
// SPEC j11-viewer-agent — UJ-AGENT-011: use a teammate's agent as a Viewer: read, switch versions, chat, never change it
// Journey:  JOURNEYS-PLAN-NEXT5.md J11 (UJ-AGENT-011) · feature agents · written 2026-12-10 by AksanaBakovets
// Repro:    RUN_PID=21 ./run.sh 11   (Viewer project; ./envcheck.sh first)
// Needs:    Viewer project 21 with an existing agent that has >=2 versions: 53 "QA SDLC Copilot" (base draft, V1 published).
//           Nothing can be seeded as Viewer (Q2 of the plan): read-only fixture, no Ref: VIEW-n markers.
// Fixtures: none created. Read-only use of agent 53.
// Known:    D13 (Viewer sees enabled Save As Version / Cancel / Edit with AI / Delete — steps 1-2), D14 (name/description/instructions
//           are editable for a Viewer — steps 2, 5), a save accepted for a Viewer would be a new defect, only if the server saves a Viewer's edit (step 5). Cause: pages/agents/EditApplication.tsx:190 isReadOnlyView ignores application.update.
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png · evidence/j11.json
const VPID = '21', AID = '53', ANAME = 'QA SDLC Copilot';
const instr = () => page.locator('textarea').filter({ hasText: /# Role/ }).first();
const bar = (name) => page.getByRole('button', { name, exact: false });
const versionTxt = async () => (await page.getByTestId('version-selector-trigger').innerText().catch(() => '')).trim();
let origText = '';

await step(0, 'Precondition: an agent with 2 versions visible in Viewer project 21', async () => {
  await openApp(`agents/all/${AID}`, page.getByText(ANAME).first());
  await expect('the project is the Viewer project (QA TEAM)', (await page.getByText('QA TEAM').count()) > 0, page.url());
  await expect('agent 53 opens for the Viewer', (await page.getByText(ANAME).count()) > 0, ANAME);
  await shot('0-agent');
});

await step(1, 'Open the agent as Viewer: no enabled Save / Save As Version / Discard', async () => {
  const save = page.getByTestId('agent-save-button');
  await expect('Save is disabled', await save.isDisabled().catch(() => true), 'save disabled');
  const sav = bar(/Save As Version/i);
  await expect('Save As Version is hidden or disabled', (await sav.count()) === 0 || await sav.first().isDisabled(), `count ${await sav.count()}`, { defect: 'D13' });
  const cancel = bar(/^Cancel$/);
  await expect('Cancel/Discard is hidden or disabled', (await cancel.count()) === 0 || await cancel.first().isDisabled(), `count ${await cancel.count()}`, { defect: 'D13' });
});

await step(2, 'Action bar: no Edit with AI, no Delete / Publish; fields read-only', async () => {
  await expect('no Edit with AI', (await bar(/Edit with AI/i).count()) === 0, `count ${await bar(/Edit with AI/i).count()}`, { defect: 'D13' });
  await expect('no Delete', (await bar(/delete entity/i).count()) === 0, `count ${await bar(/delete entity/i).count()}`, { defect: 'D13' });
  const name = page.getByTestId('agent-name-input');
  const ro = await name.evaluate(e => e.readOnly || e.disabled).catch(() => null);
  await expect('name field is read-only', ro === true, `readOnly/disabled=${ro}`, { defect: 'D14' });
});

await step(3, 'Switch the version dropdown to the other version', async () => {
  const before = await versionTxt();
  await page.getByTestId('version-selector-trigger').click();
  await page.getByRole('option').or(page.getByRole('menuitem')).filter({ hasText: /^V1$|V1/ }).first().click({ timeout: 15000 });
  await wait(1500);
  const after = await versionTxt();
  await shot('3-switched');
  await expect('the selector now shows V1', /V1/.test(after), `${before} -> ${after}`);
});

await step(4, 'Chat with the agent', async () => {
  await page.getByTestId('chat-with-agent-button').click({ timeout: 5000 }).catch(() => {});
  await wait(1500);
  await send('Say hello in one short sentence.');
  const r = await waitReply(/\S/);
  await shot('4-reply', await lastMessage());
  await expect('the agent answers the Viewer', r.text.trim().length > 0 && !/requires the current execution path|error/i.test(r.text), r.text.slice(-200));
});

await step(5, 'Try to edit the agent (name field) and save with Ctrl+S; reload shows the original', async () => {
  await openApp(`agents/all/${AID}`, page.getByText(ANAME).first());
  const box = page.getByTestId('agent-name-input');
  const ro = await box.evaluate(e => e.readOnly || e.disabled);
  await box.click({ force: true });
  await page.keyboard.press('End');
  await page.keyboard.type(' QA5X');
  await page.keyboard.press('Control+s');
  await wait(2000);
  await page.getByTestId('agent-save-button').click({ timeout: 5000 }).catch(() => {});   // the real Save click, as a user would
  await wait(1500);
  const toastTxt = await page.locator('[role=alert],[class*=toast i],[class*=snack i],[data-testid*=toast]').allInnerTexts().catch(() => []);
  info('UI feedback after Save', toastTxt);
  await shot('5-after-edit');
  // leave and come back with in-app clicks (a hard reload of a dirty form raises a beforeunload prompt that blocks the runner)
  const saveEnabled = await page.getByTestId('agent-save-button').isEnabled().catch(() => false);
  await page.getByTestId('shell-elitea-agents').click();
  await page.getByRole('button', { name: 'Confirm', exact: true }).click({ timeout: 8000 }).catch(() => {});   // the app's own unsaved-changes modal
  await wait(2500);
  await openApp(`agents/all/${AID}`, page.getByTestId('agent-name-input'));   // by id: an accepted save renames the card, so an exact-name card click never matches
  await page.getByTestId('agent-name-input').waitFor({ timeout: 30000 });
  await wait(1500);
  const again = await page.getByTestId('agent-name-input').inputValue();
  if (again.includes('QA5X')) {   // server accepted a Viewer's save: restore the teammate's agent
    const b = page.getByTestId('agent-name-input');
    await b.fill(ANAME); await page.keyboard.press('Control+s'); await wait(2000);
    await page.getByTestId('agent-save-button').click({ timeout: 5000 }).catch(() => {}); await wait(2500);
    info('restored teammate agent name', await b.inputValue());
  }
  info('Save enabled after typing as Viewer', saveEnabled);
  await expect('the name field is read-only for a Viewer', ro === true, `readOnly/disabled=${ro}`, { defect: 'D14' });
  await expect('after reload the name is unchanged (server refused the save)', again === ANAME, `name after reload: "${again}"`);
});
