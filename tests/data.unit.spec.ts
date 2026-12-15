import { expect, test } from '@playwright/test';
import { INGREDIENTS, INGREDIENT_IDS, isIngredientId } from '../src/data/ingredients';
import { RECIPES } from '../src/data/recipes';
import { findIngredient, norm } from '../src/lib/find';
import { sumNeeds, putNeeds, putManual } from '../src/lib/merge';
import { formatQty } from '../src/lib/scale';
import { readFileSync } from 'node:fs';
import { activeOffers, formatPrice, parseOffers } from '../src/lib/offers';
import { searchRecipes } from '../src/lib/search';
import { addDays, dayName, daysBetween } from '../src/lib/dates';

test('50–150 opskrifter, mindst 40 % vegetar', () => {
  expect(RECIPES.length).toBeGreaterThanOrEqual(50);
  expect(RECIPES.length).toBeLessThanOrEqual(150);
  expect(RECIPES.filter((r) => r.tags.includes('vegetar')).length / RECIPES.length).toBeGreaterThanOrEqual(0.4);
});

test('alle opskrifter bruger kendte ingredienser med rigtig enhed', () => {
  for (const r of RECIPES) {
    for (const x of r.ingredients) {
      expect(isIngredientId(x.id), `${r.id}: ukendt ingrediens "${x.id}"`).toBe(true);
      expect(x.unit, `${r.id}: ${x.id}`).toBe(INGREDIENTS[x.id].unit);
      expect(x.qty, `${r.id}: ${x.id}`).toBeGreaterThan(0);
    }
    expect(new Set(r.ingredients.map((x) => x.id)).size, `${r.id}: samme ingrediens to gange`).toBe(r.ingredients.length);
  }
});

test('hver opskrift er komplet og har unikt id, titel og egne farver', () => {
  for (const key of [(r: typeof RECIPES[number]) => r.id, (r: typeof RECIPES[number]) => r.title, (r: typeof RECIPES[number]) => r.art.colors.join()]) {
    expect(new Set(RECIPES.map(key)).size).toBe(RECIPES.length);
  }
  for (const r of RECIPES) {
    expect(r.ingredients.length, r.id).toBeGreaterThanOrEqual(3);
    expect(r.ingredients.length, r.id).toBeLessThanOrEqual(8);
    expect(r.steps.length, r.id).toBeGreaterThanOrEqual(2);
    expect(r.minutes, r.id).toBeGreaterThan(0);
    expect(r.tags.includes('under-20'), r.id).toBe(r.minutes <= 20);
    for (const c of r.art.colors) expect(c).toMatch(/^#[0-9A-F]{6}$/i);
  }
});

test('vegetariske opskrifter har hverken kød eller fisk', () => {
  for (const r of RECIPES.filter((x) => x.tags.includes('vegetar'))) {
    for (const x of r.ingredients) {
      expect(INGREDIENTS[x.id].category, `${r.id}: ${x.id}`).not.toBe('Kød/Fisk');
      expect(['tun', 'makrel'], `${r.id}: ${x.id}`).not.toContain(x.id);
    }
  }
});

test('hver ingrediens har kategori og aliaser, og intet alias peger to steder hen', () => {
  const seen = new Map<string, string>();
  for (const id of INGREDIENT_IDS) {
    const { name, aliases, category } = INGREDIENTS[id];
    expect(category).toBeTruthy();
    expect(aliases.length, id).toBeGreaterThan(0);
    for (const a of new Set([norm(name), ...aliases])) {
      expect(a, id).toBe(norm(a));
      expect(seen.get(a), `"${a}" bruges af både ${seen.get(a)} og ${id}`).toBeUndefined();
      seen.set(a, id);
    }
  }
});

test('hele ord matcher: løg er ikke hvidløg', () => {
  expect(findIngredient('Løg')).toBe('log');
  expect(findIngredient(' HVIDLØG ')).toBe('hvid');
  expect(findIngredient('forårsløg')).toBe('foraar');
  expect(findIngredient('peber')).toBeNull();
  expect(findIngredient('gærløg')).toBeNull();
});

test('mængder lægges sammen og erstattes', () => {
  const needs = sumNeeds([
    { ingredientId: 'ris', qty: 150, unit: 'g' }, { ingredientId: 'log', qty: 1, unit: 'stk' }, { ingredientId: 'ris', qty: 150, unit: 'g' },
  ]);
  expect(needs).toEqual([{ ingredientId: 'ris', qty: 300, unit: 'g' }, { ingredientId: 'log', qty: 1, unit: 'stk' }]);
  const list = putNeeds(putNeeds(putManual([], 'jasminris'), needs), needs);
  expect(list.map((s) => [s.key, s.qty])).toEqual([['ris', 300], ['log', 1]]);
});

test('mængder skrives på dansk', () => {
  expect(formatQty(0.5, 'dåse')).toBe('½ dåse');
  expect(formatQty(1.5, 'dl')).toBe('1½ dl');
  expect(formatQty(2, 'dåse')).toBe('2 dåser');
  expect(formatQty(1, 'skiver')).toBe('1 skive');
  expect(formatQty(0.25, 'bundt')).toBe('½ bundt');
  expect(formatQty(7.5, 'g')).toBe('10 g');
  expect(formatQty(125, 'g')).toBe('130 g');
  for (const r of RECIPES) for (const x of r.ingredients) expect(formatQty(x.qty / 2, x.unit)).not.toMatch(/^0/);
});

test('søgning finder titel og ingrediens', () => {
  expect(searchRecipes(RECIPES, 'frikadeller').map((r) => r.id)).toContain('frikadeller');
  const both = searchRecipes(RECIPES, 'Kikærter  spinat');
  expect(both.map((r) => r.id)).toEqual(['kikaertekarry']);
  expect(searchRecipes(RECIPES, 'xyzzy')).toEqual([]);
  expect(searchRecipes(RECIPES, ' ')).toHaveLength(RECIPES.length);
});

test('datoer tåler årsskifte og sommertid', () => {
  expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  expect(addDays('2027-03-27', 2)).toBe('2027-03-29');
  expect(daysBetween('2027-03-27', '2027-03-29')).toBe(2);
  expect(dayName('2026-12-31', '2027-01-01')).toBe('I morgen');
});

test('public/offers.json er gyldig', () => {
  for (const f of ['public/offers.json', 'docs/offers.eksempel.json']) {
    expect(parseOffers(JSON.parse(readFileSync(f, 'utf8'))).errors, f).toEqual([]);
  }
});

test('fejl i tilbud forklares, og kun gyldige datoer er aktive', () => {
  const base = { store: 'Testbutik', ingredient: 'log', product: 'Løg', price: 9, validFrom: '2026-12-12', validTo: '2026-12-18' };
  const { offers, errors } = parseOffers({ offers: [base, { ...base, ingredient: 'enhjørning' }, { ...base, price: '9' }, { ...base, validTo: '2026-12-32' }, { ...base, validFrom: '2026-12-20' }] });
  expect(offers).toHaveLength(1);
  expect(errors).toHaveLength(4);
  expect(errors[0]).toContain('enhjørning');
  expect(parseOffers(null).errors).toHaveLength(1);
  for (const [day, n] of [['2026-12-11', 0], ['2026-12-12', 1], ['2026-12-18', 1], ['2026-12-19', 0]] as const) {
    expect(activeOffers(offers, day).size, day).toBe(n);
  }
  expect(formatPrice(9)).toBe('9 kr.');
  expect(formatPrice(12.5)).toBe('12,50 kr.');
});
