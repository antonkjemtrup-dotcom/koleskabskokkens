import { ingredient } from '../data/ingredients';
import type { Recipe } from '../data/types';
import { norm } from './find';

const textOf = (r: Recipe): string =>
  norm([r.title, ...r.ingredients.flatMap((x) => [ingredient(x.id).name, ...ingredient(x.id).aliases])].join(' '));

const cache = new Map<string, string>();

/** Alle ord skal findes i titel eller ingredienser: "kikærter spinat". */
export const searchRecipes = (list: readonly Recipe[], query: string): Recipe[] => {
  const words = norm(query).split(' ').filter(Boolean);
  if (!words.length) return [...list];
  return list.filter((r) => {
    const text = cache.get(r.id) ?? textOf(r);
    cache.set(r.id, text);
    return words.every((w) => text.includes(` ${w}`) || text.startsWith(w) || (w.length >= 4 && text.includes(w)));
  });
};
