import { useSyncExternalStore } from 'react';
import { isIngredientId } from '../data/ingredients';
import type { IngredientId, ISODate, Offer, Recipe } from '../data/types';
import { isISODate } from './dates';
import { findIngredient } from './find';
import { useToday } from './useToday';

export type ActiveOffers = ReadonlyMap<IngredientId, readonly Offer[]>;

type Raw = Record<string, unknown>;

/** Læser offers.json. "ingredient" må være et id ("log") eller et navn ("løg"). Ugyldige rækker samles i errors. */
export const parseOffers = (json: unknown): { offers: Offer[]; errors: string[] } => {
  const offers: Offer[] = [];
  const errors: string[] = [];
  const rows = (json as Raw | null)?.offers;
  if (!Array.isArray(rows)) return { offers, errors: ['"offers" mangler eller er ikke en liste'] };
  rows.forEach((r: Raw, n) => {
    const fail = (why: string) => errors.push(`Tilbud ${n + 1}: ${why}`);
    if (typeof r !== 'object' || r === null) return fail('er ikke et objekt');
    const { store, ingredient, product, price, validFrom, validTo } = r;
    const id = typeof ingredient === 'string' ? (isIngredientId(ingredient) ? ingredient : findIngredient(ingredient)) : null;
    if (typeof store !== 'string' || !store.trim()) return fail('"store" mangler');
    if (!id) return fail(`kender ikke ingrediensen "${String(ingredient)}"`);
    if (typeof product !== 'string' || !product.trim()) return fail('"product" mangler');
    if (typeof price !== 'number' || !(price > 0)) return fail('"price" skal være et tal over 0');
    if (!isISODate(validFrom) || !isISODate(validTo)) return fail('datoer skal skrives som 2026-12-31');
    if (validFrom > validTo) return fail('"validFrom" ligger efter "validTo"');
    offers.push({ store: store.trim(), ingredientId: id, product: product.trim(), price, validFrom, validTo });
  });
  return { offers, errors };
};

export const activeOffers = (offers: readonly Offer[], today: ISODate): ActiveOffers => {
  const out = new Map<IngredientId, Offer[]>();
  for (const o of offers) {
    if (o.validFrom <= today && today <= o.validTo) out.set(o.ingredientId, [...(out.get(o.ingredientId) ?? []), o]);
  }
  return out;
};

export const formatPrice = (kr: number): string =>
  `${Number.isInteger(kr) ? kr : kr.toFixed(2).replace('.', ',')} kr.`;

export const offerCount = (r: Recipe, offers: ActiveOffers): number => r.ingredients.filter((x) => offers.has(x.id)).length;

/** "Billigst nu": retter med tilbud, hvor mest muligt er på tilbud eller allerede i køleskabet. */
export const cheapestFirst = (list: readonly Recipe[], offers: ActiveOffers, owned: ReadonlySet<IngredientId>): Recipe[] => {
  const covered = (r: Recipe) => r.ingredients.filter((x) => offers.has(x.id) || owned.has(x.id)).length / r.ingredients.length;
  return list.filter((r) => offerCount(r, offers) > 0)
    .sort((a, b) => covered(b) - covered(a) || offerCount(b, offers) - offerCount(a, offers));
};

/* ---------- hentning ---------- */

let all: readonly Offer[] = [];
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const loadOffers = async () => {
  try {
    const res = await fetch('./offers.json', { cache: 'no-cache' });
    if (!res.ok) return;
    all = parseOffers(await res.json()).offers;
    listeners.forEach((l) => l());
  } catch { /* uden net og uden gemt kopi: appen virker uden tilbud */ }
};

export const useOffers = (): ActiveOffers => activeOffers(useSyncExternalStore(subscribe, () => all), useToday());
