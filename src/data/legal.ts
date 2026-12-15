export const LEGAL = {
  privatliv: {
    title: 'Privatlivspolitik',
    body: [
      'KøleskabsKokkens gemmer alle dine data (køleskab, udløbsdatoer, favoritter, ugeplan og indkøbsliste) lokalt på din enhed. Vi sender ingen personoplysninger til en server.',
      'Hvis du siger ja til anonym statistik, indsamles kun anonyme brugsdata uden mulighed for at identificere dig.',
      'Når du scanner en kvittering, læses billedet i browseren på din egen enhed. Billedet sendes ikke til nogen og gemmes ikke. Kun de varer, du selv vælger, bliver lagt i køleskabet.',
      'Påmindelser om udløbsdatoer laves på din egen telefon og sendes ikke gennem en server.',
      'Dataansvarlig: [FIRMANAVN], CVR [CVR-NR], [ADRESSE], [E-MAIL].',
      'Du kan til enhver tid slette alle data under “Slet alle mine data”. Du kan klage til Datatilsynet.',
    ],
  },
  vilkaar: {
    title: 'Vilkår for brug',
    body: [
      'Appen er til personligt brug og kræver, at du er mindst 15 år. Opskrifter og mængder er vejledende – tjek altid for allergener.',
      '[FIRMANAVN] er ikke ansvarlig for madlavningsresultater eller allergiske reaktioner.',
    ],
  },
  cookies: {
    title: 'Cookiepolitik',
    body: [
      'Vi bruger kun lokal lagring, som er nødvendig for, at appen kan huske dine varer. Anonym statistik bruges kun, hvis du har givet samtykke.',
      'Appen viser ingen annoncer i dag. Personlige annoncer er slået fra, medmindre du selv slår dem til.',
      'Du kan ændre dit valg under “Cookie-indstillinger”.',
    ],
  },
  refusion: {
    title: 'Refusionspolitik',
    body: [
      'Appen er gratis. Hvis der senere tilbydes betalte funktioner, gælder 14 dages fortrydelsesret efter forbrugeraftaleloven, og køb via App Store / Google Play refunderes efter deres regler.',
    ],
  },
  tilgaengelighed: {
    title: 'Tilgængelighedserklæring',
    body: [
      'Vi stræber efter at følge WCAG 2.1 AA: tilstrækkelig farvekontrast, store trykflader og skærmlæser-etiketter. Fandt du et problem? Skriv til [E-MAIL].',
    ],
  },
  om: {
    title: 'Om os',
    body: [
      'KøleskabsKokkens hjælper travle mennesker med at beslutte aftensmad ud fra det, de har – og smide mindre mad ud.',
      'Udviklet af [FIRMANAVN], [ADRESSE], CVR [CVR-NR].',
    ],
  },
} as const satisfies Record<string, { title: string; body: readonly string[] }>;

export type LegalPage = keyof typeof LEGAL;
export const isLegalPage = (p: string): p is LegalPage => Object.hasOwn(LEGAL, p);
