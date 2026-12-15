import { useState } from 'react';
import { AddForm } from '../components/AddForm';
import { ExpirySheet } from '../components/ExpirySheet';
import { Icon } from '../components/Icon';
import { PlateArt } from '../components/PlateArt';
import { ScanSheet } from '../components/ScanSheet';
import { toast } from '../components/Toast';
import { ingredient, QUICK_ADD } from '../data/ingredients';
import { RECIPES } from '../data/recipes';
import type { ItemKey } from '../data/types';
import { shortDate } from '../lib/dates';
import { expiryText, soonItems } from '../lib/expiry';
import { isPossible, matchOf } from '../lib/match';
import { canNotify } from '../lib/reminders';
import { go } from '../lib/router';
import { useKitchen } from '../lib/useKitchen';
import { addToFridge, removeFromFridge, setReminders, useStore } from '../store/store';

/** Slår påmindelser til, når telefonen siger ja. */
const ReminderSwitch = () => {
  const { reminders } = useStore();
  const [denied, setDenied] = useState(false);
  if (!canNotify()) {
    return <p className="muted">Læg appen på hjemmeskærmen, hvis du vil have påmindelser på telefonen.</p>;
  }
  const change = async (on: boolean) => {
    const ok = !on || (await Notification.requestPermission()) === 'granted';
    setDenied(!ok);
    setReminders({ enabled: on && ok, lastShown: null });
  };
  return (
    <label className="switch-row">
      <span>
        <b>Påmind mig om varer, der udløber</b>
        <span className="muted">
          {denied ? 'Telefonen har sagt nej til notifikationer. Slå dem til i telefonens indstillinger.' : 'Kommer højst én gang om dagen, når du åbner appen.'}
        </span>
      </span>
      <input type="checkbox" role="switch" className="switch" checked={reminders.enabled} onChange={(e) => void change(e.target.checked)} />
    </label>
  );
};

export const Fridge = ({ onFind }: { onFind: (query?: string) => void }) => {
  const { fridge } = useStore();
  const { owned, today, sort } = useKitchen();
  const [editing, setEditing] = useState<ItemKey | null>(null);
  const [scanning, setScanning] = useState(false);
  const soon = soonItems(fridge, today);
  const editingItem = fridge.find((f) => f.key === editing);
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

      {soon.length > 0 && (
        <section className="soon" aria-label="Brug snart">
          <h2>Brug snart</h2>
          <ul>
            {soon.map((f) => (
              <li key={f.key}>
                <button className="soon-what" aria-label={`${f.name}, ${expiryText(f.expires, today)}. Ret udløbsdato`} onClick={() => setEditing(f.key)}>
                  <b>{f.name}</b><span>{expiryText(f.expires, today)}</span>
                </button>
                {f.expires < today
                  ? <button className="soon-find" onClick={() => removeFromFridge(f.key)} aria-label={`Smid ${f.name} ud`}>Smid ud</button>
                  : f.ingredientId && <button className="soon-find" onClick={() => onFind(f.name)} aria-label={`Find opskrift med ${f.name}`}>Find opskrift</button>}
              </li>
            ))}
          </ul>
          {soon.some((f) => f.expires < today) && (
            <p className="muted">Står der “sidste anvendelsesdato” på pakken, skal varen ud. Ved “bedst før” kan du se, lugte og smage.</p>
          )}
        </section>
      )}

      <AddForm label="Tilføj ingrediens" placeholder="Tilføj ingrediens…" onAdd={add} />
      <button className="btn soft scan" onClick={() => setScanning(true)}><Icon name="camera" />Scan kvittering</button>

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
        {fridge.length > 0 && <p className="muted hint">Tryk på en vare for at sætte udløbsdato.</p>}
        {fridge.length ? (
          <ul className="chips" aria-label="Varer i køleskabet">
            {fridge.map((f) => (
              <li key={f.key} className={f.ingredientId ? 'tag' : 'tag custom'}>
                <button className="tag-name" onClick={() => setEditing(f.key)} aria-label={`Udløbsdato for ${f.name}${f.expires ? `: ${shortDate(f.expires)}` : ''}`}>
                  {f.name}{f.expires && <span className="tag-date">{shortDate(f.expires)}</span>}
                </button>
                <button onClick={() => removeFromFridge(f.key)} aria-label={`Fjern ${f.name}`}><Icon name="x" /></button>
              </li>
            ))}
          </ul>
        ) : <p className="empty">Køleskabet er tomt. Tilføj et par varer ovenfor.</p>}
        {fridge.some((f) => f.expires) && <ReminderSwitch />}
      </section>

      <section>
        <h2>Bedste match lige nu</h2>
        <ul className="plain">
          {sort(RECIPES).slice(0, 3).map((r) => {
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

      {scanning && <ScanSheet onClose={() => setScanning(false)} />}
      {editingItem && <ExpirySheet item={editingItem} today={today} onClose={() => setEditing(null)} />}

      <div className="cta-bar">
        <button className="btn cta" disabled={!possible} onClick={() => onFind()}>Find aftensmad nu ({possible})</button>
      </div>
    </main>
  );
};
