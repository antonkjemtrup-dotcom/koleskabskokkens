import { art, i, recipe } from './build';

export const ovn = [
  recipe({
    id: 'bagtkartoffel', title: 'Bagt kartoffel med tundressing', minutes: 60, su: true,
    art: art('tallerken', 'rund', '#E3EEF0', '#D3A15C', '#FFF8E3', '#F0C23C'),
    ingredients: [i('kartoffel', 600, 'g'), i('tun', 1, 'dåse'), i('cremef', 1, 'dl'), i('majs', 0.5, 'dåse'), i('foraar', 0.5, 'bundt')],
    steps: [
      'Tænd ovnen på 200 °C. Vask store kartofler, prik dem med en gaffel, og bag dem i 50–55 min.',
      'Rør tun, creme fraiche, majs og hakkede forårsløg sammen. Smag til med salt og peber.',
      'Skær et kryds i kartoflerne, klem dem op, og fyld dem med dressingen.',
    ],
  }),
  recipe({
    id: 'laks', title: 'Ovnbagt laks med dild', minutes: 35,
    art: art('fad', 'skiver', '#E0F0EC', '#F2E2A8', '#F08F6C', '#5A9A55'),
    ingredients: [i('laks', 250, 'g'), i('kartoffel', 500, 'g'), i('citron', 0.5, 'stk'), i('dild', 0.5, 'bundt'), i('cremef', 1, 'dl')],
    steps: [
      'Tænd ovnen på 200 °C. Skær kartoflerne i tynde både, vend dem med olie og salt, og bag dem i 15 min.',
      'Læg laksen i fadet, krydr den, og læg citronskiver på. Bag videre i 12–14 min.',
      'Rør creme fraiche med hakket dild, salt og peber, og server til.',
    ],
  }),
  recipe({
    id: 'kyllingfad', title: 'Kylling og rodfrugter i fad', minutes: 50,
    art: art('fad', 'stykker', '#F5EAD0', '#DB9A48', '#EF7F2E', '#A9472C'),
    ingredients: [i('kylling', 300, 'g'), i('kartoffel', 400, 'g'), i('gulerod', 3, 'stk'), i('log', 1, 'stk'), i('paprika', 2, 'tsk')],
    steps: [
      'Tænd ovnen på 210 °C. Skær kartofler, gulerødder og løg i mindre stykker.',
      'Vend grøntsagerne med 2 spsk olie, halvdelen af paprikaen og salt. Bag dem i 20 min.',
      'Krydr kyllingen med resten af paprikaen, og læg den ovenpå.',
      'Bag i 20 min mere, til kyllingen er gennemstegt.',
    ],
  }),
  recipe({
    id: 'gronlasagne', title: 'Grøntsagslasagne', minutes: 60, vegetar: true,
    art: art('fad', 'skiver', '#EAF0E0', '#D1492F', '#F6D88D', '#4E8E45'),
    ingredients: [i('lasagne', 6, 'stk'), i('squash', 1, 'stk'), i('spinat', 150, 'g'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('hytteost', 200, 'g'), i('ost', 100, 'g')],
    steps: [
      'Tænd ovnen på 200 °C. Svits hakket løg og revet squash i olie i 6 min.',
      'Tilsæt hakkede tomater og 1 dl vand, og lad det simre i 8 min. Rør spinaten i.',
      'Læg sauce, lasagneplader og hytteost i lag i et lille fad. Slut med sauce, og drys osten over.',
      'Bag i 35 min, og lad lasagnen hvile i 5 min.',
    ],
  }),
  recipe({
    id: 'lasagne', title: 'Klassisk lasagne', minutes: 70,
    art: art('fad', 'skiver', '#F7E1E1', '#A83A26', '#F9E2AE', '#E6A640'),
    ingredients: [i('okse', 300, 'g'), i('lasagne', 6, 'stk'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('maelk', 4, 'dl'), i('mel', 30, 'g'), i('smor', 30, 'g'), i('ost', 100, 'g')],
    steps: [
      'Tænd ovnen på 200 °C. Brun oksekød og hakket løg. Tilsæt hakkede tomater og 1 dl vand, og lad det simre i 15 min.',
      'Smelt smør, pisk melet i, og tilsæt mælken lidt ad gangen. Kog i 3 min, og smag til.',
      'Læg kødsauce, lasagneplader og hvid sauce i lag i et lille fad. Slut med hvid sauce, og drys osten over.',
      'Bag i 35 min, og lad lasagnen hvile i 10 min.',
    ],
  }),
  recipe({
    id: 'blomkaal', title: 'Bagt blomkål med kikærter', minutes: 40, vegetar: true, su: true,
    art: art('fad', 'stykker', '#F1EDFA', '#F5E8CB', '#E3A72F', '#CF8B3A'),
    ingredients: [i('blomkaal', 1, 'stk'), i('kikaert', 1, 'dåse'), i('karry', 2, 'tsk'), i('yoghurt', 1.5, 'dl'), i('citron', 0.5, 'stk')],
    steps: [
      'Tænd ovnen på 220 °C. Del blomkålen i buketter, og skyl kikærterne.',
      'Vend begge dele med karry, 3 spsk olie og salt. Bag i 28–30 min, til kanterne er brune.',
      'Rør yoghurt med citronsaft og salt, og hæld den over.',
    ],
  }),
  recipe({
    id: 'porrefrittata', title: 'Frittata med porre og kartoffel', minutes: 35, vegetar: true, su: true,
    art: art('pande', 'rund', '#DFEAD2', '#F6D55C', '#86B75A', '#F9EDC2'),
    ingredients: [i('aeg', 5, 'stk'), i('porre', 1, 'stk'), i('kartoffel', 200, 'g'), i('ost', 60, 'g'), i('maelk', 0.5, 'dl')],
    steps: [
      'Skær kartoflerne i små tern, og steg dem i olie i 10 min.',
      'Tilsæt porre i tynde ringe, og steg i 4 min.',
      'Pisk æg, mælk, ost, salt og peber sammen, og hæld det over.',
      'Læg låg på, og lad frittataen sætte sig ved lav varme i 10–12 min.',
    ],
  }),
  recipe({
    id: 'fyldtpeber', title: 'Fyldte peberfrugter', minutes: 50, vegetar: true,
    art: art('fad', 'rund', '#FFF4DC', '#D8402C', '#F6D27A', '#6A2C20'),
    ingredients: [i('peber', 3, 'stk'), i('ris', 100, 'g'), i('kidney', 1, 'dåse'), i('tomat', 0.5, 'dåse'), i('spids', 1, 'tsk'), i('ost', 80, 'g')],
    steps: [
      'Tænd ovnen på 200 °C. Kog risene.',
      'Bland ris, skyllede bønner, hakkede tomater, spidskommen, salt og halvdelen af osten.',
      'Halvér peberfrugterne på langs, fjern kernerne, og fyld dem.',
      'Drys resten af osten over, og bag i 25–30 min.',
    ],
  }),
  recipe({
    id: 'fyldtsodkart', title: 'Fyldte søde kartofler', minutes: 55, vegetar: true, su: true,
    art: art('tallerken', 'rund', '#E0E9F5', '#E67A2E', '#7B2D24', '#FFFBEF'),
    ingredients: [i('sodkart', 2, 'stk'), i('kidney', 1, 'dåse'), i('feta', 75, 'g'), i('cremef', 1, 'dl'), i('spids', 1, 'tsk'), i('lime', 0.5, 'stk')],
    steps: [
      'Tænd ovnen på 200 °C. Prik de søde kartofler med en gaffel, og bag dem i 45 min.',
      'Varm skyllede bønner med spidskommen og lidt olie.',
      'Skær kartoflerne op, og fyld dem med bønner, creme fraiche og feta.',
      'Pres lime over.',
    ],
  }),
  recipe({
    id: 'torsk', title: 'Torsk i tomat', minutes: 30,
    art: art('pande', 'skiver', '#D8E7EC', '#CC4630', '#FFFAF0', '#7FA650'),
    ingredients: [i('torsk', 300, 'g'), i('tomat', 1, 'dåse'), i('log', 1, 'stk'), i('hvid', 2, 'fed'), i('oregano', 1, 'tsk'), i('brod', 4, 'skiver')],
    steps: [
      'Svits hakket løg og hvidløg i olie i 4 min.',
      'Tilsæt hakkede tomater, oregano og lidt salt, og lad det simre i 10 min.',
      'Læg torsken i saucen, og lad den trække under låg i 7–9 min, til den let deler sig.',
      'Server med brød.',
    ],
  }),
  recipe({
    id: 'aubergine', title: 'Aubergine med tomat og ost', minutes: 45, vegetar: true,
    art: art('fad', 'rund', '#F0E6F4', '#C53F2B', '#5B3256', '#FBEBB9'),
    ingredients: [i('aubergine', 1, 'stk'), i('tomat', 1, 'dåse'), i('hvid', 2, 'fed'), i('ost', 125, 'g'), i('basil', 0.5, 'bundt'), i('brod', 4, 'skiver')],
    steps: [
      'Tænd ovnen på 210 °C. Skær auberginen i 1 cm skiver, pensl dem med olie, og bag dem i 15 min.',
      'Rør hakkede tomater med revet hvidløg, salt og peber.',
      'Læg aubergine og tomat i lag i et fad, og drys osten over. Bag i 20 min.',
      'Top med basilikum, og server med brød.',
    ],
  }),
];
