import type { FridgeItem, IngredientId, Recipe } from '../data/types';
import { scale } from './scale';
import type { Need } from './merge';

export interface Match { have: number; total: number; ratio: number }

export const ownedIds = (fridge: readonly FridgeItem[]): Set<IngredientId> =>
  new Set(fridge.flatMap((f) => (f.ingredientId ? [f.ingredientId] : [])));

export const matchOf = (r: Recipe, owned: ReadonlySet<IngredientId>): Match => {
  const have = r.ingredients.filter((x) => owned.has(x.id)).length;
  const total = r.ingredients.length;
  return { have, total, ratio: have / total };
};

/** En opskrift er "mulig nu", når du har mindst halvdelen. */
export const isPossible = (m: Match): boolean => m.ratio >= 0.5;

export const missingFrom = (r: Recipe, owned: ReadonlySet<IngredientId>, persons: number): Need[] =>
  r.ingredients
    .filter((x) => !owned.has(x.id))
    .map((x) => ({ ingredientId: x.id, qty: scale(x.qty, persons), unit: x.unit }));

/** Favoritter først, derefter bedste match. Stabil ved lighed. */
export const sortRecipes = (
  list: readonly Recipe[], owned: ReadonlySet<IngredientId>, favorites: readonly string[] = [],
): Recipe[] => {
  const rank = new Map(list.map((r) => [r.id, matchOf(r, owned).ratio]));
  const fav = new Set(favorites);
  return [...list].sort((a, b) =>
    Number(fav.has(b.id)) - Number(fav.has(a.id)) || rank.get(b.id)! - rank.get(a.id)!);
};
