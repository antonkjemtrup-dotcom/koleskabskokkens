import { useState } from 'react';
import { LEGAL } from '../data/legal';
import { setConsent, useStore } from '../store/store';
import { Sheet } from './Sheet';
import { toast } from './Toast';

/** Uden onClose kan arket ikke lukkes: 15+ skal bekræftes først. */
export const ConsentSheet = ({ onClose }: { onClose?: () => void }) => {
  const { consent } = useStore();
  const [age, setAge] = useState(consent !== null);
  const [stats, setStats] = useState(consent?.stats ?? false);
  const [policy, setPolicy] = useState(false);

  const choose = (c: { stats: boolean }) => { setConsent({ ...c, ads: false }); toast('Dine valg er gemt'); onClose?.(); };

  if (policy) {
    return (
      <Sheet key="politik" title={LEGAL.privatliv.title} onClose={() => setPolicy(false)}>
        {LEGAL.privatliv.body.map((p) => <p key={p}>{p}</p>)}
        <button className="btn soft wide" onClick={() => setPolicy(false)}>Tilbage til dine valg</button>
      </Sheet>
    );
  }
  return (
    <Sheet key="valg" title="Før vi går i gang" onClose={onClose}>
      <p className="muted">Vi gemmer dine varer lokalt på din enhed. Vælg, hvad du ellers siger ja til.</p>
      <label className="switch-row">
        <span><b>Anonym statistik</b><span className="muted">Hjælper os med at forbedre appen. Ingen personoplysninger.</span></span>
        <input type="checkbox" role="switch" className="switch" checked={stats} onChange={(e) => setStats(e.target.checked)} />
      </label>
      <label className="switch-row">
        <span><b>Jeg er fyldt 15 år</b><span className="muted">Påkrævet for at bruge appen.</span></span>
        <input type="checkbox" role="switch" className="switch" checked={age} onChange={(e) => setAge(e.target.checked)} />
      </label>
      <div className="btn-row">
        <button className="btn soft" disabled={!age} onClick={() => choose({ stats: false })}>Afvis statistik</button>
        <button className="btn" disabled={!age} onClick={() => choose({ stats: true })}>Accepter alle</button>
      </div>
      <button className="btn soft wide" disabled={!age} onClick={() => choose({ stats })}>Gem valg</button>
      <p className="muted">Læs <button className="link" onClick={() => setPolicy(true)}>privatlivspolitikken</button>.</p>
    </Sheet>
  );
};
