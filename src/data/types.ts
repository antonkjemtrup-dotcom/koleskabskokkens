import type { IngredientId } from './ingredients';

export type { IngredientId };

/* ---------- Faste data (følger med appen) ---------- */

export type Category = 'Grønt' | 'Mejeri' | 'Kolonial' | 'Kød/Fisk' | 'Andet';

/** Hver ingrediens har præcis én enhed, så mængder altid kan lægges sammen. */
export type Unit =
  | 'g' | 'dl' | 'spsk' | 'tsk' | 'stk' | 'fed' | 'skiver'
  | 'dåse' | 'bundt' | 'bakke' | 'terning';

export interface Ingredient {
  name: string;
  category: Category;
  unit: Unit;
  /** Små bogstaver. Samme alias må ikke bruges af to ingredienser (testes). */
  aliases: readonly string[];
  /** Forkortelser, der kun ses på kvitteringer, fx "hk.tomater". */
  receipt?: readonly string[];
}

export interface RecipeIngredient {
  id: IngredientId;
  /** Mængde til 2 personer. */
  qty: number;
  unit: Unit;
}

export type RecipeTag = 'vegetar' | 'su-venlig' | 'under-20';

export type Vessel = 'tallerken' | 'skål' | 'pande' | 'bræt' | 'fad';
export type FoodShape = 'drys' | 'pasta' | 'ris' | 'suppe' | 'skiver' | 'stykker' | 'rund' | 'rulle';

export interface PlateArt {
  vessel: Vessel;
  food: FoodShape;
  /** baggrund, bund, pynt 1, pynt 2. Unik pr. opskrift (testes). */
  colors: readonly [string, string, string, string];
}

export interface Recipe {
  id: string;
  title: string;
  minutes: number;
  tags: readonly RecipeTag[];
  ingredients: readonly RecipeIngredient[];
  steps: readonly string[];
  art: PlateArt;
}

/** Lokal dato, "2026-12-15". */
export type ISODate = string;

/** Læses fra public/offers.json, som opdateres i hånden hver uge. Se README. */
export interface Offer {
  store: string;
  ingredientId: IngredientId;
  /** Varens navn i tilbudsavisen, fx "Gule løg, 1 kg". */
  product: string;
  /** Kroner. */
  price: number;
  validFrom: ISODate;
  validTo: ISODate;
}

/* ---------- Brugerens data (kun på enheden) ---------- */

/** Ingrediens-id, eller "x:" + normaliseret tekst for egne varer. Én nøgle = én række. */
export type ItemKey = string;

export interface FridgeItem {
  key: ItemKey;
  name: string;
  ingredientId: IngredientId | null;
  expires: ISODate | null;
}

export interface ShopItem {
  key: ItemKey;
  name: string;
  ingredientId: IngredientId | null;
  category: Category;
  qty: number | null;
  unit: Unit | null;
  done: boolean;
}

export interface PlanEntry {
  recipeId: string;
  done: boolean;
}

export interface Consent {
  age15: true;
  stats: boolean;
  ads: boolean;
}

export interface Reminders {
  enabled: boolean;
  lastShown: ISODate | null;
}

/** Gemmes samlet under nøglen kk_state_v2. */
export interface AppState {
  version: 2;
  fridge: FridgeItem[];
  favorites: string[];
  shopping: ShopItem[];
  plan: Record<ISODate, PlanEntry>;
  consent: Consent | null;
  reminders: Reminders;
}
