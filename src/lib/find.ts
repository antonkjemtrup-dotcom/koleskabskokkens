import { INGREDIENTS, INGREDIENT_IDS } from '../data/ingredients';
import type { IngredientId, ItemKey } from '../data/types';

export const norm = (s: string): string => s.trim().toLowerCase().replace(/\s+/g, ' ');

const byAlias = new Map<string, IngredientId>();
for (const id of INGREDIENT_IDS) {
  byAlias.set(norm(INGREDIENTS[id].name), id);
  for (const a of INGREDIENTS[id].aliases) byAlias.set(a, id);
}

/** Kun hele ord matcher: "løg" finder aldrig "hvidløg". */
export const findIngredient = (text: string): IngredientId | null => byAlias.get(norm(text)) ?? null;

export const itemKey = (id: IngredientId | null, name: string): ItemKey => id ?? `x:${norm(name)}`;
