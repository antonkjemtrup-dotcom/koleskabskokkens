import { useState } from 'react';
import { ConfirmSheet } from '../components/ConfirmSheet';
import { Icon } from '../components/Icon';
import { toast } from '../components/Toast';
import { isLegalPage, LEGAL, type LegalPage } from '../data/legal';
import { back, go } from '../lib/router';
import { wipeAll } from '../store/store';

export const Legal = ({ page, onConsent }: { page: string | null; onConsent: () => void }) => {
  const [wiping, setWiping] = useState(false);

  if (page && isLegalPage(page)) {
    const { title, body } = LEGAL[page];
    return (
      <main className="screen">
        <button className="back" onClick={() => back('juridisk')}><Icon name="back" />Juridisk</button>
        <h1>{title}</h1>
        <div className="prose">{body.map((p) => <p key={p}>{p}</p>)}</div>
        <p className="muted">Felter i [kantede parenteser] er pladsholdere, der skal udfyldes før lancering.</p>
      </main>
    );
  }
  return (
    <main className="screen">
      <button className="back" onClick={() => back('indkob')}><Icon name="back" />Indkøbsliste</button>
      <h1>Juridisk og privatliv</h1>
      <p className="lead">Alt gemmes kun på din enhed.</p>
      <ul className="plain links">
        {(Object.keys(LEGAL) as LegalPage[]).map((k) => (
          <li key={k}><button onClick={() => go(`juridisk/${k}`)}>{LEGAL[k].title}<Icon name="chev" /></button></li>
        ))}
        <li><button onClick={onConsent}>Cookie-indstillinger<Icon name="chev" /></button></li>
      </ul>
      <button className="btn soft-danger wide" onClick={() => setWiping(true)}>Slet alle mine data</button>
      {wiping && (
        <ConfirmSheet title="Slet alle dine data?" action="Slet alt"
          body="Køleskab, favoritter, ugeplan og indkøbsliste slettes permanent fra denne enhed. Det kan ikke fortrydes."
          onClose={() => setWiping(false)}
          onConfirm={() => { setWiping(false); wipeAll(); go(''); toast('Alle data er slettet'); }} />
      )}
    </main>
  );
};
