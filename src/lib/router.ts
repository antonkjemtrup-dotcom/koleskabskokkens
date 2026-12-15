import { useSyncExternalStore } from 'react';

/** Hash-ruter: virker på GitHub Pages uden serveropsætning, og telefonens tilbageknap virker. */
export type Route =
  | { screen: 'koleskab' }
  | { screen: 'opskrifter' }
  | { screen: 'opskrift'; id: string }
  | { screen: 'ugeplan' }
  | { screen: 'indkob' }
  | { screen: 'juridisk'; page: string | null };

const parse = (hash: string): Route => {
  const [, screen, arg] = hash.split('/');
  switch (screen) {
    case 'opskrifter': return { screen };
    case 'opskrift': return arg ? { screen, id: decodeURIComponent(arg) } : { screen: 'opskrifter' };
    case 'ugeplan': return { screen };
    case 'indkob': return { screen };
    case 'juridisk': return { screen, page: arg || null };
    default: return { screen: 'koleskab' };
  }
};

let depth = 0;
const listeners = new Set<() => void>();
const onChange = () => { listeners.forEach((l) => l()); };
window.addEventListener('popstate', () => { depth = Math.max(0, depth - 1); onChange(); });

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const useRoute = (): Route => parse(useSyncExternalStore(subscribe, () => location.hash));

export const go = (path: string) => {
  const hash = `#/${path}`;
  if (location.hash === hash) { scrollTo(0, 0); return; }
  history.pushState(null, '', hash);
  depth += 1;
  onChange();
  scrollTo(0, 0);
};

/** Tilbage til forrige skærm, eller til `fallback`, hvis siden blev åbnet direkte. */
export const back = (fallback: string) => {
  if (depth > 0) history.back();
  else go(fallback);
};
