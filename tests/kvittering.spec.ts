import { expect, fridge, open, saved, test } from './helpers';
import type { Page } from '@playwright/test';

// Rigtig OCR i browseren tager tid.
test.setTimeout(90_000);

const scan = async (page: Page, file: string) => {
  await page.getByRole('button', { name: 'Scan kvittering' }).click();
  await page.getByLabel('Vælg billede').setInputFiles(`tests/fixtures/${file}.png`);
  await expect(page.getByRole('dialog', { name: 'Passer det her?' })).toBeVisible({ timeout: 60_000 });
  return {
    found: page.getByRole('list', { name: 'Fundne varer' }).getByRole('checkbox'),
    unknown: page.getByRole('list', { name: 'Ukendte linjer' }).getByRole('checkbox'),
  };
};

test('ren kvittering: intet tilføjes før bekræftelse, og ukendte er ikke valgt', async ({ page }) => {
  await open(page, { fridge: fridge('aeg') });
  const { found, unknown } = await scan(page, 'kvittering-ren');
  for (const n of ['Mælk', 'Æg', 'Løg', 'Hvidløg', 'Rugbrød']) {
    await expect(found.filter({ has: page.getByText(n, { exact: true }) })).toBeChecked();
  }
  await expect(found).toHaveCount(5);
  await expect(unknown).toHaveCount(1);
  await expect(unknown).toContainText(/toiletpapir/i);
  await expect(unknown).not.toBeChecked();
  expect((await saved(page)).fridge).toHaveLength(1);

  await found.filter({ hasText: 'Rugbrød' }).click();
  await unknown.click();
  await page.getByRole('button', { name: 'Tilføj 5 varer' }).click();
  await expect(page.getByRole('status').filter({ hasText: '4 varer tilføjet til køleskabet' })).toBeVisible();
  const s = await saved(page);
  expect(s.fridge.map((f) => f.ingredientId)).toEqual(['aeg', 'maelk', 'log', 'hvid', null]);
  expect(JSON.stringify(await page.evaluate(() => ({ ...localStorage })))).not.toContain('data:image');
});

test('forkortelser: HK.TOMATER og KYLLINGEBRYST 450G genkendes', async ({ page }) => {
  await open(page);
  const { found, unknown } = await scan(page, 'kvittering-forkortet');
  for (const n of ['Hakkede tomater', 'Kylling', 'Hakket oksekød', 'Revet ost', 'Peberfrugt']) {
    await expect(found.filter({ has: page.getByText(n, { exact: true }) })).toBeChecked();
  }
  await expect(found).toHaveCount(5);
  await expect(unknown.filter({ hasText: /ketchup/i })).not.toBeChecked();
  await page.keyboard.press('Escape');
  expect((await saved(page)).fridge).toEqual([]);
});

test('skævt foto kan læses', async ({ page }) => {
  await open(page);
  const { found } = await scan(page, 'kvittering-foto');
  for (const n of ['Pasta', 'Kikærter', 'Kokosmælk', 'Spinat', 'Gulerødder']) {
    await expect(found.filter({ has: page.getByText(n, { exact: true }) })).toBeChecked();
  }
});

test('en fil, der ikke er et billede, giver en forklaring', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Scan kvittering' }).click();
  await page.getByLabel('Vælg billede').setInputFiles({ name: 'x.png', mimeType: 'image/png', buffer: Buffer.from('nej') });
  await expect(page.getByRole('alert')).toContainText('kunne ikke læses');
});
