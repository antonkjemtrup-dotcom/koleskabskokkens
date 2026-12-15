import { ingredient, isIngredientId, CATEGORIES } from '../data/ingredients';
import type { AppState, Category, FridgeItem, IngredientId, ItemKey, PlanEntry, ShopItem } from '../data/types';
import { isISODate } from '../lib/dates';
import { findIngredient, itemKey } from '../lib/find';

export const emptyState = (): AppState => ({
  version: 2,
  fridge: [],
  favorites: [],
  shopping: [],
  plan: {},
  consent: null,
  reminders: { enabled: false, lastShown: null },
});

type Raw = Record<string, unknown>;
const isRaw = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v);
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const strings = (v: unknown): string[] => list(v).filter((x): x is string => typeof x === 'string');

const uniqueByKey = <T extends { key: ItemKey }>(items: T[]): T[] =>
  [...new Map(items.map((x) => [x.key, x])).values()];

export const toFridgeItem = (text: string, expires: string | null = null): FridgeItem => {
  const id = findIngredient(text);
  const name = id ? ingredient(id).name : text.trim().replace(/\s+/g, ' ');
  return { key: itemKey(id, name), name, ingredientId: id, expires };
};

/** Kun til gemte id'er. Fritekst som "peber" må ikke ramme id'et for peberfrugt. */
export const fridgeItemFromId = (id: IngredientId): FridgeItem =>
  ({ key: id, name: ingredient(id).name, ingredientId: id, expires: null });

const readPlan = (v: unknown, idField: 'r' | 'recipeId'): Record<string, PlanEntry> => {
  const out: Record<string, PlanEntry> = {};
  for (const [day, p] of Object.entries(isRaw(v) ? v : {})) {
    const id = isRaw(p) ? p[idField] : null;
    if (isISODate(day) && typeof id === 'string') out[day] = { recipeId: id, done: (p as Raw).done === true };
  }
  return out;
};

const readShop = (v: unknown, f: { id: string; cat: string; qty: string; unit: string }): ShopItem[] =>
  uniqueByKey(list(v).filter(isRaw).flatMap((s): ShopItem[] => {
    if (typeof s.name !== 'string' || !s.name.trim()) return [];
    const rawId = s[f.id];
    const id = typeof rawId === 'string' && isIngredientId(rawId) ? rawId : findIngredient(s.name);
    const qty = s[f.qty];
    const known = typeof qty === 'number' && Number.isFinite(qty) && id !== null;
    const cat = s[f.cat] as Category;
    return [{
      key: itemKey(id, s.name),
      ingredientId: id,
      name: id ? ingredient(id).name : s.name,
      category: id ? ingredient(id).category : CATEGORIES.includes(cat) ? cat : 'Andet',
      qty: known ? qty : null,
      unit: known ? ingredient(id).unit : null,
      done: s.done === true,
    }];
  }));

/** Prototypens format (kk_state_v1). */
export const fromV1 = (v: unknown): AppState | null => {
  if (!isRaw(v)) return null;
  const c = v.consent;
  return {
    ...emptyState(),
    fridge: uniqueByKey(strings(v.fridge).map((f) => 
      f.startsWith('x:') ? toFridgeItem(f.slice(2)) : isIngredientId(f) ? fridgeItemFromId(f) : toFridgeItem(f))),
    favorites: [...new Set(strings(v.fav))],
    shopping: readShop(v.shop, { id: 'id', cat: 'cat', qty: 'q', unit: 'u' }),
    plan: readPlan(v.plan, 'r'),
    consent: isRaw(c) && c.age === true ? { age15: true, stats: c.stats === true, ads: false } : null,
  };
};

/** Læser kk_state_v2 felt for felt, så ødelagte data aldrig kan vælte appen. */
export const fromV2 = (v: unknown): AppState | null => {
  if (!isRaw(v) || v.version !== 2) return null;
  const c = v.consent;
  const r = isRaw(v.reminders) ? v.reminders : {};
  return {
    version: 2,
    fridge: uniqueByKey(list(v.fridge).filter(isRaw).flatMap((f) =>
      typeof f.name === 'string' && f.name.trim()
        ? [toFridgeItem(f.name, isISODate(f.expires) ? f.expires : null)] : [])),
    favorites: [...new Set(strings(v.favorites))],
    shopping: readShop(v.shopping, { id: 'ingredientId', cat: 'category', qty: 'qty', unit: 'unit' }),
    plan: readPlan(v.plan, 'recipeId'),
    consent: isRaw(c) && c.age15 === true ? { age15: true, stats: c.stats === true, ads: c.ads === true } : null,
    reminders: { enabled: r.enabled === true, lastShown: isISODate(r.lastShown) ? r.lastShown : null },
  };
};
