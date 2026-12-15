import { useId, useRef, useState } from 'react';
import { INGREDIENT_IDS, ingredient } from '../data/ingredients';
import { Icon } from './Icon';

interface Props { label: string; placeholder: string; onAdd: (text: string) => void }

export const AddForm = ({ label, placeholder, onAdd }: Props) => {
  const [text, setText] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  return (
    <form
      className="add-form"
      autoComplete="off"
      onSubmit={(e) => { e.preventDefault(); if (text.trim()) { onAdd(text); setText(''); } input.current?.focus(); }}
    >
      <input ref={input} className="field" list={listId} value={text} placeholder={placeholder} aria-label={label}
        maxLength={60} enterKeyHint="done" onChange={(e) => setText(e.target.value)} />
      <button className="btn square" aria-label="Tilføj"><Icon name="plus" /></button>
      <datalist id={listId}>{INGREDIENT_IDS.map((id) => <option key={id} value={ingredient(id).name} />)}</datalist>
    </form>
  );
};
