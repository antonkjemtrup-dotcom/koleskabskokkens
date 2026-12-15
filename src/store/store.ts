import { useSyncExternalStore } from 'react';
import { recipeById } from '../data/recipes';
import type { AppState, Consent, IngredientId, ISODate, ItemKey, Reminders } from '../data/types';
import { weekFrom } from '../lib/dates';
import { missingFrom, ownedIds } from '../lib/match';
import { putManual, putNeeds, sumNeeds, type Need } from '../lib/merge';
import { emptyState, fridgeItemFromId, fromV1, fromV2, toFridgeItem } from './migrate';

const KEY = 'kk_state_v2';
const KEY_V1 = 'kk_state_v1';
/** Sat, når standardvarerne har været vist én gang. Samme nøgle som i prototypen. */
const SEEDED = 'kk_seeded_v1';
const STARTER: IngredientId[] = ['aeg', 'pasta', 'log', 'tomat'];

const read = (key: string): unknown => {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; }
};

const load = (): AppState => {
  const v2 = fromV2(read(KEY));
  if (v2) return v2;
  const s = fromV1(read(KEY_V1)) ?? emptyState();
  let seeded = false;
  try { seeded = localStorage.getItem(SEEDED) !== null; } catch { /* privat tilstand */ }
  if (!seeded && !s.fridge.length) s.fridge = STARTER.map(fridgeItemFromId);
  return s;
};

let state = emptyState();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** Det eneste sted, der skriver til localStorage. */
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    localStorage.setItem(SEEDED, '1');
    localStorage.removeItem(KEY_V1);
  } catch { /* fuld eller blokeret lagring: appen virker videre uden at gemme */ }
};

const update = (patch: Partial<AppState>) => {
  state = { ...state, ...patch };
  save();
  emit();
};

export const initStore = () => {
  state = load();
  save();
  // To åbne faner må ikke overskrive hinanden.
  window.addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === null) { state = fromV2(read(KEY)) ?? emptyState(); emit(); }
  });
};

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const getState = () => state;
export const useStore = () => useSyncExternalStore(subscribe, getState);

/* ---------- handlinger ---------- */

/** Returnerer den tilføjede vare, eller null hvis teksten er tom. */
export const addToFridge = (text: string) => {
  if (!text.trim()) return null;
  const item = toFridgeItem(text);
  const isNew = !state.fridge.some((f) => f.key === item.key);
  if (isNew) update({ fridge: [...state.fridge, item] });
  return { item, isNew };
};

/** Returnerer, hvor mange der var nye. */
export const addManyToFridge = (texts: readonly string[]): number => {
  const have = new Set(state.fridge.map((f) => f.key));
  const fresh = texts.map((t) => toFridgeItem(t)).filter((f) => !have.has(f.key) && have.add(f.key));
  if (fresh.length) update({ fridge: [...state.fridge, ...fresh] });
  return fresh.length;
};

export const removeFromFridge = (key: ItemKey) => update({ fridge: state.fridge.filter((f) => f.key !== key) });

export const setExpiry = (key: ItemKey, expires: ISODate | null) =>
  update({ fridge: state.fridge.map((f) => (f.key === key ? { ...f, expires } : f)) });
export const setReminders = (reminders: Reminders) => update({ reminders });

/** Returnerer true, hvis opskriften nu er favorit. */
export const toggleFavorite = (id: string): boolean => {
  const on = !state.favorites.includes(id);
  update({ favorites: on ? [...state.favorites, id] : state.favorites.filter((f) => f !== id) });
  return on;
};

export const addNeeds = (needs: readonly Need[]) => update({ shopping: putNeeds(state.shopping, needs) });
export const addToShopping = (text: string) => { if (text.trim()) update({ shopping: putManual(state.shopping, text) }); };
export const toggleShopItem = (key: ItemKey) =>
  update({ shopping: state.shopping.map((s) => (s.key === key ? { ...s, done: !s.done } : s)) });
export const clearDoneItems = () => update({ shopping: state.shopping.filter((s) => !s.done) });

export const planRecipe = (day: ISODate, recipeId: string) =>
  update({ plan: { ...state.plan, [day]: { recipeId, done: false } } });
export const togglePlanDone = (day: ISODate) => {
  const p = state.plan[day];
  if (p) update({ plan: { ...state.plan, [day]: { ...p, done: !p.done } } });
};
const withoutDays = (days: readonly ISODate[]) =>
  Object.fromEntries(Object.entries(state.plan).filter(([d]) => !days.includes(d)));
export const unplan = (day: ISODate) => update({ plan: withoutDays([day]) });
export const clearWeek = (today: ISODate) => update({ plan: withoutDays(weekFrom(today)) });

/** Ugens manglende varer, lagt sammen på tværs af dage. Returnerer antal varer. */
export const shopForWeek = (today: ISODate): number => {
  const owned = ownedIds(state.fridge);
  const needs = sumNeeds(weekFrom(today).flatMap((d) => {
    const p = state.plan[d];
    const r = p && !p.done ? recipeById(p.recipeId) : undefined;
    return r ? missingFrom(r, owned, 2) : [];
  }));
  if (needs.length) addNeeds(needs);
  return needs.length;
};

export const setConsent = (c: Omit<Consent, 'age15'>) => update({ consent: { age15: true, ...c } });

/** Sletter alt. SEEDED bliver sat i save(), så standardvarerne ikke kommer igen. */
export const wipeAll = () => {
  try { localStorage.removeItem(KEY); } catch { /* intet at slette */ }
  update(emptyState());
};
