import { Icon } from './Icon';

export const SearchField = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <div className="search">
    <Icon name="search" />
    <input className="field" type="search" value={value} onChange={(e) => onChange(e.target.value)}
      placeholder="Søg efter ret eller ingrediens" aria-label="Søg i opskrifter" enterKeyHint="search" autoComplete="off" maxLength={60} />
    {value && <button className="icon-btn" onClick={() => onChange('')} aria-label="Ryd søgning"><Icon name="x" /></button>}
  </div>
);
