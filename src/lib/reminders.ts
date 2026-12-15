import { useEffect } from 'react';
import type { ISODate } from '../data/types';
import { getState, setReminders } from '../store/store';
import { expiryText, joinNames, soonItems } from './expiry';

export const canNotify = () => 'Notification' in window;

const show = async (title: string, body: string) => {
  const options = { body, tag: 'brug-snart', icon: './icon-192.png', lang: 'da' };
  try {
    // Android viser kun notifikationer, der sendes gennem service workeren.
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg?.active) await reg.showNotification(title, options);
    else new Notification(title, options);
  } catch { /* telefonen tillader det ikke lige nu: "Brug snart" vises stadig i appen */ }
};

/** Højst én påmindelse om dagen, og kun mens appen er åben. Baggrunds-push kræver en server. */
const remind = (today: ISODate) => {
  const { reminders, fridge } = getState();
  if (!reminders.enabled || reminders.lastShown === today) return;
  if (!canNotify() || Notification.permission !== 'granted') return;
  const items = soonItems(fridge, today).filter((f) => f.expires >= today);
  if (!items.length) return;
  setReminders({ enabled: true, lastShown: today });
  void show(`Brug snart: ${joinNames(items.slice(0, 3).map((f) => f.name))}`,
    `${items[0]!.name} ${expiryText(items[0]!.expires, today)}. Åbn appen, og find en opskrift.`);
};

export const useReminders = (today: ISODate, enabled: boolean) => {
  useEffect(() => {
    if (!enabled) return;
    const check = () => { if (!document.hidden) remind(today); };
    check();
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, [today, enabled]);
};
