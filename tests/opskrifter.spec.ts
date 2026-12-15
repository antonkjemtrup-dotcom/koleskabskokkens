import { expect, fridge, open, recipeTitles, test } from './helpers';

test('søgning i opskrifter', async ({ page }) => {
  await open(page, { fridge: fridge('kikaert') }, 'opskrifter');
  const search = page.getByRole('searchbox', { name: 'Søg i opskrifter' });
  const total = (await recipeTitles(page)).length;
  expect(total).toBeGreaterThanOrEqual(50);

  await search.fill('lasagne');
  expect((await recipeTitles(page)).sort()).toEqual(['Grøntsagslasagne', 'Klassisk lasagne']);
  await page.getByRole('group', { name: 'Filtre' }).getByRole('button', { name: 'Vegetar' }).click();
  expect(await recipeTitles(page)).toEqual(['Grøntsagslasagne']);

  await page.getByRole('button', { name: /^Grøntsagslasagne \d/ }).click();
  await page.goBack();
  await expect(search).toHaveValue('lasagne');

  await search.fill('findes ikke');
  await expect(page.getByText('Ingen opskrifter passer til “findes ikke” under Vegetar')).toBeVisible();
  await page.getByRole('button', { name: 'Ryd søgning' }).click();
  await page.getByRole('group', { name: 'Filtre' }).getByRole('button', { name: 'Alle' }).click();
  expect((await recipeTitles(page)).length).toBe(total);
});

test('søgning i ugeplanens ark', async ({ page }) => {
  await open(page, {}, 'ugeplan');
  await page.getByRole('button', { name: 'Vælg opskrift' }).first().click();
  await page.getByRole('searchbox').fill('ramen');
  await page.getByRole('dialog').getByRole('button', { name: /^Hurtig ramen/ }).click();
  await expect(page.getByRole('button', { name: 'Hurtig ramen med æg', exact: true })).toBeVisible();
});

test('tilbage fra en opskrift lander samme sted på listen', async ({ page }) => {
  await open(page, {}, 'opskrifter');
  const row = page.locator('.recipe-open').nth(40);
  await row.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  expect(y).toBeGreaterThan(1000);
  await row.click();
  await expect(page.getByRole('heading', { name: 'Sådan gør du' })).toBeVisible();
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(row).toBeInViewport();
});
