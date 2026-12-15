import { INGREDIENT_IDS, ingredient } from '../data/ingredients';
import type { IngredientId } from '../data/types';

export interface ReceiptResult {
  found: { ingredientId: IngredientId; line: string }[];
  /** Varelinjer, vi ikke kender. Vises til brugeren, men er ikke valgt. */
  unknown: string[];
}

/** Fælles form for kvittering og aliaser. OCR læser ofte Ø som O og Æ som AE eller E. */
const fold = (s: string): string =>
  s.toLowerCase()
    .replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    // 0 og 1 midt i et ord er næsten altid o og l.
    .replace(/\b(?=\w*[a-z])\w+\b/g, (w) => (/^\d/.test(w) ? w : w.replace(/0/g, 'o').replace(/1/g, 'l')))
    .trim();

const PRICE = /-?\d{1,4}\s?[.,]\s?\d{2}(?:\s*(?:kr\.?|dkk|[a-z*]))?\s*$/i;
const AMOUNT = /\b\d+(?:[.,]\d+)?\s?(?:x\s?)?(?:kg|gr|g|cl|ml|dl|l|stk|pk|ps|pct|%)(?![a-zæøå])\.?/gi;
const COUNT = /^\s*\d+\s*(?:x|stk\.?)\s+|\b\d+\s?x\s?\d+(?:[.,]\d+)?\b|\b\d{5,}\b/gi;

/** Hertil og ikke længere: efter totalen kommer kun betaling og butiksinfo. */
const TOTAL = /^(?:i ?alt|total|subtotal|sub total|at betale|til betaling|sum|ialt)\b/;
const NOISE = /\b(?:moms|dankort|mobilepay|visa|mastercard|kontant|byttepenge|retur|rabat|pant|kvittering|bon|kasse|ekspedient|cvr|tlf|telefon|dato|kl|velkommen|tak|abningstider|bonnr|terminal|kopi|bonus|medlem|antal varer|pose|baerepose|plastpose)\b/;
/** "Tomat ketchup" er ikke tomater. */
const NOT_FOOD_ITEM = /\b(?:ketchup|chips|sodavand|juice|saft|shampoo|kattemad|hundefoder|hundemad|te|slik|is|likor|snaps|saebe|rens|opvask|duft)\b/;

/** "40ØG" er 400G, og "IKG" er 1KG: OCR forveksler nuller og etter med bogstaver. */
const fixDigits = (line: string): string =>
  line.replace(/(?<=\d)[øo]+(?=[øo\d]*\s*(?:kg|gr?|ml|cl|l|%)?(?:\s|$))/gi, (z) => '0'.repeat(z.length))
    .replace(/(?<=\s)[il](?=kg\b)/gi, '1');

interface Phrase { id: IngredientId; text: string; prefix: boolean }

const PHRASES: Phrase[] = INGREDIENT_IDS.flatMap((id) => {
  const { name, aliases, receipt = [] } = ingredient(id);
  return [
    ...[...new Set([name, ...aliases].map(fold))].map((text) => ({ id, text, prefix: false })),
    ...receipt.map((r) => ({ id, text: fold(r), prefix: true })),
  ];
}).sort((a, b) => b.text.length - a.text.length);

/** Antal rettelser mellem to ord, opgivet når det overstiger max. */
const distance = (a: string, b: string, max: number): number => {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let row = Array.from({ length: b.length + 1 }, (_, n) => n);
  for (let x = 1; x <= a.length; x++) {
    const next = [x];
    for (let y = 1; y <= b.length; y++) {
      next.push(Math.min(row[y]! + 1, next[y - 1]! + 1, row[y - 1]! + (a[x - 1] === b[y - 1] ? 0 : 1)));
    }
    row = next;
  }
  return row[b.length]!;
};

const tolerance = (len: number) => (len >= 10 ? 2 : len >= 6 ? 1 : 0);

/** Længste udtryk vinder: "hk tomater" slår "tomater". Ord skal starte samme sted, så "løg" ikke rammer "hvidløg". */
export const matchLine = (line: string): IngredientId | null => {
  const text = ` ${fold(line.replace(PRICE, ' ').replace(AMOUNT, ' '))} `;
  if (NOT_FOOD_ITEM.test(text)) return null;
  for (const p of PHRASES) {
    if (text.includes(` ${p.text}${p.prefix ? '' : ' '}`)) return p.id;
  }
  const words = text.trim().split(' ');
  for (const p of PHRASES) {
    const n = p.text.split(' ').length;
    const max = tolerance(p.text.length);
    if (!max) continue;
    for (let at = 0; at + n <= words.length; at++) {
      if (distance(words.slice(at, at + n).join(' '), p.text, max) <= max) return p.id;
    }
  }
  return null;
};

const tidy = (line: string): string => {
  const s = line.replace(PRICE, ' ').replace(AMOUNT, ' ').replace(COUNT, ' ')
    .replace(/[^\p{L}\p{N}.&/ -]+/gu, ' ').replace(/\s+/g, ' ').replace(/^[\s.\-/]+|[\s.\-/]+$/g, '').toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export const parseReceipt = (text: string): ReceiptResult => {
  const found = new Map<IngredientId, string>();
  const unknown = new Map<string, string>();
  let started = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = fixDigits(raw.trim());
    const folded = fold(line);
    if (folded.length < 2) continue;
    if (started && TOTAL.test(folded)) break;
    if (NOISE.test(folded)) continue;
    const priced = PRICE.test(line);
    const id = matchLine(line);
    // Butiksnavn og adresse står over den første vare med pris.
    if (!started && !priced) continue;
    started = true;
    if (id) { if (!found.has(id)) found.set(id, tidy(line)); continue; }
    const name = tidy(line);
    if ((name.match(/\p{L}/gu) ?? []).length >= 3) unknown.set(fold(name), name);
  }
  return { found: [...found].map(([ingredientId, line]) => ({ ingredientId, line })), unknown: [...unknown.values()] };
};
