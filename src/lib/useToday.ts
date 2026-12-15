import { useSyncExternalStore } from 'react';
import { toISO } from './dates';

const subscribe = (l: () => void) => {
  const timer = setInterval(l, 30_000);
  document.addEventListener('visibilitychange', l);
  return () => { clearInterval(timer); document.removeEventListener('visibilitychange', l); };
};

/** Dagens dato. Skifter af sig selv ved midnat, og når appen vågner. */
export const useToday = () => useSyncExternalStore(subscribe, () => toISO(new Date()));
