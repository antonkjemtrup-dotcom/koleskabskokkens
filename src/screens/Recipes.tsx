import { OfferStrip } from '../components/OfferStrip';
import { FavoriteButton, MatchLabel, OfferLabel, RecipeFacts, SoonLabel } from '../components/RecipeBits';
import { PlateArt } from '../components/PlateArt';
import { SearchField } from '../components/SearchField';
import { RECIPES } from '../data/recipes';
import type { Recipe } from '../data/types';
import { matchOf } from '../lib/match';
import { cheapestFirst, useOffers } from '../lib/offers';
import { go } from '../lib/router';
import { searchRecipes } from '../lib/search';
import { useKitchen } from '../lib/useKitchen';
import { useStore } from '../store/store';

const FILTERS = {
  alle: { label: 'Alle', test: () => true },
  favoritter: { label: 'Favoritter', test: (r: Recipe, fav: readonly string[]) => fav.includes(r.id) },
  hurtig: { label: 'Under 20 min', test: (r: Recipe) => r.tags.includes('under-20') },
  su: { label: 'SU-venlig', test: (r: Recipe) => r.tags.includes('su-venlig') },
  vegetar: { label: 'Vegetar', test: (r: Recipe) => r.tags.includes('vegetar') },
  billigst: { label: 'Billigst nu', test: () => true },
} as const;

export type Filter = keyof typeof FILTERS;

export interface RecipeView { filter: Filter; query: string }
export const DEFAULT_VIEW: RecipeView = { filter: 'alle', query: '' };
/** Søgefeltet er kun en hjælp, når listen er lang. */
const SEARCHABLE = RECIPES.length > 20;

export const Recipes = ({ view, onView }: { view: RecipeView; onView: (v: RecipeView) => void }) => {
  const { filter, query } = view;
  const { favorites } = useStore();
  const { owned, soon, sort } = useKitchen();
  const offers = useOffers();
  const hits = searchRecipes(RECIPES, query).filter((r) => FILTERS[filter].test(r, favorites));
  const list = filter === 'billigst' ? cheapestFirst(sort(hits), offers, owned) : sort(hits, true);
  const noOffers = filter === 'billigst' && offers.size === 0;

  return (
    <main className="screen">
      <h1>Opskrifter</h1>
      <p className="lead">{filter === 'billigst' ? 'Retter, hvor mest muligt er på tilbud eller allerede i køleskabet.' : 'Sorteret efter hvad du allerede har.'}</p>
      {SEARCHABLE && <SearchField value={query} onChange={(q) => onView({ ...view, query: q })} />}
      <div className="chips" role="group" aria-label="Filtre">
        {(Object.keys(FILTERS) as Filter[]).map((f) => (
          <button key={f} className="chip" aria-pressed={filter === f} onClick={() => onView({ ...view, filter: f })}>{FILTERS[f].label}</button>
        ))}
      </div>
      {offers.size > 0 && !query && (filter === 'alle' || filter === 'billigst') && (
        <OfferStrip offers={offers} onPick={(name) => onView({ filter: 'alle', query: name })} />
      )}
      {list.length ? (
        <ul className="plain recipe-list" aria-label="Opskrifter">
          {list.map((r) => (
            <li key={r.id} className="recipe-row">
              <button className="recipe-open" onClick={() => go(`opskrift/${r.id}`)}>
                <PlateArt recipe={r} />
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
      ) : (
        noOffers ? <p className="empty">Der er ikke lagt tilbud ind for denne uge.</p>
        : query.trim() ? <p className="empty">Ingen opskrifter passer til “{query.trim()}”{filter !== 'alle' && ` under ${FILTERS[filter].label}`}. Prøv en anden ingrediens.</p>
        : <p className="empty">Ingen opskrifter her endnu. {filter === 'favoritter' && 'Tryk på hjertet på en opskrift for at gemme den.'}</p>
      )}
    </main>
  );
};
