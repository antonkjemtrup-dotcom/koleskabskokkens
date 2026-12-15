import { ingredient } from '../data/ingredients';
import type { IngredientId } from '../data/types';
import { shortDate } from '../lib/dates';
import { formatPrice, type ActiveOffers } from '../lib/offers';

/** "På tilbud denne uge" øverst i Opskrifter. Et tryk søger på varen. */
export const OfferStrip = ({ offers, onPick }: { offers: ActiveOffers; onPick: (name: string) => void }) => (
  <section className="offers" aria-label="På tilbud denne uge">
    <h2>På tilbud denne uge</h2>
    <ul tabIndex={0} aria-label="Tilbud">
      {[...offers.values()].flat().map((o) => (
        <li key={`${o.store}${o.product}${o.validFrom}`}>
          <button onClick={() => onPick(ingredient(o.ingredientId).name)}>
            <b>{o.product}</b>
            <span className="offer-price">{formatPrice(o.price)}</span>
            <span className="muted">{o.store} til {shortDate(o.validTo)}</span>
          </button>
        </li>
      ))}
    </ul>
  </section>
);

/** "Løg er på tilbud i Netto" */
export const OfferLines = ({ ids, offers }: { ids: readonly IngredientId[]; offers: ActiveOffers }) => {
  const lines = ids.flatMap((id) => offers.get(id) ?? []);
  return lines.length > 0 && (
    <ul className="plain offer-lines" aria-label="Tilbud på ingredienser">
      {lines.map((o) => (
        <li key={`${o.store}${o.product}${o.validFrom}`}>
          <b>{ingredient(o.ingredientId).name} er på tilbud i {o.store}</b>
          <span className="muted">{o.product}, {formatPrice(o.price)} til og med {shortDate(o.validTo)}</span>
        </li>
      ))}
    </ul>
  );
};
