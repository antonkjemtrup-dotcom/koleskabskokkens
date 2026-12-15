import { art, i, recipe } from './build';

export const pasta = [
  recipe({
    id: 'carbonara', title: 'Carbonara med bacon', minutes: 20,
    art: art('tallerken', 'pasta', '#E8EEF6', '#F3DFA2', '#C65D4A', '#FFF7E0'),
    ingredients: [i('pasta', 200, 'g'), i('bacon', 125, 'g'), i('aeg', 2, 'stk'), i('parm', 50, 'g'), i('hvid', 1, 'fed')],
    steps: [
      'Kog pastaen i saltet vand. Gem 1 dl af kogevandet, før du hælder det fra.',
      'Steg bacon sprød på en pande. Tilsæt hakket hvidløg det sidste minut.',
      'Pisk æg, revet parmesan og masser af peber sammen i en skål.',
      'Tag panden af varmen. Vend pasta, æggeblanding og lidt kogevand i, til saucen er cremet.',
    ],
  }),
  recipe({
    id: 'kodsovs', title: 'Spaghetti med kødsovs', minutes: 40, su: true,
    art: art('tallerken', 'pasta', '#F7E7D8', '#EBC777', '#A63D2B', '#E88B5A'),
    ingredients: [i('okse', 250, 'g'), i('pasta', 200, 'g'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('gulerod', 2, 'stk'), i('hvid', 2, 'fed'), i('oregano', 1, 'tsk')],
    steps: [
      'Hak løg og hvidløg, og riv gulerødderne groft.',
      'Brun oksekødet i en gryde. Tilsæt grøntsagerne, og steg i 3 min.',
      'Tilsæt hakkede tomater, oregano og 1 dl vand. Lad saucen simre i 25 min.',
      'Kog pastaen imens. Smag saucen til med salt og peber, og server.',
    ],
  }),
  recipe({
    id: 'linsebolo', title: 'Linsebolognese', minutes: 35, vegetar: true, su: true,
    art: art('tallerken', 'pasta', '#F9DDD3', '#F0C56B', '#B8452F', '#E8783F'),
    ingredients: [i('linse', 120, 'g'), i('pasta', 200, 'g'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('gulerod', 2, 'stk'), i('hvid', 2, 'fed'), i('pure', 2, 'spsk')],
    steps: [
      'Hak løg og hvidløg, og riv gulerødderne. Svits det hele i olie i 5 min.',
      'Rør tomatpuré i, og steg i 1 min.',
      'Tilsæt skyllede linser, hakkede tomater og 2 dl vand. Lad det simre i 20 min, til linserne er møre.',
      'Kog pastaen imens. Smag saucen til med salt og peber, og server.',
    ],
  }),
  recipe({
    id: 'tunpasta', title: 'Pasta med tun og citron', minutes: 15, su: true,
    art: art('skål', 'pasta', '#DDEBF0', '#F4DC8C', '#D9A78B', '#6FA35C'),
    ingredients: [i('pasta', 200, 'g'), i('tun', 1, 'dåse'), i('citron', 0.5, 'stk'), i('hvid', 1, 'fed'), i('persille', 0.5, 'bundt')],
    steps: [
      'Kog pastaen i saltet vand. Gem lidt af kogevandet.',
      'Varm hakket hvidløg i 2 spsk olie ved lav varme i 1 min. Det må ikke blive brunt.',
      'Vend pasta, tun, citronsaft og et skvæt kogevand i.',
      'Top med hakket persille og peber.',
    ],
  }),
  recipe({
    id: 'pestopasta', title: 'Pestopasta med ærter', minutes: 15, vegetar: true, su: true,
    art: art('skål', 'pasta', '#FCEBD9', '#A9C46C', '#4F8F3A', '#F6E9B8'),
    ingredients: [i('pasta', 200, 'g'), i('pesto', 4, 'spsk'), i('aert', 150, 'g'), i('parm', 20, 'g')],
    steps: [
      'Kog pastaen i saltet vand.',
      'Kom ærterne i gryden det sidste minut. Gem lidt kogevand, og hæld resten fra.',
      'Vend pesto og et skvæt kogevand i. Top med parmesan.',
    ],
  }),
  recipe({
    id: 'svampepasta', title: 'Cremet svampepasta', minutes: 20, vegetar: true,
    art: art('tallerken', 'pasta', '#E3E8DC', '#EFE0BE', '#9A6B47', '#C9A27A'),
    ingredients: [i('pasta', 200, 'g'), i('champ', 250, 'g'), i('log', 1, 'stk'), i('hvid', 1, 'fed'), i('floede', 1.5, 'dl'), i('parm', 30, 'g')],
    steps: [
      'Kog pastaen i saltet vand. Gem lidt af kogevandet.',
      'Steg champignon i skiver ved høj varme, til væsken er væk, og de er gyldne.',
      'Tilsæt hakket løg og hvidløg, og steg i 3 min.',
      'Hæld fløden i, og lad den koge ind i 3 min. Vend pasta og parmesan i.',
    ],
  }),
  recipe({
    id: 'fetapasta', title: 'Ovnbagt feta-pasta', minutes: 35, vegetar: true,
    art: art('fad', 'pasta', '#FFE5DC', '#E2583E', '#FFF6E9', '#5E9448'),
    ingredients: [i('pasta', 200, 'g'), i('feta', 150, 'g'), i('cherry', 400, 'g'), i('hvid', 3, 'fed'), i('basil', 0.5, 'bundt')],
    steps: [
      'Tænd ovnen på 200 °C. Kom cherrytomater, hele hvidløgsfed og 3 spsk olie i et fad, og læg fetaen i midten.',
      'Bag i 25 min, til tomaterne er bristet.',
      'Kog pastaen imens. Gem lidt af kogevandet.',
      'Mos feta, tomater og hvidløg sammen i fadet. Vend pasta og lidt kogevand i, og top med basilikum.',
    ],
  }),
  recipe({
    id: 'broccolipasta', title: 'Pasta med broccoli og chili', minutes: 20, vegetar: true, su: true,
    art: art('skål', 'pasta', '#F6F1D6', '#F1D67E', '#3F8246', '#D2402E'),
    ingredients: [i('pasta', 200, 'g'), i('broccoli', 1, 'stk'), i('hvid', 3, 'fed'), i('chili', 1, 'stk'), i('parm', 30, 'g')],
    steps: [
      'Del broccolien i små buketter. Skær stokken i tynde skiver.',
      'Kog pastaen, og kom broccolien i gryden de sidste 4 min. Gem 1 dl kogevand.',
      'Varm hvidløg og chili i 3 spsk olie ved lav varme i 2 min.',
      'Vend pasta, broccoli og kogevand i. Mos lidt af broccolien, og top med parmesan.',
    ],
  }),
  recipe({
    id: 'pastasalat', title: 'Pastasalat med kylling', minutes: 25,
    art: art('skål', 'pasta', '#DFF0E4', '#F5E3A6', '#E8B23A', '#D5503C'),
    ingredients: [i('pasta', 150, 'g'), i('kylling', 250, 'g'), i('majs', 1, 'dåse'), i('peber', 1, 'stk'), i('cremef', 1, 'dl'), i('karry', 1, 'tsk')],
    steps: [
      'Kog pastaen, og skyl den i koldt vand.',
      'Skær kyllingen i tern, og steg den gennem i 7–8 min. Den må ikke være lyserød indeni.',
      'Rør creme fraiche med karry, salt og peber.',
      'Vend pasta, kylling, majs og peberfrugt i tern sammen med dressingen.',
    ],
  }),
  recipe({
    id: 'skinkepasta', title: 'Skinkepasta med ærter', minutes: 20, su: true,
    art: art('tallerken', 'pasta', '#EDE7F3', '#F6E7C1', '#E79A93', '#78B159'),
    ingredients: [i('pasta', 200, 'g'), i('skinke', 150, 'g'), i('aert', 100, 'g'), i('log', 1, 'stk'), i('floede', 1.5, 'dl')],
    steps: [
      'Kog pastaen i saltet vand.',
      'Svits hakket løg i 3 min. Tilsæt skinke i strimler, og steg i 2 min.',
      'Hæld fløden i, og lad den simre i 4 min. Tilsæt ærterne til sidst.',
      'Vend pastaen i, og smag til med peber.',
    ],
  }),
  recipe({
    id: 'spinatgnocchi', title: 'Gnocchi med spinat', minutes: 15, vegetar: true,
    art: art('pande', 'stykker', '#EAF2DC', '#EAD9A0', '#3E7D3F', '#FFF4D2'),
    ingredients: [i('gnocchi', 400, 'g'), i('spinat', 150, 'g'), i('hvid', 1, 'fed'), i('floede', 1, 'dl'), i('parm', 30, 'g')],
    steps: [
      'Steg gnocchi i olie på en varm pande i 6–8 min, til de er gyldne.',
      'Tilsæt hakket hvidløg og spinat, og vend rundt, til spinaten falder sammen.',
      'Hæld fløden i, og lad den koge op. Rør parmesan i, og server med det samme.',
    ],
  }),
  recipe({
    id: 'maccheese', title: 'Mac and cheese', minutes: 25, vegetar: true, su: true,
    art: art('fad', 'pasta', '#FFEBC2', '#F2A93B', '#FFD97A', '#D9822B'),
    ingredients: [i('pasta', 200, 'g'), i('ost', 150, 'g'), i('maelk', 3, 'dl'), i('smor', 20, 'g'), i('mel', 20, 'g')],
    steps: [
      'Kog pastaen i saltet vand, 1 min kortere end der står på posen.',
      'Smelt smørret i en gryde, og pisk melet i. Tilsæt mælken lidt ad gangen under piskning.',
      'Lad saucen koge i 3 min, til den er tyk. Tag den af varmen, og rør osten i.',
      'Vend pastaen i, og smag til med salt og peber.',
    ],
  }),
];
