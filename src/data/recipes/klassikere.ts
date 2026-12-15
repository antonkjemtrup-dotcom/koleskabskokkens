import { art, i, recipe } from './build';

/** De 8 opskrifter fra prototypen. */
export const klassikere = [
  recipe({
    id: 'onepot', title: 'One-pot pasta med tomat', minutes: 20, vegetar: true, su: true,
    art: art('skål', 'pasta', '#FBE3D9', '#D9553B', '#F2C14E', '#6BA368'),
    ingredients: [i('pasta', 200, 'g'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('hvid', 2, 'fed'), i('parm', 30, 'g'), i('basil', 0.5, 'bundt')],
    steps: [
      'Hak løg og hvidløg fint.',
      'Kom pasta, tomater, løg, hvidløg og 5 dl vand i en gryde. Smag til med salt.',
      'Kog under låg i ca. 12 min. Rør undervejs, til pastaen er mør og saucen tyk.',
      'Vend parmesan i, og top med basilikum.',
    ],
  }),
  recipe({
    id: 'wok', title: 'Hurtig wok med kylling', minutes: 15,
    art: art('pande', 'stykker', '#FFF1CC', '#E9A93A', '#5E9E5B', '#C9523F'),
    ingredients: [i('kylling', 300, 'g'), i('wok', 300, 'g'), i('ris', 150, 'g'), i('soja', 3, 'spsk'), i('hvid', 2, 'fed')],
    steps: [
      'Sæt risene over efter anvisningen på posen.',
      'Skær kyllingen i strimler og steg den gylden på en varm pande.',
      'Tilsæt hvidløg og wokgrønt, og steg 3–4 min.',
      'Vend sojasauce i, og server med risene.',
    ],
  }),
  recipe({
    id: 'shak', title: 'Shakshuka', minutes: 25, vegetar: true, su: true,
    art: art('pande', 'rund', '#FDE0D6', '#C9402B', '#FFE08A', '#4F8A5B'),
    ingredients: [i('aeg', 4, 'stk'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('peber', 1, 'stk'), i('hvid', 2, 'fed'), i('brod', 4, 'skiver')],
    steps: [
      'Svits løg, peberfrugt og hvidløg i olie i 5 min.',
      'Tilsæt tomater, og lad det simre 8 min. Smag til.',
      'Lav fordybninger, slå æggene i, og læg låg på i 6–8 min.',
      'Server med brød.',
    ],
  }),
  recipe({
    id: 'tpizza', title: 'Tortilla-pizza', minutes: 10, vegetar: true, su: true,
    art: art('bræt', 'rund', '#FFF0D6', '#F0B640', '#D9553B', '#6BA368'),
    ingredients: [i('tort', 4, 'stk'), i('tomat', 0.5, 'dåse'), i('ost', 100, 'g'), i('peber', 1, 'stk')],
    steps: [
      'Tænd ovnen på 220 °C.',
      'Smør tomat på tortillas, og drys peberfrugt og ost over.',
      'Bag 6–8 min, til osten er gylden.',
    ],
  }),
  recipe({
    id: 'dahl', title: 'Cremet dahl', minutes: 30, vegetar: true, su: true,
    art: art('skål', 'suppe', '#FFF3C4', '#E6A928', '#F7D774', '#5E9E5B'),
    ingredients: [i('linse', 150, 'g'), i('kokos', 1, 'dåse'), i('log', 1, 'stk'), i('hvid', 2, 'fed'), i('karry', 2, 'tsk'), i('ris', 150, 'g')],
    steps: [
      'Svits løg og hvidløg med karry i 3 min.',
      'Tilsæt linser, kokosmælk og 3 dl vand.',
      'Lad det simre 20 min under omrøring, til linserne er møre.',
      'Smag til med salt, og server med ris.',
    ],
  }),
  recipe({
    id: 'aeggekage', title: 'Dansk æggekage med karse', minutes: 15, vegetar: true, su: true,
    art: art('pande', 'rund', '#FFF6D1', '#F4CF4A', '#E35D46', '#7CB86F'),
    ingredients: [i('aeg', 4, 'stk'), i('maelk', 1, 'dl'), i('karse', 1, 'bakke'), i('cherry', 150, 'g'), i('rug', 4, 'skiver')],
    steps: [
      'Pisk æg og mælk sammen med salt og peber.',
      'Hæld massen på en pande ved lav varme, og træk den sammen, når den stivner.',
      'Top med halverede cherrytomater og karse. Server med rugbrød.',
    ],
  }),
  recipe({
    id: 'burger', title: 'Hjemmelavede burgere', minutes: 25,
    art: art('bræt', 'rund', '#F6E3D3', '#8A4B2F', '#F0B640', '#6BA368'),
    ingredients: [i('okse', 300, 'g'), i('bolle', 2, 'stk'), i('salat', 0.5, 'stk'), i('cherry', 100, 'g'), i('log', 1, 'stk'), i('ost', 40, 'g')],
    steps: [
      'Form kødet til 2 bøffer, og krydr med salt og peber.',
      'Steg bøfferne 3–4 min på hver side. Læg ost på det sidste minut.',
      'Rist bollerne, og byg burgerne med salat, tomat og løg.',
    ],
  }),
  recipe({
    id: 'risotto', title: 'Grøntsagsrisotto', minutes: 30, vegetar: true,
    art: art('tallerken', 'ris', '#EEF3DD', '#E9DFB8', '#7FB069', '#C9A36B'),
    ingredients: [i('rris', 150, 'g'), i('champ', 150, 'g'), i('aert', 100, 'g'), i('log', 1, 'stk'), i('parm', 40, 'g'), i('boul', 1, 'terning')],
    steps: [
      'Opløs bouillon i 7 dl kogende vand.',
      'Svits løg og champignon, og tilsæt risene.',
      'Tilsæt bouillon lidt ad gangen under omrøring i ca. 18 min.',
      'Vend ærter og parmesan i til sidst.',
    ],
  }),
];
