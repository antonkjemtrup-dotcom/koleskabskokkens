import type { INGREDIENTS } from '../ingredients';
import type { IngredientId, PlateArt, Recipe, RecipeIngredient, Vessel, FoodShape } from '../types';

/** Ingrediens til 2 personer. Forkert id eller enhed er en kompileringsfejl. */
export const i = <K extends IngredientId>(
  id: K, qty: number, unit: (typeof INGREDIENTS)[K]['unit'],
): RecipeIngredient => ({ id, qty, unit });

export const art = (
  vessel: Vessel, food: FoodShape, ...colors: [string, string, string, string]
): PlateArt => ({ vessel, food, colors });

interface RecipeInput extends Omit<Recipe, 'tags'> {
  vegetar?: boolean;
  su?: boolean;
}

/** "Under 20 min" regnes ud af tiden, så mærke og tid aldrig kan modsige hinanden. */
export const recipe = ({ vegetar, su, ...r }: RecipeInput): Recipe => ({
  ...r,
  tags: [
    ...(vegetar ? ['vegetar' as const] : []),
    ...(su ? ['su-venlig' as const] : []),
    ...(r.minutes <= 20 ? ['under-20' as const] : []),
  ],
});
