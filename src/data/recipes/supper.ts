import { art, i, recipe } from './build';

export const supper = [
  recipe({
    id: 'linsesuppe', title: 'Linsesuppe med citron', minutes: 30, vegetar: true, su: true,
    art: art('skål', 'suppe', '#E4F0F0', '#E58B33', '#F9D66E', '#699B45'),
    ingredients: [i('linse', 150, 'g'), i('gulerod', 2, 'stk'), i('log', 1, 'stk'), i('hvid', 2, 'fed'), i('spids', 2, 'tsk'), i('boul', 1, 'terning'), i('citron', 0.5, 'stk')],
    steps: [
      'Svits hakket løg, hvidløg, gulerod i tern og spidskommen i olie i 5 min.',
      'Tilsæt skyllede linser, bouillon og 8 dl vand. Kog i 18 min, til linserne er møre.',
      'Blend suppen, hvis du vil have den glat. Smag til med citronsaft, salt og peber.',
    ],
  }),
  recipe({
    id: 'gulerodssuppe', title: 'Gulerodssuppe med ingefær', minutes: 30, vegetar: true, su: true,
    art: art('skål', 'suppe', '#EFE9D9', '#F07F23', '#FFF3DE', '#F9B65C'),
    ingredients: [i('gulerod', 6, 'stk'), i('log', 1, 'stk'), i('ingefaer', 15, 'g'), i('kokos', 0.5, 'dåse'), i('boul', 1, 'terning')],
    steps: [
      'Svits hakket løg og revet ingefær i olie i 3 min.',
      'Tilsæt gulerødder i skiver, bouillon og 6 dl vand. Kog i 18 min.',
      'Blend suppen med kokosmælk, og smag til med salt.',
    ],
  }),
  recipe({
    id: 'kyllingenudelsuppe', title: 'Nudelsuppe med kylling', minutes: 20,
    art: art('skål', 'pasta', '#FDF0E6', '#EED28D', '#F29A4A', '#58994C'),
    ingredients: [i('kylling', 200, 'g'), i('nudel', 100, 'g'), i('boul', 1, 'terning'), i('gulerod', 1, 'stk'), i('foraar', 0.5, 'bundt'), i('soja', 1, 'spsk')],
    steps: [
      'Kog 9 dl vand op med bouillon og soja.',
      'Skær kylling og gulerod i tynde strimler, og kog dem i suppen i 6–7 min, til kyllingen er gennemkogt.',
      'Kom nudlerne i, og kog dem møre.',
      'Top med hakkede forårsløg.',
    ],
  }),
  recipe({
    id: 'minestrone', title: 'Minestrone', minutes: 35, vegetar: true, su: true,
    art: art('skål', 'suppe', '#E9F2DF', '#D75A36', '#FBF0CF', '#73A847'),
    ingredients: [i('hvidbonne', 1, 'dåse'), i('tomat', 1, 'dåse'), i('gulerod', 2, 'stk'), i('squash', 1, 'stk'), i('log', 1, 'stk'), i('pasta', 80, 'g'), i('boul', 1, 'terning')],
    steps: [
      'Svits løg, gulerødder og squash i små tern i olie i 5 min.',
      'Tilsæt hakkede tomater, bouillon og 7 dl vand. Kog i 12 min.',
      'Tilsæt pasta og skyllede hvide bønner, og kog, til pastaen er mør.',
      'Smag til med salt og peber.',
    ],
  }),
  recipe({
    id: 'ramen', title: 'Hurtig ramen med æg', minutes: 15, vegetar: true, su: true,
    art: art('skål', 'pasta', '#E6E6F0', '#C07A3C', '#FFD24D', '#3D7A40'),
    ingredients: [i('nudel', 150, 'g'), i('aeg', 2, 'stk'), i('boul', 1, 'terning'), i('soja', 2, 'spsk'), i('spinat', 75, 'g'), i('foraar', 0.5, 'bundt')],
    steps: [
      'Kog æggene i 7 min, skyl dem kolde, og pil dem.',
      'Kog 8 dl vand op med bouillon og soja. Kog nudlerne møre i suppen.',
      'Rør spinaten i, til den falder sammen.',
      'Top med halve æg og hakkede forårsløg.',
    ],
  }),
  recipe({
    id: 'broccolisuppe', title: 'Broccolisuppe', minutes: 25, vegetar: true,
    art: art('skål', 'suppe', '#FBE8E0', '#8DB562', '#E9F1CF', '#48823F'),
    ingredients: [i('broccoli', 1, 'stk'), i('kartoffel', 200, 'g'), i('log', 1, 'stk'), i('boul', 1, 'terning'), i('floede', 1, 'dl'), i('brod', 4, 'skiver')],
    steps: [
      'Svits hakket løg i olie i 3 min. Tilsæt skrællede kartofler i små tern, bouillon og 6 dl vand.',
      'Kog i 8 min. Tilsæt broccoli i buketter, og kog i 6 min mere.',
      'Blend suppen, rør fløden i, og smag til.',
      'Server med ristet brød.',
    ],
  }),
];
