# KøleskabsKokkens

Dansk PWA, der finder aftensmad ud fra det, du har i køleskabet. Vite, React og TypeScript. Ingen backend: alle brugerens data ligger i telefonens egen lagring.

## Kom i gang

```sh
npm install
npx playwright install chromium-headless-shell   # kun første gang
npm run dev        # udvikling
npm run build      # typetjek og byg til dist/
npm test           # alle tests mod den byggede app (kør build først)
```

## Hvor ting ligger

| Mappe | Indhold |
| --- | --- |
| `src/data` | Datamodel, ingredienser, opskrifter og juridiske tekster |
| `src/store` | Én store, én `save()`, migrering fra prototypen (`kk_state_v1`) |
| `src/lib` | Matching, skalering, sammenlægning, udløb, kvittering og tilbud |
| `src/screens`, `src/components` | Skærme og byggeklodser |
| `tests` | Playwright: flows, udseende, WCAG, OCR og ren logik |
| `prototype` | Den oprindelige prototype |

## Ugens tilbud

Ret `public/offers.json`. Det kan gøres direkte på github.com: åbn filen, tryk på blyanten, og gem. Testene kører, og tilbuddene er online efter få minutter.

```json
{ "store": "Butikkens navn", "ingredient": "løg", "product": "Gule løg, 1 kg", "price": 9,
  "validFrom": "2026-01-02", "validTo": "2026-01-08" }
```

- Se et helt eksempel i `docs/offers.eksempel.json`.
- `ingredient` er navnet på varen i appen eller dens id i `src/data/ingredients.ts`.
- `price` skrives med punktum: `12.5`.
- Tilbud vises kun i gyldighedsperioden, så gamle rækker gør ingen skade.
- Er der en fejl i filen, stopper testen udgivelsen og skriver, hvilken række den er gal med.

Filen er tom fra start, fordi der ikke må stå opdigtede priser i appen.

**Hvorfor i hånden?** Der blev ikke fundet en gratis og lovlig kilde til ugens tilbud (undersøgt december 2026). [Tjeks API](https://tjek.com/apis-and-sdks) (eTilbudsavis) ser ud til at kræve en [kundeaftale](https://tjek.com/terms). [Salling Groups API](https://developer.sallinggroup.com/api-reference) dækker nedsatte varer tæt på udløb, ikke ugens tilbud, og kræver en nøgle, som ikke må ligge i en app uden server. Skrab ikke butikkernes sider.

## Push i baggrunden

Påmindelser vises i dag højst én gang om dagen, når appen åbnes. Påmindelser, mens appen er lukket, kræver:

1. En server, der gemmer hver telefons push-abonnement og varernes udløbsdatoer.
2. Et dagligt job, der sender Web Push med VAPID-nøgler.
3. En `push`-handler i service workeren.
4. Ny privatlivspolitik og samtykke, fordi data så forlader telefonen.

På iPhone virker det kun, når appen er lagt på hjemmeskærmen.

## Annoncer

Der er ingen annoncer. `AdSlot` er tom, til `FEATURES.ads` i `src/features.ts` slås til, og den kan ikke placeres på en opskrifts side. Før der kobles et netværk på:

- Vis kun personlige annoncer, når `consent.ads` er sand.
- Appen er for 15+. Få afklaret, hvad reglerne og annoncenetværket siger om personlige annoncer til brugere under 18.
- Opdatér privatlivs- og cookiepolitikken med netværkets navn.

## Før rigtig lancering

Udfyld pladsholderne i [kantede parenteser] i `src/data/legal.ts`.
