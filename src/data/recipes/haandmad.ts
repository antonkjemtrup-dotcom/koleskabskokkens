import { art, i, recipe } from './build';

/** Wraps, pita og varme sandwich. */
export const haandmad = [
  recipe({
    id: 'quesadilla', title: 'Quesadillas med bønner', minutes: 15, vegetar: true, su: true,
    art: art('bræt', 'skiver', '#E7F1DB', '#EDBE66', '#8A2F25', '#F9DF7E'),
    ingredients: [i('tort', 4, 'stk'), i('kidney', 1, 'dåse'), i('ost', 100, 'g'), i('majs', 0.5, 'dåse'), i('spids', 1, 'tsk')],
    steps: [
      'Skyl bønnerne, og mos dem groft med spidskommen, salt og lidt olie.',
      'Fordel bønner, majs og ost på halvdelen af hver tortilla, og fold dem.',
      'Steg dem på en tør pande i 2–3 min på hver side, til osten er smeltet.',
    ],
  }),
  recipe({
    id: 'tacos', title: 'Tacos med oksekød', minutes: 20,
    art: art('bræt', 'stykker', '#FFE9D6', '#EBC06C', '#7C3A22', '#78B04F'),
    ingredients: [i('okse', 300, 'g'), i('tort', 6, 'stk'), i('salat', 0.5, 'stk'), i('majs', 0.5, 'dåse'), i('cremef', 1, 'dl'), i('spids', 2, 'tsk')],
    steps: [
      'Brun oksekødet med spidskommen, salt og peber. Tilsæt 0,5 dl vand, og lad det koge ind.',
      'Snit salaten fint. Varm tortillas på en tør pande.',
      'Fyld dem med kød, salat, majs og creme fraiche.',
    ],
  }),
  recipe({
    id: 'falafelpita', title: 'Pita med falafel', minutes: 25, vegetar: true,
    art: art('bræt', 'stykker', '#E2EDE3', '#E6C58E', '#85572E', '#93C36B'),
    ingredients: [i('falafel', 250, 'g'), i('pita', 4, 'stk'), i('salat', 0.5, 'stk'), i('agurk', 0.5, 'stk'), i('yoghurt', 1.5, 'dl'), i('hvid', 1, 'fed')],
    steps: [
      'Varm falafler og pitabrød i ovnen, som der står på poserne.',
      'Rør yoghurt med revet hvidløg, salt og peber.',
      'Snit salat og agurk. Fyld pitabrødene med det hele.',
    ],
  }),
  recipe({
    id: 'halloumiwrap', title: 'Wraps med halloumi', minutes: 15, vegetar: true,
    art: art('bræt', 'rulle', '#FDE6EC', '#F0D096', '#E9A93F', '#68A84F'),
    ingredients: [i('halloumi', 200, 'g'), i('tort', 4, 'stk'), i('salat', 0.5, 'stk'), i('cherry', 150, 'g'), i('yoghurt', 1, 'dl'), i('honning', 1, 'tsk')],
    steps: [
      'Skær halloumi i skiver, og steg dem i 2 min på hver side, til de er gyldne. Dryp honning over.',
      'Snit salaten, og halvér tomaterne.',
      'Smør yoghurt på tortillas, fyld dem, og rul dem stramt.',
    ],
  }),
  recipe({
    id: 'kyllingewrap', title: 'Wraps med kylling', minutes: 20,
    art: art('bræt', 'rulle', '#E1ECF6', '#EFCB8B', '#C46A34', '#7FBB5E'),
    ingredients: [i('kylling', 250, 'g'), i('tort', 4, 'stk'), i('salat', 0.5, 'stk'), i('agurk', 0.5, 'stk'), i('cremef', 1, 'dl'), i('paprika', 1, 'tsk')],
    steps: [
      'Skær kyllingen i strimler, og vend dem med paprika og salt. Steg i 7–8 min, til de er gennemstegte.',
      'Snit salat og agurk.',
      'Smør creme fraiche på tortillas, fyld dem, og rul dem stramt.',
    ],
  }),
  recipe({
    id: 'ostesandwich', title: 'Ostesandwich med tomatsuppe', minutes: 25, vegetar: true, su: true,
    art: art('bræt', 'skiver', '#FBE1D1', '#E0A24A', '#FFDC73', '#D64A31'),
    ingredients: [i('brod', 4, 'skiver'), i('ost', 100, 'g'), i('smor', 20, 'g'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('floede', 0.5, 'dl')],
    steps: [
      'Svits hakket løg i olie i 4 min. Tilsæt hakkede tomater og 2 dl vand, og lad det simre i 12 min.',
      'Blend suppen, rør fløden i, og smag til med salt og peber.',
      'Smør brødet på ydersiden med smør, og læg ost imellem.',
      'Steg sandwichene ved middel varme i 3 min på hver side, og server med suppen.',
    ],
  }),
  recipe({
    id: 'avotoast', title: 'Toast med avocado og æg', minutes: 10, vegetar: true,
    art: art('bræt', 'rund', '#F2F0E1', '#B5CC6A', '#FFFDF5', '#F3B52F'),
    ingredients: [i('brod', 4, 'skiver'), i('avocado', 1, 'stk'), i('aeg', 4, 'stk'), i('citron', 0.5, 'stk')],
    steps: [
      'Rist brødet, og spejl æggene.',
      'Mos avocado med citronsaft, salt og peber.',
      'Smør avocadomosen på brødet, og læg æg på.',
    ],
  }),
  recipe({
    id: 'tunmelt', title: 'Varm tunsandwich', minutes: 15, su: true,
    art: art('bræt', 'skiver', '#DCEAF4', '#D99A4B', '#F8E3BE', '#F6C644'),
    ingredients: [i('brod', 4, 'skiver'), i('tun', 1, 'dåse'), i('ost', 80, 'g'), i('mayo', 2, 'spsk'), i('log', 0.5, 'stk')],
    steps: [
      'Hæld væden fra tunen. Rør den med mayonnaise, finthakket løg og peber.',
      'Fordel tun og ost på halvdelen af brødet, og læg resten på som låg.',
      'Steg på en pande med lidt olie i 3 min på hver side, til osten er smeltet.',
    ],
  }),
  recipe({
    id: 'aeggesalat', title: 'Æggesalat på rugbrød', minutes: 15, vegetar: true, su: true,
    art: art('bræt', 'drys', '#E8E9F6', '#F5D252', '#FFF9E6', '#6DA94C'),
    ingredients: [i('rug', 4, 'skiver'), i('aeg', 4, 'stk'), i('mayo', 2, 'spsk'), i('karry', 1, 'tsk'), i('karse', 1, 'bakke')],
    steps: [
      'Kog æggene i 9 min, og skyl dem kolde.',
      'Hak æggene groft, og rør dem med mayonnaise, karry, salt og peber.',
      'Fordel æggesalaten på rugbrødet, og top med karse.',
    ],
  }),
];
