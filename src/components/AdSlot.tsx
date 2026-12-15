import { FEATURES } from '../features';

/** Kun rolige steder. Opskriftens detaljeside er med vilje ikke en mulighed: aldrig en annonce midt i trinene. */
export type AdPlacement = 'opskriftsliste-bund' | 'indkøbsliste-bund';

/** Viser intet, før FEATURES.ads er slået til. Se README, før der kobles et annoncenetværk på. */
export const AdSlot = ({ placement }: { placement: AdPlacement }) => {
  if (!FEATURES.ads) return null;
  return <aside className="ad-slot" aria-label="Annonce" data-placement={placement} />;
};
