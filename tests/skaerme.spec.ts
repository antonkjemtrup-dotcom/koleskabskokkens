import AxeBuilder from '@axe-core/playwright';
import { expect, fridge, open, shopItem, test } from './helpers';
import type { Page } from '@playwright/test';

/** Alle skærme i lys og mørk: skærmbillede, vandret overløb, trykflader og WCAG AA. */
const STATE = {
  fridge: [...fridge('aeg', 'pasta', 'log', ['tomat', '2026-12-22'], ['spinat', '2026-12-16'], ['maelk', '2026-12-13']),
    { key: 'x:hjemmelavet hyldeblomstsaft fra mormor', name: 'Hjemmelavet hyldeblomstsaft fra mormor', ingredientId: null, expires: null }],
  favorites: ['dahl'],
  shopping: [shopItem('ris', 300), shopItem('log', 3), shopItem('cremef', 1), shopItem('okse', 300), shopItem('hvid', 4, true)],
  plan: { '2026-12-15': { recipeId: 'dahl', done: true }, '2026-12-16': { recipeId: 'sodkartkarry', done: false }, '2026-12-18': { recipeId: 'fiskefilet', done: false } },
};
const OFFERS = { offers: [
  { store: 'Testbutik', ingredient: 'log', product: 'Gule løg, 1 kg', price: 9, validFrom: '2026-12-12', validTo: '2026-12-18' },
  { store: 'Prøvekøb', ingredient: 'ris', product: 'Jasminris, 1 kg', price: 12.5, validFrom: '2026-12-12', validTo: '2026-12-18' },
  { store: 'Testbutik', ingredient: 'kylling', product: 'Kyllingebrystfilet, 450 g', price: 35, validFrom: '2026-12-12', validTo: '2026-12-18' },
] };

const check = async (page: Page, name: string, project: string) => {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.screenshot({ path: `tests/screenshots/${name}-${project}.png` });
  await page.screenshot({ path: `tests/screenshots/${name}-${project}-hel.png`, fullPage: true });

  const layout = await page.evaluate(() => {
    const scope = document.querySelector('dialog[open]') ?? document;
    const small = [...scope.querySelectorAll<HTMLElement>('button, a, select, input:not([type=checkbox]):not(.sr-only)')]
      .filter((e) => !e.closest('p') && e.getClientRects().length)
      .map((e) => ({ e, r: e.getBoundingClientRect() }))
      .filter(({ r }) => r.height < 43.5 || r.width < 43.5)
      .map(({ e, r }) => `${e.getAttribute('aria-label') ?? e.textContent} ${r.width}x${r.height}`);
    const cut = [...scope.querySelectorAll<HTMLElement>('button, h1, h2, h3, p, span, b')]
      .filter((e) => !e.closest('.sr-only, .offers ul') && e.getClientRects().length)
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
      .map((e) => e.textContent);
    return { wide: document.documentElement.scrollWidth - innerWidth, small, cut };
  });
  expect(layout, name).toEqual({ wide: 0, small: [], cut: [] });

  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.failureSummary}`).join(' | ')}`), name).toEqual([]);
};

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-15T17:00:00'));
  await page.route('**/offers.json', (r) => r.fulfill({ json: OFFERS }));
});

for (const [name, path] of [
  ['koleskab', ''], ['opskrifter', 'opskrifter'], ['opskrift', 'opskrift/linsebolo'], ['ugeplan', 'ugeplan'],
  ['indkob', 'indkob'], ['juridisk', 'juridisk'], ['privatliv', 'juridisk/privatliv'],
] as const) {
  test(`skærm: ${name}`, async ({ page }, info) => {
    await open(page, STATE, path);
    await check(page, name, info.project.name);
    // Sidste element må ikke ligge skjult bag faste knapper.
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    const gap = await page.evaluate(() => {
      const main = document.querySelector('main')!;
      const last = [...main.children].filter((e) => !e.matches('.cta-bar, dialog')).at(-1)!;
      const bar = document.querySelector('.cta') ?? document.querySelector('.tabs')!;
      return bar.getBoundingClientRect().top - last.getBoundingClientRect().bottom;
    });
    expect(gap).toBeGreaterThanOrEqual(0);
  });
}

test('skærm: tomme lister', async ({ page }, info) => {
  await open(page);
  await check(page, 'tom-koleskab', info.project.name);
  await page.goto('./#/indkob');
  await check(page, 'tom-indkob', info.project.name);
  await page.goto('./#/ugeplan');
  await check(page, 'tom-ugeplan', info.project.name);
});

test('ark: samtykke, vælg opskrift, bekræft, udløbsdato og scan', async ({ page }, info) => {
  await open(page, { ...STATE, consent: null });
  await check(page, 'ark-samtykke', info.project.name);
  await page.getByRole('switch', { name: /15 år/ }).check();
  await page.getByRole('button', { name: 'Gem valg' }).click();

  await page.getByRole('button', { name: /^Udløbsdato for Hakkede/ }).click();
  await check(page, 'ark-udloeb', info.project.name);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Scan kvittering' }).click();
  await check(page, 'ark-scan', info.project.name);
  await page.keyboard.press('Escape');

  await page.goto('./#/ugeplan');
  await page.getByRole('button', { name: 'Vælg opskrift' }).first().click();
  await check(page, 'ark-vaelg', info.project.name);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Ryd uge' }).click();
  await check(page, 'ark-bekraeft', info.project.name);
});

test('små skærme og stor tekst giver ikke vandret rul', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, STATE);
  await page.addStyleTag({ content: 'html{font-size:125%}' });
  for (const p of ['', 'opskrifter', 'opskrift/sodkartkarry', 'ugeplan', 'indkob', 'juridisk/tilgaengelighed']) {
    await page.goto(`./#/${p}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), p).toBe(0);
  }
});
