import type { Recipe } from '../types';
import { dansk } from './dansk';
import { gryder } from './gryder';
import { haandmad } from './haandmad';
import { klassikere } from './klassikere';
import { ovn } from './ovn';
import { pasta } from './pasta';
import { supper } from './supper';

export const RECIPES: readonly Recipe[] = [...klassikere, ...pasta, ...gryder, ...dansk, ...ovn, ...haandmad, ...supper];

const byId = new Map(RECIPES.map((r) => [r.id, r]));
export const recipeById = (id: string): Recipe | undefined => byId.get(id);
