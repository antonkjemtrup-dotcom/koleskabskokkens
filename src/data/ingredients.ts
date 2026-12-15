import type { Ingredient } from './types';

export const INGREDIENTS = {
  aeg: { name: 'Æg', category: 'Mejeri', unit: 'stk', aliases: ['æg', 'aeg', 'egg', 'æggene'] },
  pasta: { name: 'Pasta', category: 'Kolonial', unit: 'g', aliases: ['pasta', 'spaghetti', 'penne', 'fusilli'] },
  kylling: { name: 'Kylling', category: 'Kød/Fisk', unit: 'g', aliases: ['kylling', 'kyllingebryst', 'kyllingefilet'] },
  tomat: { name: 'Hakkede tomater', category: 'Kolonial', unit: 'dåse', aliases: ['hakkede tomater', 'dåsetomater', 'tomater på dåse', 'flåede tomater'] },
  log: { name: 'Løg', category: 'Grønt', unit: 'stk', aliases: ['løg', 'gule løg', 'rødløg', 'log'] },
  ris: { name: 'Ris', category: 'Kolonial', unit: 'g', aliases: ['ris', 'jasminris', 'basmatiris'] },
  hvid: { name: 'Hvidløg', category: 'Grønt', unit: 'fed', aliases: ['hvidløg', 'hvidløgsfed', 'hvidlog'] },
  maelk: { name: 'Mælk', category: 'Mejeri', unit: 'dl', aliases: ['mælk', 'minimælk', 'letmælk', 'sødmælk', 'maelk'] },
  parm: { name: 'Parmesan', category: 'Mejeri', unit: 'g', aliases: ['parmesan', 'parmigiano'] },
  basil: { name: 'Basilikum', category: 'Grønt', unit: 'bundt', aliases: ['basilikum'] },
  wok: { name: 'Wokgrønt', category: 'Grønt', unit: 'g', aliases: ['wokgrønt', 'wokgrøntsager', 'frosne grøntsager'] },
  soja: { name: 'Sojasauce', category: 'Kolonial', unit: 'spsk', aliases: ['soja', 'sojasauce', 'soya'] },
  peber: { name: 'Peberfrugt', category: 'Grønt', unit: 'stk', aliases: ['peberfrugt', 'peberfrugter'] },
  brod: { name: 'Brød', category: 'Kolonial', unit: 'skiver', aliases: ['brød', 'franskbrød', 'surdejsbrød'] },
  tort: { name: 'Tortillas', category: 'Kolonial', unit: 'stk', aliases: ['tortilla', 'tortillas', 'wraps'] },
  ost: { name: 'Revet ost', category: 'Mejeri', unit: 'g', aliases: ['ost', 'revet ost', 'mozzarella', 'cheddar'] },
  linse: { name: 'Røde linser', category: 'Kolonial', unit: 'g', aliases: ['linser', 'røde linser'] },
  kokos: { name: 'Kokosmælk', category: 'Kolonial', unit: 'dåse', aliases: ['kokosmælk', 'kokosmaelk'] },
  karry: { name: 'Karry', category: 'Kolonial', unit: 'tsk', aliases: ['karry', 'karrypulver', 'curry'] },
  karse: { name: 'Karse', category: 'Grønt', unit: 'bakke', aliases: ['karse'] },
  cherry: { name: 'Cherrytomater', category: 'Grønt', unit: 'g', aliases: ['cherrytomater', 'tomater', 'tomat'] },
  rug: { name: 'Rugbrød', category: 'Kolonial', unit: 'skiver', aliases: ['rugbrød'] },
  okse: { name: 'Hakket oksekød', category: 'Kød/Fisk', unit: 'g', aliases: ['hakket oksekød', 'oksekød', 'hakkekød', 'fars'] },
  bolle: { name: 'Burgerboller', category: 'Kolonial', unit: 'stk', aliases: ['burgerboller', 'boller'] },
  salat: { name: 'Salat', category: 'Grønt', unit: 'stk', aliases: ['salat', 'icebergsalat', 'hjertesalat'] },
  rris: { name: 'Risottoris', category: 'Kolonial', unit: 'g', aliases: ['risottoris', 'arborio'] },
  champ: { name: 'Champignon', category: 'Grønt', unit: 'g', aliases: ['champignon', 'svampe', 'champignoner'] },
  aert: { name: 'Ærter', category: 'Grønt', unit: 'g', aliases: ['ærter', 'aerter', 'frosne ærter'] },
  boul: { name: 'Grøntsagsbouillon', category: 'Kolonial', unit: 'terning', aliases: ['bouillon', 'grøntsagsbouillon', 'bouillonterning'] },
} as const satisfies Record<string, Ingredient>;

export type IngredientId = keyof typeof INGREDIENTS;

export const INGREDIENT_IDS = Object.keys(INGREDIENTS) as IngredientId[];
export const ingredient = (id: IngredientId): Ingredient => INGREDIENTS[id];
export const isIngredientId = (id: string): id is IngredientId => Object.hasOwn(INGREDIENTS, id);

export const QUICK_ADD: readonly IngredientId[] = ['aeg', 'pasta', 'kylling', 'tomat', 'log', 'ris', 'hvid', 'maelk'];
export const CATEGORIES = ['Grønt', 'Mejeri', 'Kolonial', 'Kød/Fisk', 'Andet'] as const;
