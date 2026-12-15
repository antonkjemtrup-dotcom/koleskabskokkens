import { expect, fridge, open, recipeTitles, shopItem, test } from './helpers';
import type { Page } from '@playwright/test';

const offer = (ingredient: string, store: string, price: number, product: string, validTo = '2026-12-18') =>
  ({ store, ingredient, product, price, validFrom: '2026-12-12', validTo });

const withOffers = async (page: Page, offers: unknown[]) => {
  await page.clock.install({ time: new Date('2026-12-15T17:00:00') });
  await page.route('**/offers.json', (r) => r.fulfill({ json: { offers } }));
};

const WEEK = [
  offer('løg', 'Testbutik', 9, 'Gule løg, 1 kg'),
  offer('log', 'Prøvekøb', 8.5, 'Rødløg, 500 g'),
  offer('linse', 'Testbutik', 10, 'Røde linser, 500 g'),
  offer('ris', 'Testbutik', 12, 'Jasminris, 1 kg', '2026-12-14'),
];

test('tilbud vises i Opskrifter, på detaljesiden og på indkøbslisten', async ({ page }) => {
  await withOffers(page, WEEK);
  await open(page, { fridge: fridge('pasta'), shopping: [shopItem('log', 2), shopItem('ris', 150)] }, 'opskrifter');
  const strip = page.getByRole('region', { name: 'På tilbud denne uge' });
  await expect(strip.getByRole('listitem')).toHaveCount(3);
  await expect(strip).toContainText('Gule løg, 1 kg9 kr.Testbutik til 18. dec');
  await expect(strip).not.toContainText('Jasminris');

  await page.goto('./#/opskrift/linsebolo');
  await expect(page.getByText('Løg er på tilbud i Testbutik')).toBeVisible();
  await expect(page.getByText('Løg er på tilbud i Prøvekøb')).toBeVisible();
  await expect(page.getByText('Røde linser, 500 g, 10 kr. til og med 18. dec')).toBeVisible();

  await page.goto('./#/indkob');
  await expect(page.getByRole('checkbox', { name: /^Løg/ })).toContainText('Tilbud: Testbutik 9 kr. og Prøvekøb 8,50 kr.');
  await expect(page.getByRole('checkbox', { name: /^Ris/ })).not.toContainText('Tilbud');
});

test('filteret Billigst nu', async ({ page }) => {
  await withOffers(page, WEEK);
  await open(page, { fridge: fridge('pasta', 'tomat', 'gulerod', 'hvid', 'pure') }, 'opskrifter');
  await page.getByRole('button', { name: 'Billigst nu' }).click();
  const titles = await recipeTitles(page);
  expect(titles[0]).toBe('Linsebolognese');
  for (const row of await page.locator('.recipe-row').all()) await expect(row).toContainText('Tilbud på');
  await page.getByRole('region', { name: 'På tilbud denne uge' }).getByRole('button', { name: /Røde linser/ }).click();
  await expect(page.getByRole('searchbox')).toHaveValue('Røde linser');
});

test('uden tilbud er der ingen tom sektion, og filteret forklarer hvorfor', async ({ page }) => {
  await withOffers(page, []);
  await open(page, {}, 'opskrifter');
  await expect(page.getByText('På tilbud denne uge')).toHaveCount(0);
  await page.getByRole('button', { name: 'Billigst nu' }).click();
  await expect(page.getByText('Der er ikke lagt tilbud ind for denne uge.')).toBeVisible();
});

test('en ødelagt tilbudsfil vælter ikke appen', async ({ page }) => {
  await page.route('**/offers.json', (r) => r.fulfill({ body: '{ikke json', contentType: 'application/json' }));
  await open(page, {}, 'opskrifter');
  expect((await recipeTitles(page)).length).toBeGreaterThan(50);
});
