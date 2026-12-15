import { AdSlot } from '../components/AdSlot';
import { AddForm } from '../components/AddForm';
import { Icon } from '../components/Icon';
import { toast } from '../components/Toast';
import { CATEGORIES } from '../data/ingredients';
import type { Offer, ShopItem } from '../data/types';
import { joinNames } from '../lib/expiry';
import { formatPrice, useOffers } from '../lib/offers';
import { go } from '../lib/router';
import { formatQty } from '../lib/scale';
import { addToShopping, clearDoneItems, toggleShopItem, useStore } from '../store/store';

const Row = ({ item, offers = [] }: { item: ShopItem; offers?: readonly Offer[] }) => (
  <li>
    <button className="shop-item" role="checkbox" aria-checked={item.done} onClick={() => toggleShopItem(item.key)}>
      <span className="box">{item.done && <Icon name="check" />}</span>
      <span className="shop-name">
        {item.name}
        {offers.length > 0 && <span className="offer-label">Tilbud: {joinNames(offers.map((o) => `${o.store} ${formatPrice(o.price)}`))}</span>}
      </span>
      {item.qty !== null && item.unit && <span className="qty">{formatQty(item.qty, item.unit)}</span>}
    </button>
  </li>
);

export const Shopping = () => {
  const { shopping } = useStore();
  const offers = useOffers();
  const open = shopping.filter((s) => !s.done);
  const found = shopping.filter((s) => s.done);
  return (
    <main className="screen">
      <div className="section-head">
        <h1>Indkøbsliste</h1>
        <button className="icon-btn raised" aria-label="Juridisk og privatliv" onClick={() => go('juridisk')}><Icon name="shield" /></button>
      </div>
      <p className="lead">Sorteret efter butikkens afdelinger.</p>
      <AddForm label="Tilføj vare" placeholder="Tilføj vare…" onAdd={addToShopping} />
      {open.length ? CATEGORIES.map((c) => {
        const items = open.filter((s) => s.category === c);
        return items.length > 0 && (
          <section key={c} className="aisle">
            <h2>{c}</h2>
            <ul className="plain" aria-label={c}>{items.map((s) => (
              <Row key={s.key} item={s} offers={s.ingredientId ? offers.get(s.ingredientId) : undefined} />
            ))}</ul>
          </section>
        );
      }) : <p className="empty">Listen er tom. Tilføj manglende varer fra en opskrift eller ugeplanen.</p>}
      {found.length > 0 && (
        <section>
          <h2>Fundet <span className="count">({found.length})</span></h2>
          <ul className="plain" aria-label="Fundet">{found.map((s) => <Row key={s.key} item={s} />)}</ul>
          <button className="btn soft wide" onClick={() => { clearDoneItems(); toast('Afkrydsede varer ryddet'); }}>Ryd afkrydsede varer</button>
        </section>
      )}
      <AdSlot placement="indkøbsliste-bund" />
    </main>
  );
};
