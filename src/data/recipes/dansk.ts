import { art, i, recipe } from './build';

export const dansk = [
  recipe({
    id: 'frikadeller', title: 'Frikadeller med kartofler', minutes: 45,
    art: art('tallerken', 'stykker', '#E4EBDD', '#8C5330', '#F3D98B', '#6E9E4E'),
    ingredients: [i('gris', 300, 'g'), i('aeg', 1, 'stk'), i('log', 0.5, 'stk'), i('maelk', 0.5, 'dl'), i('mel', 30, 'g'), i('kartoffel', 500, 'g')],
    steps: [
      'Rør grisekødet med 1 tsk salt. Tilsæt revet løg, æg, mel, mælk og peber, og lad farsen hvile i 15 min.',
      'Kog kartoflerne i letsaltet vand i ca. 20 min.',
      'Form farsen med en ske, og steg frikadellerne i olie i 5–6 min på hver side. De må ikke være lyserøde indeni.',
      'Server med kartoflerne.',
    ],
  }),
  recipe({
    id: 'biksemad', title: 'Biksemad', minutes: 35, su: true,
    art: art('pande', 'stykker', '#F8E6C8', '#C78A3F', '#A8452E', '#FFF1B8'),
    ingredients: [i('kartoffel', 500, 'g'), i('medister', 200, 'g'), i('log', 2, 'stk'), i('aeg', 2, 'stk')],
    steps: [
      'Skær kartoflerne i små tern. Er de rå, så kog dem i 6 min, og lad dem dampe tørre.',
      'Steg kartoflerne i olie i 10 min, til de er sprøde.',
      'Tilsæt medister i skiver og hakket løg, og steg i 8 min, til medisteren er gennemstegt.',
      'Spejl æggene, og læg dem på toppen.',
    ],
  }),
  recipe({
    id: 'gronbiks', title: 'Biksemad med svampe', minutes: 35, vegetar: true, su: true,
    art: art('pande', 'stykker', '#E1E9E6', '#D69B4C', '#8B6042', '#FFE79A'),
    ingredients: [i('kartoffel', 500, 'g'), i('champ', 200, 'g'), i('log', 2, 'stk'), i('aeg', 2, 'stk'), i('soja', 1, 'spsk')],
    steps: [
      'Skær kartoflerne i små tern. Er de rå, så kog dem i 6 min, og lad dem dampe tørre.',
      'Steg kartoflerne sprøde i olie i 10 min, og tag dem op.',
      'Steg champignon og løg i 7 min. Tilsæt soja, og vend kartoflerne tilbage.',
      'Spejl æggene, og læg dem på toppen.',
    ],
  }),
  recipe({
    id: 'braendende', title: 'Brændende kærlighed', minutes: 35, su: true,
    art: art('tallerken', 'rund', '#FADCD9', '#F7E3A1', '#B5432F', '#8A5A33'),
    ingredients: [i('kartoffel', 600, 'g'), i('bacon', 150, 'g'), i('log', 2, 'stk'), i('maelk', 1, 'dl'), i('smor', 30, 'g')],
    steps: [
      'Skræl kartoflerne, skær dem i mindre stykker, og kog dem møre i ca. 15 min.',
      'Steg bacon i tern sprødt. Tilsæt løg i skiver, og steg, til de er bløde og gyldne.',
      'Hæld vandet fra kartoflerne, og mos dem med smør og varm mælk. Smag til med salt.',
      'Server mosen med bacon og løg på toppen.',
    ],
  }),
  recipe({
    id: 'hakkebof', title: 'Hakkebøf med bløde løg', minutes: 40,
    art: art('tallerken', 'rund', '#EFE6D6', '#6F3E26', '#E3B873', '#FFF0C9'),
    ingredients: [i('okse', 300, 'g'), i('log', 3, 'stk'), i('kartoffel', 500, 'g'), i('smor', 20, 'g'), i('mel', 15, 'g'), i('boul', 1, 'terning'), i('soja', 1, 'spsk')],
    steps: [
      'Sæt kartoflerne over i letsaltet vand. De skal koge i ca. 20 min.',
      'Skær løgene i ringe, og steg dem bløde og gyldne i smør i 12 min. Tag dem op.',
      'Form oksekødet til 2 bøffer, krydr dem, og steg dem i 4 min på hver side. Tag dem op.',
      'Pisk melet i fedtet på panden, og tilsæt 3 dl vand, bouillon og soja. Kog saucen i 4 min, og server.',
    ],
  }),
  recipe({
    id: 'bollerikarry', title: 'Boller i karry', minutes: 45, su: true,
    art: art('tallerken', 'stykker', '#DCE8F2', '#EDBB3C', '#F8E7C9', '#B98A5B'),
    ingredients: [i('gris', 300, 'g'), i('aeg', 1, 'stk'), i('mel', 50, 'g'), i('log', 1, 'stk'), i('karry', 2, 'tsk'), i('smor', 20, 'g'), i('maelk', 2, 'dl'), i('ris', 150, 'g')],
    steps: [
      'Rør grisekødet med 1 tsk salt, æg, halvdelen af melet og halvdelen af løget, revet. Form små boller.',
      'Kog bollerne i 1 liter letsaltet vand i 8–10 min. Gem 2 dl af vandet. Sæt risene over.',
      'Svits resten af løget og karry i smør. Rør resten af melet i.',
      'Pisk kogevand og mælk i lidt ad gangen. Lad saucen koge i 5 min, og kom bollerne i.',
    ],
  }),
  recipe({
    id: 'fiskefilet', title: 'Fiskefilet med kartofler og remoulade', minutes: 30,
    art: art('tallerken', 'skiver', '#D9ECF3', '#E3A64A', '#F7E08C', '#8DB95B'),
    ingredients: [i('fiskefilet', 4, 'stk'), i('kartoffel', 500, 'g'), i('remoulade', 4, 'spsk'), i('citron', 0.5, 'stk')],
    steps: [
      'Kog kartoflerne i letsaltet vand i ca. 20 min.',
      'Steg fiskefileterne i olie ved middel varme i 3–4 min på hver side, til de er sprøde.',
      'Server med remoulade og citron i både.',
    ],
  }),
  recipe({
    id: 'kartoffelsuppe', title: 'Kartoffelsuppe med porre', minutes: 35, vegetar: true, su: true,
    art: art('skål', 'suppe', '#E6E1F0', '#F4E6B0', '#8CBF63', '#DDB56A'),
    ingredients: [i('kartoffel', 400, 'g'), i('porre', 2, 'stk'), i('boul', 1, 'terning'), i('floede', 1, 'dl'), i('brod', 2, 'skiver')],
    steps: [
      'Skær porrerne i ringe, og skyl dem godt. Svits dem i olie i 4 min.',
      'Tilsæt skrællede kartofler i tern, bouillon og 7 dl vand. Kog i 18 min.',
      'Blend suppen, eller mos den groft med en gaffel. Rør fløden i, og smag til.',
      'Rist brødet, skær det i tern, og drys det over.',
    ],
  }),
  recipe({
    id: 'medister', title: 'Medister med kartoffelmos', minutes: 35,
    art: art('tallerken', 'rulle', '#F1E4D4', '#F8E9B4', '#9B4A2C', '#6CAB4F'),
    ingredients: [i('medister', 400, 'g'), i('kartoffel', 600, 'g'), i('maelk', 1, 'dl'), i('smor', 20, 'g'), i('aert', 150, 'g')],
    steps: [
      'Skræl kartoflerne, skær dem i stykker, og kog dem møre i ca. 15 min.',
      'Læg medisteren på en kold pande, og steg den ved middel varme i 10 min på hver side, til den er gennemstegt.',
      'Mos kartoflerne med smør og varm mælk. Smag til med salt.',
      'Varm ærterne i 2 min i lidt vand, og server.',
    ],
  }),
  recipe({
    id: 'kartoffelmad', title: 'Kartoffelmad med æg', minutes: 25, vegetar: true, su: true,
    art: art('bræt', 'skiver', '#E9F0D8', '#6B4A34', '#F6DF86', '#5C9A48'),
    ingredients: [i('rug', 4, 'skiver'), i('kartoffel', 250, 'g'), i('aeg', 2, 'stk'), i('mayo', 2, 'spsk'), i('karse', 1, 'bakke')],
    steps: [
      'Kog små kartofler i 15–18 min, og lad dem køle af.',
      'Kog æggene i 9 min, og skyl dem kolde.',
      'Skær kartofler og æg i skiver, og læg dem på rugbrødet.',
      'Top med mayonnaise, karse, salt og peber.',
    ],
  }),
  recipe({
    id: 'karbonader', title: 'Karbonader med stuvet grønt', minutes: 40,
    art: art('tallerken', 'rund', '#F9E8DE', '#C1773A', '#F28C33', '#7DB858'),
    ingredients: [i('gris', 300, 'g'), i('aeg', 1, 'stk'), i('rasp', 1, 'dl'), i('gulerod', 3, 'stk'), i('aert', 200, 'g'), i('maelk', 2, 'dl'), i('mel', 15, 'g'), i('smor', 40, 'g')],
    steps: [
      'Form grisekødet til 2 flade karbonader, og krydr dem. Vend dem i pisket æg og derefter i rasp.',
      'Steg karbonaderne i halvdelen af smørret ved middel varme i 6–7 min på hver side, til de er gennemstegte.',
      'Kog gulerødder i skiver i 5 min. Kom ærterne i det sidste minut, og hæld vandet fra.',
      'Smelt resten af smørret, pisk mel og mælk i, og kog i 3 min. Vend grøntsagerne i, og smag til.',
    ],
  }),
  recipe({
    id: 'makrelmad', title: 'Makrelmadder', minutes: 5, su: true,
    art: art('bræt', 'skiver', '#DDEDE8', '#5F4030', '#D8442F', '#FDF3CF'),
    ingredients: [i('rug', 4, 'skiver'), i('makrel', 1, 'dåse'), i('mayo', 2, 'spsk'), i('agurk', 0.5, 'stk')],
    steps: [
      'Fordel makrel på rugbrødet.',
      'Top med mayonnaise og agurk i tynde skiver. Drys med peber.',
    ],
  }),
  recipe({
    id: 'millionbof', title: 'Millionbøf', minutes: 35, su: true,
    art: art('tallerken', 'drys', '#E5E9F3', '#7A4526', '#B77B45', '#FBE7AE'),
    ingredients: [i('okse', 300, 'g'), i('log', 2, 'stk'), i('mel', 20, 'g'), i('boul', 1, 'terning'), i('soja', 1, 'spsk'), i('kartoffel', 500, 'g')],
    steps: [
      'Sæt kartoflerne over i letsaltet vand. De skal koge i ca. 20 min.',
      'Brun oksekødet godt. Tilsæt hakket løg, og steg i 4 min.',
      'Drys melet over, og rør rundt. Tilsæt 4 dl vand, bouillon og soja.',
      'Lad det simre i 15 min. Smag til med salt og peber, og server med kartoflerne.',
    ],
  }),
  recipe({
    id: 'madpandekager', title: 'Madpandekager med spinat', minutes: 30, vegetar: true, su: true,
    art: art('tallerken', 'rulle', '#FFF0F0', '#E9C46F', '#4B8B44', '#FFFDF2'),
    ingredients: [i('mel', 120, 'g'), i('maelk', 3, 'dl'), i('aeg', 2, 'stk'), i('spinat', 100, 'g'), i('hytteost', 150, 'g')],
    steps: [
      'Pisk mel, mælk, æg og lidt salt til en dej uden klumper.',
      'Bag tynde pandekager i lidt olie ved middel varme.',
      'Fyld dem med hytteost og spinat, krydr med peber, og rul dem sammen.',
    ],
  }),
];
