import { useState } from 'react';
import { ConfirmSheet } from '../components/ConfirmSheet';
import { Icon } from '../components/Icon';
import { PlateArt } from '../components/PlateArt';
import { SearchField } from '../components/SearchField';
import { Sheet } from '../components/Sheet';
import { toast } from '../components/Toast';
import { RECIPES, recipeById } from '../data/recipes';
import type { ISODate } from '../data/types';
import { dayName, shortDate, weekFrom } from '../lib/dates';
import { matchOf } from '../lib/match';
import { go } from '../lib/router';
import { searchRecipes } from '../lib/search';
import { useKitchen } from '../lib/useKitchen';
import { useToday } from '../lib/useToday';
import { clearWeek, planRecipe, shopForWeek, togglePlanDone, unplan, useStore } from '../store/store';

const PickSheet = ({ day, onClose }: { day: ISODate; onClose: () => void }) => {
  const { owned, sort } = useKitchen();
  const [query, setQuery] = useState('');
  const list = sort(searchRecipes(RECIPES, query));
  return (
    <Sheet title="Vælg opskrift" onClose={onClose}>
      <p className="muted">Sorteret efter hvad du har.</p>
      <SearchField value={query} onChange={setQuery} />
      {!list.length && <p className="empty">Ingen opskrifter passer til “{query.trim()}”.</p>}
      <ul className="plain">
        {list.map((r) => {
          const m = matchOf(r, owned);
          return (
            <li key={r.id}>
              <button className="mini" onClick={() => { planRecipe(day, r.id); onClose(); }}>
                <PlateArt recipe={r} />
                <span><b>{r.title}</b><span className="muted">{r.minutes} min, {m.have} af {m.total} ingredienser</span></span>
              </button>
            </li>
          );
        })}
      </ul>
      <button className="btn soft wide" onClick={onClose}>Annuller</button>
    </Sheet>
  );
};

export const Week = () => {
  const { plan } = useStore();
  const today = useToday();
  const [picking, setPicking] = useState<ISODate | null>(null);
  const [clearing, setClearing] = useState(false);
  const [message, setMessage] = useState('');

  const days = weekFrom(today).map((day) => {
    const p = plan[day];
    const recipe = p && recipeById(p.recipeId);
    return { day, recipe, done: p?.done === true };
  });
  const planned = days.filter((d) => d.recipe);
  const cooked = planned.filter((d) => d.done).length;

  const makeList = () => {
    const n = shopForWeek(today);
    setMessage(n ? `Samlet indkøbsliste lavet med ${n} ${n === 1 ? 'vare' : 'varer'}. Mængder er lagt sammen på tværs af dage.` : 'Du har allerede alt til ugens retter.');
  };

  return (
    <main className="screen">
      <h1>Ugeplan</h1>
      <p className="lead">
        {planned.length ? `${cooked} lavet færdig, ${planned.length - cooked} tilbage` : 'Planlæg de næste 7 dage – så slipper du for at tænke over det kl. 17.'}
      </p>
      <ul className="plain days" aria-label="De næste 7 dage">
        {days.map(({ day, recipe, done }) => (
          <li key={day} className="day" data-day={day}>
            <span className="day-name"><b>{dayName(today, day)}</b><span className="muted">{shortDate(day)}</span></span>
            {recipe ? (
              <>
                <button className="tick" role="checkbox" aria-checked={done} aria-label={`Markér ${recipe.title} som lavet`} onClick={() => togglePlanDone(day)}>
                  <span className="box">{done && <Icon name="check" />}</span>
                </button>
                <button className={done ? 'day-title done' : 'day-title'} onClick={() => go(`opskrift/${recipe.id}`)}>{recipe.title}</button>
                <button className="icon-btn" aria-label={`Fjern ${recipe.title}`} onClick={() => { unplan(day); setMessage(''); }}><Icon name="x" /></button>
              </>
            ) : <button className="pick" onClick={() => setPicking(day)}>Vælg opskrift</button>}
          </li>
        ))}
      </ul>
      {planned.length > 0 && (
        <>
          <button className="btn wide" onClick={makeList}>Lav samlet indkøbsliste</button>
          <p className="muted center" role="status">{message}</p>
          <div className="btn-row">
            <button className="btn soft" onClick={() => go('indkob')}>Åbn indkøbsliste</button>
            <button className="btn soft-danger" onClick={() => setClearing(true)}>Ryd uge</button>
          </div>
        </>
      )}
      {picking && <PickSheet day={picking} onClose={() => { setPicking(null); setMessage(''); }} />}
      {clearing && (
        <ConfirmSheet title="Ryd ugeplanen?" body="Alle planlagte dage fjernes. Din indkøbsliste bliver ikke ændret." action="Ryd uge"
          onClose={() => setClearing(false)} onConfirm={() => { clearWeek(today); setMessage(''); setClearing(false); toast('Ugen er ryddet'); }} />
      )}
    </main>
  );
};
