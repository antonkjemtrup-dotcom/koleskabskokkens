import type { Recipe } from '../data/types';
import { useStore } from '../store/store';
import { soonIds } from './expiry';
import { ownedIds, sortRecipes } from './match';
import { useToday } from './useToday';

/** Alt det, skærmene skal vide om køleskabet lige nu, samlet ét sted. */
export const useKitchen = () => {
  const { fridge, favorites } = useStore();
  const today = useToday();
  const owned = ownedIds(fridge);
  const soon = soonIds(fridge, today);
  return {
    today, owned, soon,
    sort: (list: readonly Recipe[], favoritesFirst = false) =>
      sortRecipes(list, { owned, soon, favorites: favoritesFirst ? favorites : [] }),
  };
};
