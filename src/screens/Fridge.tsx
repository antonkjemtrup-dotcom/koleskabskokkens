import { AddForm } from '../components/AddForm';
import { Icon } from '../components/Icon';
import { PlateArt } from '../components/PlateArt';
import { toast } from '../components/Toast';
import { ingredient, QUICK_ADD } from '../data/ingredients';
import { RECIPES } from '../data/recipes';
import { isPossible, matchOf, ownedIds, sortRecipes } from '../lib/match';
import { go } from '../lib/router';
import { addToFridge, removeFromFridge, useStore } from '../store/store';

export const Fridge = ({ onFind }: { onFind: () => void }) => {
  const { fridge } = useStore();
  const owned = ownedIds(fridge);
  const quick = QUICK_ADD.filter((id) => !owned.has(id));
  const possible = RECIPES.filter((r) => isPossible(matchOf(r, owned))).length;

  const add = (text: string) => {
    const res = addToFridge(text);
    if (!res) return;
    if (!res.isNew) toast(`${res.item.name} er allerede i køleskabet`);
    else if (!res.item.ingredientId) toast('Tilføjet – men den indgår ikke i vores opskrifter endnu');
  };

  return (
    <main className="screen has-cta">
      <h1>Dit køleskab</h1>
      <p className="lead">Tilføj det, du har. Vi finder aftensmaden og bruger rester først.</p>
      <AddForm label="Tilføj ingrediens" placeholder="Tilføj ingrediens…" onAdd={add} />

      {quick.length > 0 && (
        <section>
          <h2>Hurtig-tilføj</h2>
          <div className="chips">
            {quick.map((id) => (
              <button key={id} className="chip" onClick={() => add(ingredient(id).name)}><Icon name="plus" />{ingredient(id).name}</button>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2>I køleskabet <span className="count">({fridge.length})</span></h2>
        {fridge.length ? (
          <ul className="chips" aria-label="Varer i køleskabet">
            {fridge.map((f) => (
              <li key={f.key} className={f.ingredientId ? 'tag' : 'tag custom'}>
                <span>{f.name}</span>
                <button onClick={() => removeFromFridge(f.key)} aria-label={`Fjern ${f.name}`}><Icon name="x" /></button>
              </li>
            ))}
          </ul>
        ) : <p className="empty">Køleskabet er tomt. Tilføj et par varer ovenfor.</p>}
      </section>

      <section>
        <h2>Bedste match lige nu</h2>
        <ul className="plain">
          {sortRecipes(RECIPES, owned).slice(0, 3).map((r) => {
            const m = matchOf(r, owned);
            return (
              <li key={r.id}>
                <button className="mini" onClick={() => go(`opskrift/${r.id}`)}>
                  <PlateArt recipe={r} />
                  <span><b>{r.title}</b><span className="muted">{m.have} af {m.total} ingredienser</span></span>
                  <Icon name="chev" />
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="cta-bar">
        <button className="btn cta" disabled={!possible} onClick={onFind}>Find aftensmad nu ({possible})</button>
      </div>
    </main>
  );
};
