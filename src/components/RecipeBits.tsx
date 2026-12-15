import type { Recipe } from '../data/types';
import { isPossible, type Match } from '../lib/match';
import { toggleFavorite, useStore } from '../store/store';
import { Icon } from './Icon';
import { toast } from './Toast';

export const MatchLabel = ({ match, long }: { match: Match; long?: boolean }) => (
  <span className={isPossible(match) ? 'match good' : 'match low'}>
    {long ? `Du har ${match.have} ud af ${match.total} ingredienser` : `${match.have} af ${match.total} ingredienser`}
  </span>
);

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
