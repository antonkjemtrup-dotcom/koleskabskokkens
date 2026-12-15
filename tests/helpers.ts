import { expect, test as base, type Page } from '@playwright/test';
import { INGREDIENTS } from '../src/data/ingredients';
import type { AppState, IngredientId, ShopItem } from '../src/data/types';

/** Enhver konsolfejl, uventet undtagelse eller fejlet hentning vælter testen. */
export const test = base.extend<{ noErrors: void }>({
  noErrors: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`konsol: ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`undtagelse: ${e.message}`));
    page.on('requestfailed', (r) => {
      // Afbrudt af sideskift er ikke en fejl.
      if (r.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(`netværk: ${r.url()} ${r.failure()?.errorText}`);
    });
    page.on('request', (r) => {
      if (!/^(http:\/\/localhost:4173|data:|blob:)/.test(r.url())) errors.push(`tredjepart: ${r.url()}`);
    });
    await use();
    expect(errors).toEqual([]);
  }, { auto: true }],
});
export { expect };

export const fridge = (...ids: (IngredientId | [IngredientId, string])[]): AppState['fridge'] =>
  ids.map((x) => {
    const [id, expires] = typeof x === 'string' ? [x, null] : x;
    return { key: id, name: INGREDIENTS[id].name, ingredientId: id, expires };
  });

export const shopItem = (id: IngredientId, qty: number | null = null, done = false): ShopItem => ({
  key: id, ingredientId: id, name: INGREDIENTS[id].name, category: INGREDIENTS[id].category,
  qty, unit: qty === null ? null : INGREDIENTS[id].unit, done,
});

/** Åbner appen med kendte data. Samtykke er givet, medmindre andet er sat. */
export const open = async (page: Page, state: Partial<AppState> = {}, path = '') => {
  const full: AppState = {
    version: 2, fridge: [], favorites: [], shopping: [], plan: {},
    consent: { age15: true, stats: false, ads: false },
    reminders: { enabled: false, lastShown: null },
    ...state,
  };
  await page.addInitScript((s) => {
    if (sessionStorage.getItem('test-klar')) return;
    sessionStorage.setItem('test-klar', '1');
    localStorage.setItem('kk_state_v2', s);
  }, JSON.stringify(full));
  await page.goto(`./#/${path}`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
};

export const saved = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem('kk_state_v2') ?? 'null') as AppState);

export const tab = (page: Page, name: string) =>
  page.getByRole('navigation', { name: 'Hovedmenu' }).getByRole('button', { name }).click();

export const recipeTitles = (page: Page) =>
  page.getByRole('list', { name: 'Opskrifter' }).locator('.recipe-text b').allTextContents();
