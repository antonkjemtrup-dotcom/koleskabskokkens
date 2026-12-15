import { useState } from 'react';
import { FavoriteButton, MatchLabel, RecipeFacts } from '../components/RecipeBits';
import { Icon } from '../components/Icon';
import { OfferLines } from '../components/OfferStrip';
import { PlateArt } from '../components/PlateArt';
import { toast } from '../components/Toast';
import { ingredient } from '../data/ingredients';
import type { IngredientId, Recipe } from '../data/types';
import { matchOf, missingFrom } from '../lib/match';
import { expiryText } from '../lib/expiry';
import { useOffers } from '../lib/offers';
import { back } from '../lib/router';
import { formatQty, scale } from '../lib/scale';
import { useKitchen } from '../lib/useKitchen';
import { addNeeds, useStore } from '../store/store';

/** Afkrydsede trin huskes, så længe appen er åben, ligesom i prototypen. */
const doneSteps = new Map<string, ReadonlySet<number>>();

export const RecipeDetail = ({ recipe }: { recipe: Recipe }) => {
  const { fridge } = useStore();
  const offers = useOffers();
  const [persons, setPersons] = useState(2);
  const [done, setDone] = useState(() => doneSteps.get(recipe.id) ?? new Set<number>());
  const { owned, soon, today } = useKitchen();
  const expiresOf = (id: IngredientId) => (soon.has(id) ? fridge.find((f) => f.ingredientId === id)?.expires : null);
  const missing = missingFrom(recipe, owned, persons);

  const toggleStep = (n: number) => {
    const next = new Set(done);
    if (!next.delete(n)) next.add(n);
    doneSteps.set(recipe.id, next);
    setDone(next);
  };

  return (
    <main className="screen detail">
      <div className="hero">
        <PlateArt recipe={recipe} wide />
        <div className="hero-top">
          <button className="icon-btn raised" aria-label="Tilbage" onClick={() => back('opskrifter')}><Icon name="back" /></button>
          <FavoriteButton recipe={recipe} raised />
        </div>
      </div>
      <h1>{recipe.title}</h1>
      <RecipeFacts recipe={recipe} />
      <MatchLabel match={matchOf(recipe, owned)} long />

      <section>
        <div className="section-head">
          <h2>Ingredienser</h2>
          <div className="stepper" role="group" aria-label="Portioner">
            <button disabled={persons <= 1} onClick={() => setPersons(persons - 1)} aria-label="Færre"><Icon name="minus" /></button>
            <output>{persons} pers.</output>
            <button disabled={persons >= 4} onClick={() => setPersons(persons + 1)} aria-label="Flere"><Icon name="plus" /></button>
          </div>
        </div>
        <p className="muted">Salt, peber, olie og vand regner vi med, at du har.</p>
        <ul className="plain ingredients" aria-label="Ingredienser">
          {recipe.ingredients.map((x) => {
            const expires = expiresOf(x.id);
            return (
              <li key={x.id} className={owned.has(x.id) ? undefined : 'missing'}>
                <span>
                  <b>{ingredient(x.id).name}</b>
                  {!owned.has(x.id) && <span className="missing-label">mangler</span>}
                  {expires && <span className="missing-label">{expiryText(expires, today)}</span>}
                </span>
                <span className="qty">{formatQty(scale(x.qty, persons), x.unit)}</span>
              </li>
            );
          })}
        </ul>
        <OfferLines ids={recipe.ingredients.map((x) => x.id)} offers={offers} />
        {missing.length ? (
          <button className="btn accent wide" onClick={() => { addNeeds(missing); toast(`${missing.length} manglende tilføjet til indkøbslisten`); }}>
            Tilføj {missing.length} manglende til indkøbsliste
          </button>
        ) : <p className="match good">Du har alt, du skal bruge</p>}
      </section>

      <section>
        <h2>Sådan gør du</h2>
        <ol className="plain steps">
          {recipe.steps.map((s, n) => (
            <li key={s}>
              <button className="step" role="checkbox" aria-checked={done.has(n)} onClick={() => toggleStep(n)}>
                <span className="box">{done.has(n) && <Icon name="check" />}</span>
                <span><b>Trin {n + 1}.</b> {s}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
};
