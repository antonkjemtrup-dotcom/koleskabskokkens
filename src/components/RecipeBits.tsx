import { ingredient } from '../data/ingredients';
import type { IngredientId, Recipe } from '../data/types';
import { joinNames } from '../lib/expiry';
import { isPossible, usesSoon, type Match } from '../lib/match';
import type { ActiveOffers } from '../lib/offers';
import { toggleFavorite, useStore } from '../store/store';
import { Icon } from './Icon';
import { toast } from './Toast';

export const MatchLabel = ({ match, long }: { match: Match; long?: boolean }) => (
  <span className={isPossible(match) ? 'match good' : 'match low'}>
    {long ? `Du har ${match.have} ud af ${match.total} ingredienser` : `${match.have} af ${match.total} ingredienser`}
  </span>
);

/** Markering af opskrifter, der redder en vare fra skraldespanden. */
export const SoonLabel = ({ recipe, soon }: { recipe: Recipe; soon: ReadonlySet<IngredientId> }) => {
  const names = usesSoon(recipe, soon).map((id) => ingredient(id).name.toLowerCase());
  return names.length ? <span className="soon-label">Redder {joinNames(names)}</span> : null;
};

export const OfferLabel = ({ recipe, offers }: { recipe: Recipe; offers: ActiveOffers }) => {
  const names = recipe.ingredients.flatMap((x) => (offers.has(x.id) ? [ingredient(x.id).name.toLowerCase()] : []));
  return names.length ? <span className="offer-label">Tilbud på {joinNames(names)}</span> : null;
};

export const RecipeFacts = ({ recipe }: { recipe: Recipe }) => (
  <span className="facts">
    <span className="fact"><Icon name="clock" />{recipe.minutes} min</span>
    {recipe.tags.includes('vegetar') && <span className="fact">Vegetar</span>}
    {recipe.tags.includes('su-venlig') && <span className="fact">SU-venlig</span>}
  </span>
);

export const FavoriteButton = ({ recipe, raised }: { recipe: Recipe; raised?: boolean }) => {
  const on = useStore().favorites.includes(recipe.id);
  return (
    <button
      className={`icon-btn heart${on ? ' on' : ''}${raised ? ' raised' : ''}`}
      aria-pressed={on}
      aria-label={`${recipe.title} som favorit`}
      onClick={() => toast(toggleFavorite(recipe.id) ? 'Gemt som favorit' : 'Fjernet fra favoritter')}
    >
      <Icon name="heart" filled={on} />
    </button>
  );
};
