import { expect, fridge, open, test } from './helpers';

test.use({ serviceWorkers: 'allow' });

test('kan installeres: manifest og ikoner er på plads', async ({ page, request }) => {
  await page.goto('./');
  const href = await page.locator('link[rel=manifest]').getAttribute('href');
  const manifest = await (await request.get(href!)).json();
  expect(manifest).toMatchObject({ name: 'KøleskabsKokkens', lang: 'da', display: 'standalone', start_url: './', scope: './' });
  for (const icon of manifest.icons) expect((await request.get(icon.src)).ok(), icon.src).toBe(true);
  expect(manifest.icons.some((i: { purpose?: string }) => i.purpose === 'maskable')).toBe(true);
});

test('virker uden net efter første besøg', async ({ page, context }) => {
  await open(page, { fridge: fridge('aeg') });
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await page.reload();
  await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null)).toBe(true);
  await page.reload({ waitUntil: 'networkidle' });

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Fjern Æg' })).toBeVisible();
  await page.goto('./#/opskrift/dahl');
  await expect(page.getByRole('heading', { name: 'Cremet dahl' })).toBeVisible();
  expect(await page.evaluate(() => document.fonts.ready.then(() => document.fonts.check('16px "Familjen Grotesk Variable"')))).toBe(true);
});
