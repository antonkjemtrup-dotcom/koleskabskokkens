import { expect, fridge, open, recipeTitles, saved, test } from './helpers';

const NOW = new Date('2026-12-15T17:00:00');
test.beforeEach(async ({ page }) => { await page.clock.install({ time: NOW }); });

test('sæt, ret og fjern udløbsdato med hurtigvalg', async ({ page }) => {
  await open(page, { fridge: fridge('maelk', 'spinat') });
  const soon = page.getByRole('region', { name: 'Brug snart' });
  await expect(soon).toHaveCount(0);

  for (const [label, date] of [['I dag', '2026-12-15'], ['I morgen', '2026-12-16'], ['Om 3 dage', '2026-12-18'], ['Om en uge', '2026-12-22']] as const) {
    await page.getByRole('button', { name: /^Udløbsdato for Mælk/ }).click();
    await page.getByRole('dialog').getByRole('button', { name: label }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect((await saved(page)).fridge[0]?.expires).toBe(date);
    await expect(soon).toHaveCount(label === 'Om en uge' ? 0 : 1);
  }

  await page.getByRole('button', { name: /^Udløbsdato for Mælk/ }).click();
  await page.getByLabel('Anden dato').fill('2026-12-17');
  await page.getByRole('button', { name: 'Luk' }).click();
  await expect(soon).toContainText('udløber om 2 dage');
  await page.reload();
  await expect(soon).toContainText('Mælk');

  await soon.getByRole('button', { name: /^Mælk/ }).click();
  await page.getByRole('button', { name: 'Fjern udløbsdato' }).click();
  await expect(soon).toHaveCount(0);
  expect((await saved(page)).fridge[0]?.expires).toBeNull();
});

test('Brug snart ligger øverst, sorteret efter dato, og udløbne varer kan smides ud', async ({ page }) => {
  await open(page, { fridge: fridge('pasta', ['spinat', '2026-12-17'], ['maelk', '2026-12-13'], ['aeg', '2026-12-15'], ['ost', '2027-01-20']) });
  const soon = page.getByRole('region', { name: 'Brug snart' });
  expect(await soon.locator('li b').allTextContents()).toEqual(['Mælk', 'Æg', 'Spinat']);
  const y = async (name: string) => (await page.getByRole('heading', { name }).boundingBox())!.y;
  expect(await y('Brug snart')).toBeLessThan(await y('Hurtig-tilføj'));
  await expect(soon).toContainText('udløb for 2 dage siden');
  await soon.getByRole('button', { name: 'Smid ud: Mælk' }).click();
  expect((await saved(page)).fridge.map((f) => f.key)).not.toContain('maelk');

  await soon.getByRole('button', { name: 'Find opskrift med Spinat' }).click();
  await expect(page.getByRole('searchbox')).toHaveValue('Spinat');
  for (const row of await page.locator('.recipe-row').all()) await expect(row).toContainText('Redder');
});

test('opskrifter med varer, der snart udløber, markeres og sorteres højere', async ({ page }) => {
  const base = ['aeg', 'pasta', 'log', 'tomat', 'hvid'] as const;
  await open(page, { fridge: fridge(...base, 'linse') }, 'opskrifter');
  const before = await recipeTitles(page);
  await expect(page.getByText(/^Redder/)).toHaveCount(0);

  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('kk_state_v2')!);
    s.fridge.find((f: { key: string }) => f.key === 'linse').expires = '2026-12-16';
    localStorage.setItem('kk_state_v2', JSON.stringify(s));
  });
  await page.reload();
  const after = await recipeTitles(page);
  expect(after[0]).toBe('Linsebolognese');
  expect(after.indexOf('Linsesuppe med citron')).toBeLessThan(before.indexOf('Linsesuppe med citron'));
  await expect(page.locator('.recipe-row').first()).toContainText('Redder røde linser');

  await page.locator('.recipe-open').first().click();
  await expect(page.getByRole('list', { name: 'Ingredienser' })).toContainText('udløber i morgen');
});

test('udløbne varer løfter ikke opskrifter', async ({ page }) => {
  await open(page, { fridge: fridge(['linse', '2026-12-14']) }, 'opskrifter');
  await expect(page.getByText(/^Redder/)).toHaveCount(0);
});

test.describe('påmindelser', () => {
  const stub = (answer: string) => `
    window.__vist = JSON.parse(sessionStorage.getItem('vist') || '[]');
    class N { constructor(t, o) { window.__vist.push(t + ' | ' + o.body); sessionStorage.setItem('vist', JSON.stringify(window.__vist)); }
      static get permission() { return sessionStorage.getItem('tilladt') || 'default'; }
      static async requestPermission() { sessionStorage.setItem('tilladt', '${answer}'); return '${answer}'; } }
    Object.defineProperty(window, 'Notification', { value: N, configurable: true });`;
  const shown = (page: import('@playwright/test').Page) => page.evaluate(() => (window as unknown as { __vist: string[] }).__vist);

  test('vises én gang om dagen, når appen åbnes', async ({ page }) => {
    await page.addInitScript(stub('granted'));
    await open(page, { fridge: fridge(['spinat', '2026-12-16']) });
    expect(await shown(page)).toEqual([]);
    await page.getByRole('switch', { name: /Påmind mig/ }).check();
    await expect.poll(() => shown(page)).toEqual(['Brug snart: Spinat | Spinat udløber i morgen. Åbn appen, og find en opskrift.']);
    await page.reload();
    await page.waitForTimeout(200);
    expect(await shown(page)).toHaveLength(1);

    await page.clock.setFixedTime(new Date('2026-12-16T08:00:00'));
    await page.reload();
    await expect.poll(() => shown(page)).toHaveLength(2);
  });

  test('et nej fra telefonen forklares', async ({ page }) => {
    await page.addInitScript(stub('denied'));
    await open(page, { fridge: fridge(['spinat', '2026-12-16']) });
    await page.getByRole('switch', { name: /Påmind mig/ }).click();
    await expect(page.getByText('Telefonen har sagt nej')).toBeVisible();
    await expect(page.getByRole('switch', { name: /Påmind mig/ })).not.toBeChecked();
    expect((await saved(page)).reminders.enabled).toBe(false);
  });
});
