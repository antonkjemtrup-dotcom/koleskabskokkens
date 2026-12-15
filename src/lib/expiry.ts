import type { FridgeItem, IngredientId, ISODate } from '../data/types';
import { addDays, daysBetween } from './dates';

/** Varer, der udløber inden for så mange dage, er "Brug snart". */
export const SOON_DAYS = 3;

export const QUICK_DATES = [
  { label: 'I dag', days: 0 },
  { label: 'I morgen', days: 1 },
  { label: 'Om 3 dage', days: 3 },
  { label: 'Om en uge', days: 7 },
] as const;

type Dated = FridgeItem & { expires: ISODate };
const isDated = (f: FridgeItem): f is Dated => f.expires !== null;

/** Alt, der udløber snart eller allerede er udløbet. Tidligste først. */
export const soonItems = (fridge: readonly FridgeItem[], today: ISODate): Dated[] => {
  const limit = addDays(today, SOON_DAYS);
  return fridge.filter(isDated).filter((f) => f.expires <= limit).sort((a, b) => a.expires.localeCompare(b.expires));
};

/** Kun varer, der stadig kan bruges, må løfte en opskrift. */
export const soonIds = (fridge: readonly FridgeItem[], today: ISODate): Set<IngredientId> =>
  new Set(soonItems(fridge, today).flatMap((f) => (f.ingredientId && f.expires >= today ? [f.ingredientId] : [])));

export const expiryText = (expires: ISODate, today: ISODate): string => {
  const n = daysBetween(today, expires);
  if (n === 0) return 'udløber i dag';
  if (n === 1) return 'udløber i morgen';
  if (n > 1) return `udløber om ${n} dage`;
  return n === -1 ? 'udløb i går' : `udløb for ${-n} dage siden`;
};

export const joinNames = (names: readonly string[]): string =>
  names.length < 2 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} og ${names.at(-1)}`;
