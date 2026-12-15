import type { ISODate } from '../data/types';

const DAYS = ['Søndag', 'Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

const pad = (n: number) => String(n).padStart(2, '0');

export const toISO = (d: Date): ISODate => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const fromISO = (s: ISODate): Date => {
  const [y = 0, m = 1, d = 1] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const isISODate = (s: unknown): s is ISODate =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && toISO(fromISO(s)) === s;

/** Kalenderdage, ikke 24-timers spring, så sommertid ikke flytter datoen. */
export const addDays = (s: ISODate, n: number): ISODate => {
  const d = fromISO(s);
  return toISO(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
};

export const daysBetween = (from: ISODate, to: ISODate): number =>
  Math.round((fromISO(to).getTime() - fromISO(from).getTime()) / 86_400_000);

export const shortDate = (s: ISODate): string => {
  const d = fromISO(s);
  return `${d.getDate()}. ${MONTHS[d.getMonth()]}`;
};

export const dayName = (today: ISODate, s: ISODate): string => {
  const n = daysBetween(today, s);
  return n === 0 ? 'I dag' : n === 1 ? 'I morgen' : DAYS[fromISO(s).getDay()]!;
};

export const weekFrom = (today: ISODate): ISODate[] => Array.from({ length: 7 }, (_, n) => addDays(today, n));
