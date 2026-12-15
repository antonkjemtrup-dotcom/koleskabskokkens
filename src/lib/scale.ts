import type { Unit } from '../data/types';

/** Alle mængder i data er til 2 personer. */
export const scale = (qty: number, persons: number): number => (qty * persons) / 2;

const PLURAL: Partial<Record<Unit, [string, string]>> = {
  skiver: ['skive', 'skiver'],
  dåse: ['dåse', 'dåser'],
  bundt: ['bundt', 'bundter'],
  bakke: ['bakke', 'bakker'],
  terning: ['terning', 'terninger'],
};

export const roundQty = (qty: number, unit: Unit): number =>
  unit === 'g'
    ? Math.max(5, qty < 20 ? Math.round(qty / 5) * 5 : Math.round(qty / 10) * 10)
    : Math.max(0.5, Math.round(qty * 2) / 2);

export const formatQty = (qty: number, unit: Unit): string => {
  const v = roundQty(qty, unit);
  const whole = Math.floor(v);
  const text = v === whole ? String(v) : `${whole || ''}½`;
  const [one, many] = PLURAL[unit] ?? [unit, unit];
  return `${text} ${v <= 1 ? one : many}`;
};
