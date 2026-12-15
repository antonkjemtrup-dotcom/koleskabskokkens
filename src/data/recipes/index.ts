import type { Recipe } from '../types';
import { klassikere } from './klassikere';

export const RECIPES: readonly Recipe[] = [...klassikere];

const byId = new Map(RECIPES.map((r) => [r.id, r]));
export const recipeById = (id: string): Recipe | undefined => byId.get(id);
