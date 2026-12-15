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

interface Ranking {
  owned: ReadonlySet<IngredientId>;
  soon?: ReadonlySet<IngredientId>;
  favorites?: readonly string[];
}

export const usesSoon = (r: Recipe, soon: ReadonlySet<IngredientId>): IngredientId[] =>
  r.ingredients.flatMap((x) => (soon.has(x.id) ? [x.id] : []));

/**
 * Favoritter først, derefter bedste match. En vare, der snart udløber, løfter opskriften
 * som en fjerdedel af et fuldt match, så mad reddes, uden at umulige retter havner øverst.
 */
export const sortRecipes = (list: readonly Recipe[], { owned, soon = new Set(), favorites = [] }: Ranking): Recipe[] => {
  const rank = new Map(list.map((r) => {
    const n = usesSoon(r, soon).length;
    return [r.id, matchOf(r, owned).ratio + (n ? 0.15 + 0.1 * n : 0)];
  }));
  const fav = new Set(favorites);
  return [...list].sort((a, b) =>
    Number(fav.has(b.id)) - Number(fav.has(a.id)) || rank.get(b.id)! - rank.get(a.id)!);
};
