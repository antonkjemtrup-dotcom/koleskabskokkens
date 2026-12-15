import { expect, test } from '@playwright/test';
import { matchLine, parseReceipt } from '../src/lib/receipt';

const CASES: [string, string | null][] = [
  ['HK.TOMATER 400G 6,95', 'tomat'], ['HAKKEDE TOMATER', 'tomat'], ['HAK. TOMATER 2 x 5,00', 'tomat'],
  ['KYLLINGEBRYST 450G', 'kylling'], ['KYL.BRYST 49,95', 'kylling'],
  ['LØG 1 KG 9,00', 'log'], ['HVIDLØG 3 STK', 'hvid'], ['FORÅRSLØG', 'foraar'], ['L0G', 'log'],
  ['HK. OKSE 8-12%', 'okse'], ['HK.GRIS 400G', 'gris'], ['SMØR 200G', 'smor'], ['LURPAK SMØRBAR', 'smor'],
  ['ØKO MINIMÆLK 1L', 'maelk'], ['KOKOSMÆLK', 'kokos'], ['KOKOSMELK', 'kokos'], ['GULEROEDDER', 'gulerod'],
  ['SØDE KARTOFLER', 'sodkart'], ['KARTOFLER 2 KG', 'kartoffel'], ['CREME FRAICHE 18%', 'cremef'], ['CHERRYTOMATER 500G', 'cherry'],
  ['TOMAT KETCHUP', null], ['RISENGRØD', null], ['TOILETPAPIR', null], ['LØGRINGE', null], ['OSTEPOPS', null], ['CHILI CHIPS', null],
];
for (const [line, id] of CASES) test(`"${line}" → ${id ?? 'ukendt'}`, () => { expect(matchLine(line)).toBe(id); });

test('butiksnavn, total, rabat og betaling er ikke varer', () => {
  const r = parseReceipt('LØGTORVETS KØBMAND\nGade 1\nMÆLK 10,00\nMÆLK 10,00\nPANT 3,00\nRABAT -2,00\nSERVIETTER 12,00\nTOTAL 33,00\nDANKORT 33,00\nRIS 5,00');
  expect(r.found.map((f) => f.ingredientId)).toEqual(['maelk']);
  expect(r.unknown).toEqual(['Servietter']);
});

test('nuller læst som Ø ryddes op', () => {
  const r = parseReceipt('Hk.tomater 40øg 6,95\nSpaghetti 5øøg 8,95\nØko gulerødder ikg 14,00\nServietter 2ø stk 9,00');
  expect(r.found.map((f) => f.line)).toEqual(['Hk.tomater', 'Spaghetti', 'Øko gulerødder']);
  expect(r.unknown).toEqual(['Servietter']);
});
