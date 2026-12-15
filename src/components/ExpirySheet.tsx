import type { FridgeItem, ISODate } from '../data/types';
import { addDays, isISODate } from '../lib/dates';
import { expiryText, QUICK_DATES } from '../lib/expiry';
import { setExpiry } from '../store/store';
import { Sheet } from './Sheet';
import { toast } from './Toast';

export const ExpirySheet = ({ item, today, onClose }: { item: FridgeItem; today: ISODate; onClose: () => void }) => {
  const choose = (date: ISODate | null) => {
    setExpiry(item.key, date);
    toast(date ? `${item.name} ${expiryText(date, today)}` : `Udløbsdato fjernet fra ${item.name}`);
    onClose();
  };
  return (
    <Sheet title={`Hvornår udløber ${item.name}?`} onClose={onClose}>
      <p className="muted">Så minder vi dig om at bruge det i tide.</p>
      <div className="quick-dates">
        {QUICK_DATES.map((q) => {
          const date = addDays(today, q.days);
          return <button key={q.days} className="btn soft" aria-pressed={item.expires === date} onClick={() => choose(date)}>{q.label}</button>;
        })}
      </div>
      <label className="date-row">
        <span>Anden dato</span>
        <input className="field" type="date" min={today} defaultValue={item.expires ?? ''}
          onChange={(e) => { if (isISODate(e.target.value) && e.target.value >= today) setExpiry(item.key, e.target.value); }} />
      </label>
      <div className="btn-row">
        {item.expires && <button className="btn soft-danger" onClick={() => choose(null)}>Fjern udløbsdato</button>}
        <button className="btn soft" onClick={onClose}>Luk</button>
      </div>
    </Sheet>
  );
};
