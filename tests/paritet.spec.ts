import { expect, fridge, open, recipeTitles, saved, shopItem, tab, test } from './helpers';

test.describe('cookie-samtykke', () => {
  test('knapperne er låst, til 15+ er slået til, og arket kan ikke lukkes', async ({ page }) => {
    await page.goto('./');
    const sheet = page.getByRole('dialog', { name: 'Før vi går i gang' });
    await expect(sheet).toBeVisible();
    const buttons = ['Afvis statistik', 'Accepter alle', 'Gem valg'];
    for (const b of buttons) await expect(sheet.getByRole('button', { name: b })).toBeDisabled();

    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await page.mouse.click(195, 20);
    await expect(sheet).toBeVisible();

    await sheet.getByRole('switch', { name: /fyldt 15/ }).check();
    for (const b of buttons) await expect(sheet.getByRole('button', { name: b })).toBeEnabled();
    await sheet.getByRole('button', { name: 'Afvis statistik' }).click();
    await expect(sheet).toBeHidden();
    expect((await saved(page)).consent).toEqual({ age15: true, stats: false, ads: false });

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Dit køleskab' })).toBeVisible();
    await expect(sheet).toBeHidden();
  });

  test('privatlivspolitikken kan læses før samtykke', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('button', { name: 'privatlivspolitikken' }).click();
    await expect(page.getByRole('dialog', { name: 'Privatlivspolitik' })).toContainText('lokalt på din enhed');
    await page.getByRole('button', { name: 'Tilbage til dine valg' }).click();
    await expect(page.getByRole('dialog', { name: 'Før vi går i gang' })).toBeVisible();
  });

  test('første besøg får standardvarer', async ({ page }) => {
    await page.goto('./');
    expect((await saved(page)).fridge.map((f) => f.key)).toEqual(['aeg', 'pasta', 'log', 'tomat']);
  });
});

test.describe('køleskab', () => {
  test('tilføj, dubletter, aliaser og slet', async ({ page }) => {
    await open(page);
    const input = page.getByRole('combobox', { name: 'Tilføj ingrediens' });
    const items = page.getByRole('list', { name: 'Varer i køleskabet' }).getByRole('listitem');
    await expect(page.getByText('Køleskabet er tomt')).toBeVisible();
    await expect(page.getByRole('button', { name: /^Find aftensmad nu/ })).toBeDisabled();

    for (const t of ['Løg', ' gule  LØG ', 'rødløg', 'Løg']) { await input.fill(t); await input.press('Enter'); }
    await expect(items).toHaveCount(1);
    await expect(items).toContainText('Løg');
    await expect(items).not.toContainText('Hvidløg');

    await input.fill('hvidløg'); await input.press('Enter');
    await expect(items).toHaveCount(2);

    await input.fill('Dragefrugt'); await input.press('Enter');
    await expect(page.getByRole('status').filter({ hasText: 'indgår ikke i vores opskrifter' })).toBeVisible();
    await input.fill('dragefrugt'); await input.press('Enter');
    await expect(items).toHaveCount(3);
    await input.fill('   '); await input.press('Enter');
    await expect(items).toHaveCount(3);

    await page.getByRole('button', { name: 'Fjern Løg' }).click();
    await page.getByRole('button', { name: 'Fjern Dragefrugt' }).click();
    await expect(items).toHaveCount(1);
    await expect(items).toContainText('Hvidløg');
  });

  test('hurtig-chips, bedste match og fast knap med antal', async ({ page }) => {
    await open(page, { fridge: fridge('aeg', 'pasta', 'log', 'tomat') });
    await page.getByRole('button', { name: 'Hvidløg', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Hvidløg', exact: true })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Fjern Hvidløg' })).toBeVisible();
    await expect(page.getByRole('button', { name: /4 af 6 ingredienser/ }).first()).toBeVisible();
    const cta = page.getByRole('button', { name: /^Find aftensmad nu \([1-9]\d*\)$/ });
    await expect(cta).toBeInViewport();
    await cta.click();
    await expect(page.getByRole('heading', { name: 'Opskrifter' })).toBeVisible();
  });

  test('genindlæsning bevarer data', async ({ page }) => {
    await open(page);
    await page.getByRole('combobox').fill('mælk');
    await page.getByRole('combobox').press('Enter');
    await page.reload();
    await expect(page.getByRole('button', { name: 'Fjern Mælk' })).toBeVisible();
  });
});

test.describe('opskrifter', () => {
  test('filtre og favoritter øverst', async ({ page }) => {
    await open(page, { fridge: fridge('aeg', 'pasta', 'log', 'tomat') }, 'opskrifter');
    const filters = page.getByRole('group', { name: 'Filtre' });
    const all = await recipeTitles(page);
    expect(all.length).toBeGreaterThanOrEqual(8);

    await filters.getByRole('button', { name: 'Favoritter' }).click();
    await expect(page.getByText('Tryk på hjertet')).toBeVisible();
    await filters.getByRole('button', { name: 'Alle' }).click();

    const last = all.at(-1)!;
    await page.getByRole('button', { name: `${last} som favorit` }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Gemt som favorit' })).toBeVisible();
    expect((await recipeTitles(page))[0]).toBe(last);
    await filters.getByRole('button', { name: 'Favoritter' }).click();
    expect(await recipeTitles(page)).toEqual([last]);

    const facts = page.locator('.recipe-row .facts');
    await filters.getByRole('button', { name: 'Vegetar' }).click();
    for (const t of await facts.allTextContents()) expect(t).toContain('Vegetar');
    await filters.getByRole('button', { name: 'SU-venlig' }).click();
    for (const t of await facts.allTextContents()) expect(t).toContain('SU-venlig');
    await filters.getByRole('button', { name: 'Under 20 min' }).click();
    for (const t of await facts.allTextContents()) expect(Number.parseInt(t, 10)).toBeLessThanOrEqual(20);
  });

  test('portioner, trin og manglende varer, der kan trykkes to gange', async ({ page }) => {
    await open(page, { fridge: fridge('pasta', 'tomat', 'log', 'hvid') }, 'opskrift/onepot');
    const ing = page.getByRole('list', { name: 'Ingredienser' }).getByRole('listitem');
    await expect(page.getByText('Du har 4 ud af 6 ingredienser')).toBeVisible();
    await expect(ing.filter({ hasText: 'Pasta' })).toContainText('200 g');
    await expect(ing.filter({ hasText: 'Parmesan' })).toContainText('mangler');

    const more = page.getByRole('button', { name: 'Flere' });
    const fewer = page.getByRole('button', { name: 'Færre' });
    await more.click(); await more.click();
    await expect(more).toBeDisabled();
    await expect(ing.filter({ hasText: 'Pasta' })).toContainText('400 g');
    const add = page.getByRole('button', { name: 'Tilføj 2 manglende til indkøbsliste' });
    await add.click(); await add.click();
    expect((await saved(page)).shopping.map((s) => [s.key, s.qty])).toEqual([['parm', 60], ['basil', 1]]);

    await fewer.click(); await fewer.click(); await fewer.click();
    await expect(fewer).toBeDisabled();
    await expect(ing.filter({ hasText: 'Pasta' })).toContainText('100 g');
    await fewer.page().getByRole('button', { name: /^Tilføj 2 manglende/ }).click();
    expect((await saved(page)).shopping.map((s) => [s.key, s.qty])).toEqual([['parm', 15], ['basil', 0.25]]);

    const step = page.getByRole('checkbox', { name: /^Trin 1/ });
    await step.click();
    await expect(step).toBeChecked();
    await step.click();
    await expect(step).not.toBeChecked();

    await page.getByRole('button', { name: 'Tilbage' }).click();
    await expect(page.getByRole('heading', { name: 'Opskrifter' })).toBeVisible();
  });

  test('har du alt, vises ingen indkøbsknap', async ({ page }) => {
    await open(page, { fridge: fridge('tort', 'tomat', 'ost', 'peber') }, 'opskrift/tpizza');
    await expect(page.getByText('Du har alt, du skal bruge')).toBeVisible();
    await expect(page.getByRole('button', { name: /manglende/ })).toHaveCount(0);
  });

  test('ukendt opskrift i linket viser listen', async ({ page }) => {
    await open(page, {}, 'opskrift/findes-ikke');
    await expect(page.getByRole('heading', { name: 'Opskrifter' })).toBeVisible();
  });

  test('telefonens tilbageknap går tilbage til den skærm, man kom fra', async ({ page }) => {
    await open(page, { fridge: fridge('aeg') });
    await page.getByRole('list', { name: 'Bedste match' }).locator('.recipe-open').first().click();
    await expect(page.getByRole('heading', { name: 'Sådan gør du' })).toBeVisible();
    await page.goBack();
    await expect(page.getByRole('heading', { name: 'Dit køleskab' })).toBeVisible();
  });
});

test.describe('ugeplan', () => {
  test.beforeEach(async ({ page }) => { await page.clock.install({ time: new Date('2026-12-15T17:00:00') }); });

  test('vælg, markér lavet og ryd med bekræftelse', async ({ page }) => {
    await open(page, { shopping: [shopItem('ris', 150)] }, 'ugeplan');
    const days = page.getByRole('list', { name: 'De næste 7 dage' }).locator('> li');
    await expect(days).toHaveCount(7);
    await expect(days.nth(0)).toContainText('I dag15. dec');
    await expect(days.nth(1)).toContainText('I morgen16. dec');
    await expect(days.nth(2)).toContainText('Torsdag17. dec');

    await days.nth(0).getByRole('button', { name: 'Vælg opskrift' }).click();
    await page.getByRole('dialog').getByRole('button', { name: /^Shakshuka/ }).click();
    await expect(days.nth(0)).toContainText('Shakshuka');
    await expect(page.getByText('0 lavet færdig, 1 tilbage')).toBeVisible();
    await page.getByRole('checkbox', { name: 'Markér Shakshuka som lavet' }).click();
    await expect(page.getByText('1 lavet færdig, 0 tilbage')).toBeVisible();

    await page.getByRole('button', { name: 'Ryd uge' }).click();
    await page.getByRole('button', { name: 'Annuller' }).click();
    await expect(days.nth(0)).toContainText('Shakshuka');
    await page.getByRole('button', { name: 'Ryd uge' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Ryd uge' }).click();
    await expect(days.nth(0)).toContainText('Vælg opskrift');
    expect((await saved(page)).shopping).toHaveLength(1);
  });

  test('samlet indkøbsliste lægger samme ingrediens sammen og kan trykkes to gange', async ({ page }) => {
    const plan = {
      '2026-12-15': { recipeId: 'dahl', done: false },
      '2026-12-16': { recipeId: 'wok', done: false },
      '2026-12-17': { recipeId: 'dahl', done: true },
    };
    await open(page, { plan, fridge: fridge('log') }, 'ugeplan');
    const make = page.getByRole('button', { name: 'Lav samlet indkøbsliste' });
    await make.click();
    await expect(page.getByText(/lagt sammen på tværs af dage/)).toBeVisible();
    await make.click();
    const shop = Object.fromEntries((await saved(page)).shopping.map((s) => [s.key, s.qty]));
    expect(shop).toEqual({ linse: 150, kokos: 1, hvid: 4, karry: 2, ris: 300, kylling: 300, wok: 300, soja: 3 });
  });

  test('ugen rykker ved midnat, mens appen er åben', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-31T23:59:40'));
    await open(page, { plan: { '2027-01-01': { recipeId: 'dahl', done: false } } }, 'ugeplan');
    const first = page.getByRole('list', { name: 'De næste 7 dage' }).locator('> li').first();
    await expect(first).toContainText('I dag31. dec');
    await page.clock.setFixedTime(new Date('2027-01-01T00:00:10'));
    await page.clock.runFor(31_000);
    await expect(first).toContainText('I dag1. jan');
    await expect(first).toContainText('Cremet dahl');
  });
});

test.describe('indkøbsliste', () => {
  test('én række pr. ingrediens, kategorier, Fundet og ryd', async ({ page }) => {
    await open(page, {}, 'indkob');
    const input = page.getByRole('combobox', { name: 'Tilføj vare' });
    for (const t of ['parmigiano', 'Toiletpapir', 'toiletpapir']) { await input.fill(t); await input.press('Enter'); }
    await expect(page.getByRole('list', { name: 'Mejeri' }).getByRole('checkbox')).toHaveCount(1);
    await expect(page.getByRole('list', { name: 'Andet' }).getByRole('checkbox')).toHaveCount(1);

    await page.goto('./#/opskrift/onepot');
    await page.getByRole('button', { name: /^Tilføj 6 manglende/ }).click();
    await tab(page, 'Indkøb');
    const parm = page.getByRole('checkbox', { name: /Parmesan/ });
    await expect(parm).toHaveCount(1);
    await expect(parm).toContainText('30 g');

    await input.fill('parmesan'); await input.press('Enter');
    await expect(parm).toHaveCount(1);
    await expect(parm).toContainText('30 g');

    await parm.click();
    await expect(page.getByRole('list', { name: 'Fundet' })).toContainText('Parmesan');
    await page.getByRole('button', { name: 'Ryd afkrydsede varer' }).click();
    await expect(parm).toHaveCount(0);
    await expect(page.getByRole('list', { name: 'Fundet' })).toHaveCount(0);
  });
});

test.describe('juridisk og GDPR', () => {
  test('seks sider med pladsholdere', async ({ page }) => {
    await open(page, {}, 'indkob');
    await page.getByRole('button', { name: 'Juridisk og privatliv' }).click();
    for (const t of ['Privatlivspolitik', 'Vilkår for brug', 'Cookiepolitik', 'Refusionspolitik', 'Tilgængelighedserklæring', 'Om os']) {
      await page.getByRole('button', { name: t }).click();
      await expect(page.getByRole('heading', { level: 1, name: t })).toBeVisible();
      await page.getByRole('button', { name: 'Juridisk', exact: true }).click();
    }
    await page.getByRole('button', { name: 'Privatlivspolitik' }).click();
    await expect(page.getByText('[FIRMANAVN]')).toBeVisible();
  });

  test('samtykke kan ændres bagefter', async ({ page }) => {
    await open(page, {}, 'juridisk');
    await page.getByRole('button', { name: 'Cookie-indstillinger' }).click();
    await page.getByRole('switch', { name: /Anonym statistik/ }).check();
    await page.getByRole('button', { name: 'Gem valg' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect((await saved(page)).consent?.stats).toBe(true);
  });

  test('slet alle data genindlæser ikke standardvarer', async ({ page }) => {
    await open(page, {
      fridge: fridge('aeg'), favorites: ['dahl'], shopping: [shopItem('ris')], plan: { '2026-12-15': { recipeId: 'dahl', done: false } },
    }, 'juridisk');
    await page.getByRole('button', { name: 'Slet alle mine data' }).click();
    await page.getByRole('button', { name: 'Slet alt' }).click();
    await expect(page.getByRole('dialog', { name: 'Før vi går i gang' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('dialog', { name: 'Før vi går i gang' })).toBeVisible();
    expect(await saved(page)).toMatchObject({ fridge: [], favorites: [], shopping: [], plan: {}, consent: null });
  });
});

test('ark lukker ved tryk udenfor og Escape, og fokus flyttes ind og tilbage', async ({ page }) => {
  await open(page, {}, 'ugeplan');
  const opener = page.getByRole('button', { name: 'Vælg opskrift' }).first();
  const sheet = page.getByRole('dialog', { name: 'Vælg opskrift' });
  await opener.click();
  await expect(sheet).toBeVisible();
  expect(await page.evaluate(() => document.activeElement?.closest('dialog') !== null)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(opener).toBeFocused();
  await opener.click();
  await page.mouse.click(195, 30);
  await expect(sheet).toBeHidden();
});

test('data fra prototypen (kk_state_v1) flyttes med', async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('kk_state_v2')) return;
    localStorage.setItem('kk_seeded_v1', '1');
    localStorage.setItem('kk_state_v1', JSON.stringify({
      fridge: ['aeg', 'peber', 'x:Sennepsglas', 42], fav: ['dahl'],
      shop: [{ k: 'ris', id: 'ris', name: 'Ris', cat: 'Kolonial', q: 150, u: 'g', done: true }, { k: 'x:sæbe', id: null, name: 'Sæbe', cat: 'Andet', q: null, u: null, done: false }],
      plan: { '2026-12-15': { r: 'dahl', done: true } }, consent: { stats: true, age: true },
    }));
  });
  await page.goto('./');
  await expect(page.getByRole('button', { name: 'Fjern Sennepsglas' })).toBeVisible();
  const s = await saved(page);
  expect(s.fridge.map((f) => f.name)).toEqual(['Æg', 'Peberfrugt', 'Sennepsglas']);
  expect(s.favorites).toEqual(['dahl']);
  expect(s.shopping).toMatchObject([{ key: 'ris', qty: 150, unit: 'g', done: true }, { key: 'x:sæbe', category: 'Andet' }]);
  expect(s.plan).toEqual({ '2026-12-15': { recipeId: 'dahl', done: true } });
  expect(s.consent).toEqual({ age15: true, stats: true, ads: false });
  expect(await page.evaluate(() => localStorage.getItem('kk_state_v1'))).toBeNull();
});

test('ødelagte data vælter ikke appen', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('kk_state_v2', '{"version":2,"fridge":"nej","plan":[1],"shopping":[{"name":5}]'));
  await page.goto('./');
  await expect(page.getByRole('heading', { name: 'Dit køleskab' })).toBeVisible();
});
