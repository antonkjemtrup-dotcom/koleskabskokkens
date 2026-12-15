import { useEffect, useId, useLayoutEffect, useRef, type ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
  /** Udelades, når arket ikke må lukkes, før der er truffet et valg. */
  onClose?: () => void;
}

/** Ark fra bunden. <dialog> giver fokusfælde, mørk baggrund og Escape uden ekstra kode. */
export const Sheet = ({ title, children, onClose }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });

  useLayoutEffect(() => {
    const d = ref.current!;
    d.showModal();
    // Titlen får fokus: skærmlæseren siger, hvor man er, og tastaturet popper ikke op.
    titleRef.current?.focus();
    document.documentElement.classList.add('locked');
    // Lukker før elementet fjernes, så fokus går tilbage til knappen, der åbnede arket.
    return () => { d.close(); document.documentElement.classList.remove('locked'); };
  }, []);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby={titleId}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); close.current?.(); } }}
      onCancel={(e) => { if (e.target === ref.current) { e.preventDefault(); close.current?.(); } }}
      onClose={() => {
        // Androids tilbagebevægelse kan lukke en <dialog> uden om Escape.
        const d = ref.current;
        if (!d || d.open) return;
        if (close.current) close.current();
        else d.showModal();
      }}
      onClick={(e) => { if (e.target === ref.current) close.current?.(); }}
    >
      <div className="sheet-body">
        <h2 ref={titleRef} tabIndex={-1} id={titleId} className="sheet-title">{title}</h2>
        {children}
      </div>
    </dialog>
  );
};
