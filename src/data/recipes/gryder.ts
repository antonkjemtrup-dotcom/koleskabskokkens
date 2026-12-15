import { art, i, recipe } from './build';

export const gryder = [
  recipe({
    id: 'stegteris', title: 'Stegte ris med æg', minutes: 20, vegetar: true, su: true,
    art: art('pande', 'ris', '#E2EEF2', '#F5E6B5', '#F2B632', '#5FA052'),
    ingredients: [i('ris', 150, 'g'), i('aeg', 3, 'stk'), i('wok', 200, 'g'), i('soja', 2, 'spsk'), i('hvid', 1, 'fed')],
    steps: [
      'Kog risene. Har du kolde ris fra i går, bliver retten endnu bedre.',
      'Steg wokgrønt og hakket hvidløg på en varm pande i 4 min. Skub det ud til siden.',
      'Slå æggene ud på panden, og rør, til de er stivnet.',
      'Vend ris og sojasauce i, og steg det hele varmt i 2–3 min.',
    ],
  }),
  recipe({
    id: 'chilisin', title: 'Chili sin carne', minutes: 35, vegetar: true, su: true,
    art: art('skål', 'suppe', '#F3E3CF', '#9E2F22', '#F0B93F', '#5C2A1E'),
    ingredients: [i('kidney', 1, 'dåse'), i('tomat', 1, 'dåse'), i('majs', 0.5, 'dåse'), i('log', 1, 'stk'), i('peber', 1, 'stk'), i('chili', 1, 'stk'), i('spids', 2, 'tsk'), i('ris', 150, 'g')],
    steps: [
      'Svits hakket løg, peberfrugt og chili i olie i 5 min. Tilsæt spidskommen.',
      'Tilsæt hakkede tomater og 1 dl vand, og lad det simre i 15 min.',
      'Skyl bønnerne, og kom dem i sammen med majs. Varm igennem i 5 min.',
      'Kog risene imens, og server.',
    ],
  }),
  recipe({
    id: 'chilicon', title: 'Chili con carne', minutes: 45,
    art: art('skål', 'suppe', '#E9DDD0', '#7F2A1D', '#C8553D', '#F4E3C1'),
    ingredients: [i('okse', 300, 'g'), i('kidney', 1, 'dåse'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('hvid', 2, 'fed'), i('spids', 2, 'tsk'), i('chili', 1, 'stk'), i('ris', 150, 'g')],
    steps: [
      'Brun oksekødet i en gryde. Tilsæt hakket løg, hvidløg, chili og spidskommen, og steg i 4 min.',
      'Tilsæt hakkede tomater og 1 dl vand, og lad det simre i 25 min.',
      'Skyl bønnerne, og varm dem med de sidste 5 min.',
      'Kog risene imens, og server.',
    ],
  }),
  recipe({
    id: 'kikaertekarry', title: 'Kikærtekarry med spinat', minutes: 25, vegetar: true, su: true,
    art: art('skål', 'suppe', '#E5F0DA', '#E8B445', '#F3D999', '#3F7F45'),
    ingredients: [i('kikaert', 1, 'dåse'), i('kokos', 1, 'dåse'), i('spinat', 100, 'g'), i('log', 1, 'stk'), i('karry', 2, 'tsk'), i('ris', 150, 'g')],
    steps: [
      'Sæt risene over.',
      'Svits hakket løg og karry i olie i 4 min.',
      'Tilsæt kokosmælk og skyllede kikærter, og lad det simre i 12 min.',
      'Rør spinaten i, smag til med salt, og server med risene.',
    ],
  }),
  recipe({
    id: 'kyllingkarry', title: 'Kylling i karry med æble', minutes: 30,
    art: art('tallerken', 'ris', '#F2EBFA', '#F3C54B', '#D98F2B', '#9CC069'),
    ingredients: [i('kylling', 300, 'g'), i('aeble', 1, 'stk'), i('log', 1, 'stk'), i('karry', 2, 'tsk'), i('floede', 1.5, 'dl'), i('ris', 150, 'g')],
    steps: [
      'Sæt risene over.',
      'Skær kyllingen i tern, og brun den i en gryde. Tag den op.',
      'Svits hakket løg, æble i tern og karry i 4 min.',
      'Tilsæt fløde, 1 dl vand og kyllingen. Lad det simre i 10 min, til kyllingen er gennemstegt.',
    ],
  }),
  recipe({
    id: 'thaikarry', title: 'Rød thaikarry med kylling', minutes: 25,
    art: art('skål', 'suppe', '#FFE3D1', '#DD6B35', '#F9D5A7', '#4D9152'),
    ingredients: [i('kylling', 300, 'g'), i('karrypasta', 2, 'spsk'), i('kokos', 1, 'dåse'), i('peber', 1, 'stk'), i('lime', 0.5, 'stk'), i('ris', 150, 'g')],
    steps: [
      'Sæt risene over.',
      'Steg karrypastaen i olie i 1 min. Rør halvdelen af kokosmælken i.',
      'Tilsæt kylling i strimler og peberfrugt. Hæld resten af kokosmælken i, og lad det simre i 10 min.',
      'Smag til med limesaft, og server med risene.',
    ],
  }),
  recipe({
    id: 'sodkartkarry', title: 'Karry med sød kartoffel', minutes: 35, vegetar: true, su: true,
    art: art('skål', 'suppe', '#DCE9EF', '#E98A3C', '#FBD08A', '#43874A'),
    ingredients: [i('sodkart', 1, 'stk'), i('kokos', 1, 'dåse'), i('karrypasta', 2, 'spsk'), i('spinat', 100, 'g'), i('log', 1, 'stk'), i('ris', 150, 'g')],
    steps: [
      'Skræl den søde kartoffel, og skær den i små tern.',
      'Svits hakket løg og karrypasta i olie i 3 min.',
      'Tilsæt sød kartoffel, kokosmælk og 1 dl vand. Lad det simre i 18 min, til ternene er møre.',
      'Kog risene imens. Rør spinat i gryden til sidst, og server.',
    ],
  }),
  recipe({
    id: 'polsegryde', title: 'Pølsegryde med paprika', minutes: 30, su: true,
    art: art('pande', 'skiver', '#FBE9E7', '#E77B4F', '#C0392B', '#F7C873'),
    ingredients: [i('polse', 4, 'stk'), i('log', 1, 'stk'), i('peber', 1, 'stk'), i('paprika', 2, 'tsk'), i('pure', 1, 'spsk'), i('floede', 1.5, 'dl'), i('ris', 150, 'g')],
    steps: [
      'Sæt risene over.',
      'Skær pølserne i skiver, og brun dem. Tilsæt løg og peberfrugt i tern, og steg i 4 min.',
      'Rør paprika og tomatpuré i. Tilsæt fløde og 1 dl vand.',
      'Lad gryden simre i 10 min, og server med risene.',
    ],
  }),
  recipe({
    id: 'sojakylling', title: 'Kylling med soja og honning', minutes: 20,
    art: art('tallerken', 'stykker', '#E6ECD9', '#A65E2E', '#E0A34A', '#4C8C4A'),
    ingredients: [i('kylling', 300, 'g'), i('soja', 3, 'spsk'), i('honning', 2, 'tsk'), i('hvid', 2, 'fed'), i('broccoli', 1, 'stk'), i('ris', 150, 'g')],
    steps: [
      'Sæt risene over.',
      'Skær kyllingen i strimler, og steg den i 6 min på en varm pande.',
      'Tilsæt broccoli i små buketter, hakket hvidløg og et skvæt vand. Damp under låg i 3 min.',
      'Rør soja og honning i, og lad saucen koge tyk i 1–2 min.',
    ],
  }),
  recipe({
    id: 'peanutnudler', title: 'Peanutnudler', minutes: 15, vegetar: true, su: true,
    art: art('skål', 'pasta', '#E1F1EE', '#D6A05A', '#F08A3C', '#79B15B'),
    ingredients: [i('nudel', 150, 'g'), i('peanut', 3, 'spsk'), i('soja', 2, 'spsk'), i('gulerod', 1, 'stk'), i('agurk', 0.5, 'stk'), i('lime', 0.5, 'stk')],
    steps: [
      'Kog nudlerne. Gem lidt af kogevandet, og skyl nudlerne kolde.',
      'Rør peanutbutter, soja, limesaft og 3 spsk varmt kogevand til en glat sauce.',
      'Skær gulerod og agurk i tynde stave.',
      'Vend det hele sammen.',
    ],
  }),
  recipe({
    id: 'nudelwok', title: 'Nudelwok med spidskål', minutes: 15, vegetar: true, su: true,
    art: art('pande', 'pasta', '#FFF2E0', '#C98B45', '#BBD686', '#F0883A'),
    ingredients: [i('nudel', 150, 'g'), i('aeg', 2, 'stk'), i('spidskaal', 0.5, 'stk'), i('gulerod', 1, 'stk'), i('soja', 3, 'spsk'), i('hvid', 2, 'fed')],
    steps: [
      'Kog nudlerne, og hæld vandet fra.',
      'Snit spidskål og gulerod fint. Steg dem med hakket hvidløg i 4 min ved høj varme.',
      'Skub grønt til siden, slå æggene ud på panden, og rør dem faste.',
      'Vend nudler og soja i, og steg i 2 min.',
    ],
  }),
  recipe({
    id: 'tofu', title: 'Sprød tofu med broccoli', minutes: 25, vegetar: true,
    art: art('tallerken', 'stykker', '#F4E9F0', '#EAC07A', '#3B8044', '#B5652F'),
    ingredients: [i('tofu', 200, 'g'), i('broccoli', 1, 'stk'), i('soja', 3, 'spsk'), i('honning', 2, 'tsk'), i('ingefaer', 15, 'g'), i('ris', 150, 'g')],
    steps: [
      'Sæt risene over. Dup tofuen helt tør, og skær den i tern.',
      'Steg tofuen i rigeligt olie i 8 min, til den er gylden på alle sider. Tag den op.',
      'Steg broccoli i små buketter i 4 min. Tilsæt revet ingefær.',
      'Rør soja og honning i, vend tofuen tilbage, og server med risene.',
    ],
  }),
  recipe({
    id: 'bulgursalat', title: 'Bulgursalat med feta', minutes: 20, vegetar: true, su: true,
    art: art('skål', 'ris', '#FBE4E4', '#E6C98F', '#E04E3D', '#62A355'),
    ingredients: [i('bulgur', 150, 'g'), i('feta', 100, 'g'), i('agurk', 0.5, 'stk'), i('cherry', 200, 'g'), i('persille', 0.5, 'bundt'), i('citron', 0.5, 'stk')],
    steps: [
      'Kog bulgur i 3 dl letsaltet vand i 10 min. Lad den trække under låg i 5 min.',
      'Skær agurk og cherrytomater i små stykker, og hak persillen.',
      'Vend det hele med citronsaft, 2 spsk olie, salt og peber.',
      'Smuldr feta over.',
    ],
  }),
  recipe({
    id: 'couscous', title: 'Couscous med bagt grønt', minutes: 35, vegetar: true,
    art: art('fad', 'ris', '#E8E4F5', '#F0D48A', '#D94F3A', '#86AF4B'),
    ingredients: [i('couscous', 150, 'g'), i('squash', 1, 'stk'), i('peber', 1, 'stk'), i('log', 1, 'stk'), i('feta', 100, 'g'), i('citron', 0.5, 'stk')],
    steps: [
      'Tænd ovnen på 220 °C. Skær squash, peberfrugt og løg i grove stykker, og vend dem med olie og salt.',
      'Bag grøntsagerne i 25 min.',
      'Hæld 2 dl kogende vand over couscous. Lad det trække under låg i 5 min, og løsn med en gaffel.',
      'Vend grøntsager og citronsaft i, og top med feta.',
    ],
  }),
  recipe({
    id: 'marokkansk', title: 'Marokkansk kikærtegryde', minutes: 35, vegetar: true, su: true,
    art: art('skål', 'suppe', '#FDEBC8', '#CF5A2E', '#EFCB85', '#F08B33'),
    ingredients: [i('kikaert', 1, 'dåse'), i('tomat', 1, 'dåse'), i('gulerod', 2, 'stk'), i('log', 1, 'stk'), i('spids', 2, 'tsk'), i('couscous', 150, 'g')],
    steps: [
      'Svits løg i både, gulerødder i skiver og spidskommen i olie i 5 min.',
      'Tilsæt hakkede tomater og 1,5 dl vand, og lad det simre i 18 min.',
      'Tilsæt skyllede kikærter, og varm i 5 min. Smag til med salt.',
      'Hæld 2 dl kogende vand over couscous, lad det trække i 5 min, og server.',
    ],
  }),
];
