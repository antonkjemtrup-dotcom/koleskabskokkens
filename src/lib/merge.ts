import { ingredient } from '../data/ingredients';
import type { IngredientId, ShopItem, Unit } from '../data/types';
import { findIngredient, itemKey } from './find';

export interface Need { ingredientId: IngredientId; qty: number; unit: Unit }

/** Samme ingrediens på tværs af retter bliver til én samlet mængde. */
export const sumNeeds = (needs: readonly Need[]): Need[] => {
  const sum = new Map<IngredientId, Need>();
  for (const n of needs) {
    const prev = sum.get(n.ingredientId);
    sum.set(n.ingredientId, prev ? { ...prev, qty: prev.qty + n.qty } : n);
  }
  return [...sum.values()];
};

/** Erstatter mængden, hvis varen findes. Derfor kan samme knap trykkes flere gange. */
export const putNeeds = (list: readonly ShopItem[], needs: readonly Need[]): ShopItem[] => {
  const out = [...list];
  for (const n of needs) {
    const at = out.findIndex((s) => s.key === n.ingredientId);
    if (at >= 0) out[at] = { ...out[at]!, qty: n.qty, unit: n.unit, done: false };
    else {
      const { name, category } = ingredient(n.ingredientId);
      out.push({ key: n.ingredientId, ingredientId: n.ingredientId, name, category, qty: n.qty, unit: n.unit, done: false });
    }
  }
  return out;
};

export const putManual = (list: readonly ShopItem[], text: string): ShopItem[] => {
  const id = findIngredient(text);
  const key = itemKey(id, text);
  if (list.some((s) => s.key === key)) return list.map((s) => (s.key === key ? { ...s, done: false } : s));
  const base = id ? ingredient(id) : { name: text.trim().replace(/\s+/g, ' '), category: 'Andet' as const };
  return [...list, { key, ingredientId: id, name: base.name, category: base.category, qty: null, unit: null, done: false }];
};
