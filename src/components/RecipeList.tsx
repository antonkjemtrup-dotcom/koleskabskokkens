import type { IngredientId, Recipe } from '../data/types';
import { matchOf } from '../lib/match';
import type { ActiveOffers } from '../lib/offers';
import { go } from '../lib/router';
import { PlateArt } from './PlateArt';
import { FavoriteButton, MatchLabel, OfferLabel, RecipeFacts, SoonLabel } from './RecipeBits';

interface Props {
  recipes: readonly Recipe[];
  owned: ReadonlySet<IngredientId>;
  soon: ReadonlySet<IngredientId>;
  offers: ActiveOffers;
  label: string;
  /** Første ret vises stort, når den er et reelt forslag og ikke bare et søgeresultat. */
  featureFirst?: boolean;
}

export const RecipeList = ({ recipes, owned, soon, offers, label, featureFirst }: Props) => (
  <ul className="plain recipe-list" aria-label={label}>
    {recipes.map((r, n) => (
      <li key={r.id} className={featureFirst && n === 0 ? 'recipe-row feature' : 'recipe-row'}>
        <button className="recipe-open" onClick={() => go(`opskrift/${r.id}`)}>
          <PlateArt recipe={r} wide={featureFirst && n === 0} />
          <span className="recipe-text">
            <b>{r.title}</b>
            <RecipeFacts recipe={r} />
            <MatchLabel match={matchOf(r, owned)} />
            <SoonLabel recipe={r} soon={soon} />
            <OfferLabel recipe={r} offers={offers} />
          </span>
        </button>
        <FavoriteButton recipe={r} />
      </li>
    ))}
  </ul>
);
