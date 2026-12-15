import { useEffect, useRef, useState } from 'react';
import { ingredient } from '../data/ingredients';
import { readText } from '../lib/ocr';
import { parseReceipt } from '../lib/receipt';
import { addManyToFridge } from '../store/store';
import { Icon } from './Icon';
import { Sheet } from './Sheet';
import { toast } from './Toast';

interface Row { name: string; line: string; known: boolean; on: boolean }
type Step =
  | { at: 'vælg'; error?: string }
  | { at: 'læser'; share: number }
  | { at: 'bekræft'; rows: Row[] };

const items = (n: number) => `${n} ${n === 1 ? 'vare' : 'varer'}`;

const FilePick = ({ label, camera, onFile }: { label: string; camera?: boolean; onFile: (f: File) => void }) => (
  <label className={camera ? 'btn file' : 'btn soft file'}>
    <input type="file" accept="image/*" capture={camera ? 'environment' : undefined} className="sr-only"
      onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
    {label}
  </label>
);

export const ScanSheet = ({ onClose }: { onClose: () => void }) => {
  const [step, setStep] = useState<Step>({ at: 'vælg' });
  const job = useRef<AbortController>(undefined);
  useEffect(() => () => job.current?.abort(), []);

  const read = async (file: File) => {
    const ctl = new AbortController();
    job.current = ctl;
    setStep({ at: 'læser', share: 0 });
    try {
      const text = await readText(file, (share) => { if (!ctl.signal.aborted) setStep({ at: 'læser', share }); }, ctl.signal);
      const { found, unknown } = parseReceipt(text);
      if (!found.length && !unknown.length) {
        setStep({ at: 'vælg', error: 'Vi kunne ikke læse nogen varer. Læg kvitteringen fladt i godt lys, og tag billedet tæt på.' });
        return;
      }
      setStep({
        at: 'bekræft',
        rows: [
          ...found.map((f) => ({ name: ingredient(f.ingredientId).name, line: f.line, known: true, on: true })),
          ...unknown.map((line) => ({ name: line, line, known: false, on: false })),
        ],
      });
    } catch {
      if (!ctl.signal.aborted) setStep({ at: 'vælg', error: 'Billedet kunne ikke læses. Tjek, at du er på nettet første gang, og prøv igen.' });
    }
  };

  if (step.at === 'vælg') {
    return (
      <Sheet key="vælg" title="Scan kvittering" onClose={onClose}>
        <p className="muted">Billedet bliver på din enhed og gemmes ikke. Første gang hentes ca. 6 MB til at læse teksten.</p>
        {step.error && <p className="error" role="alert">{step.error}</p>}
        <div className="btn-row">
          <FilePick label="Tag billede" camera onFile={(f) => void read(f)} />
          <FilePick label="Vælg billede" onFile={(f) => void read(f)} />
        </div>
        <button className="btn soft wide" onClick={onClose}>Annuller</button>
      </Sheet>
    );
  }

  if (step.at === 'læser') {
    return (
      <Sheet key="læser" title="Læser kvitteringen" onClose={onClose}>
        <progress className="progress" max={1} value={step.share} aria-label="Læser kvitteringen" />
        <button className="btn soft wide" onClick={onClose}>Annuller</button>
      </Sheet>
    );
  }

  const chosen = step.rows.filter((r) => r.on);
  const toggle = (row: Row) => setStep({ at: 'bekræft', rows: step.rows.map((r) => (r === row ? { ...r, on: !r.on } : r)) });
  const list = (known: boolean, label: string) => {
    const rows = step.rows.filter((r) => r.known === known);
    return rows.length > 0 && (
      <ul className="plain" aria-label={label}>
        {rows.map((r) => (
          <li key={r.name}>
            <button className="shop-item plain-check" role="checkbox" aria-checked={r.on} onClick={() => toggle(r)}>
              <span className="box">{r.on && <Icon name="check" />}</span>
              <span className="shop-name"><span>{r.name}</span>{r.known && <span className="muted receipt-line">{r.line}</span>}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  };
  const add = () => {
    const n = addManyToFridge(chosen.map((r) => r.name));
    toast(n ? `${items(n)} tilføjet til køleskabet` : 'Varerne var allerede i køleskabet');
    onClose();
  };
  return (
    <Sheet key="bekræft" title="Passer det her?" onClose={onClose}>
      <p className="muted">Fjern fluebenet ved det, der ikke skal i køleskabet.</p>
      {list(true, 'Fundne varer')}
      {step.rows.some((r) => !r.known) && <h3>Linjer, vi ikke kender</h3>}
      {list(false, 'Ukendte linjer')}
      <div className="btn-row sticky">
        <button className="btn soft" onClick={onClose}>Annuller</button>
        <button className="btn" disabled={!chosen.length} onClick={add}>Tilføj {items(chosen.length)}</button>
      </div>
    </Sheet>
  );
};
