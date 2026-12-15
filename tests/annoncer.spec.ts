import { readFileSync } from 'node:fs';
import { expect, open, saved, test } from './helpers';

test('personlige annoncer er slået fra som standard og kan vælges til', async ({ page }) => {
  await page.goto('./');
  const ads = page.getByRole('switch', { name: /Personlige annoncer/ });
  await expect(ads).not.toBeChecked();
  await page.getByRole('switch', { name: /15 år/ }).check();
  await page.getByRole('button', { name: 'Gem valg' }).click();
  expect((await saved(page)).consent).toEqual({ age15: true, stats: false, ads: false });

  await page.goto('./#/juridisk');
  await page.getByRole('button', { name: 'Cookie-indstillinger' }).click();
  await ads.check();
  await page.getByRole('button', { name: 'Gem valg' }).click();
  expect((await saved(page)).consent?.ads).toBe(true);
});

test('annoncepladsen viser intet og findes ikke på opskriftens side', async ({ page }) => {
  await open(page, { consent: { age15: true, stats: true, ads: true } }, 'opskrifter');
  for (const p of ['opskrifter', 'indkob', 'opskrift/dahl']) {
    await page.goto(`./#/${p}`);
    await expect(page.getByRole('complementary', { name: 'Annonce' })).toHaveCount(0);
  }
  expect(readFileSync('src/screens/RecipeDetail.tsx', 'utf8')).not.toContain('AdSlot');
});
