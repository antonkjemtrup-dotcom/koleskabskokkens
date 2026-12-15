import { useSyncExternalStore, useEffect, useRef } from 'react';

let current: { text: string; n: number } | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
const set = (v: typeof current) => { current = v; listeners.forEach((l) => l()); };

export const toast = (text: string) => {
  clearTimeout(timer);
  set({ text, n: (current?.n ?? 0) + 1 });
  timer = setTimeout(() => set(null), 3200);
};

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const Toast = () => {
  const t = useSyncExternalStore(subscribe, () => current);
  const ref = useRef<HTMLDivElement>(null);
  // Popover lægger beskeden over et åbent ark. Uden understøttelse vises den bare normalt.
  useEffect(() => {
    const el = ref.current;
    if (!el?.showPopover) return;
    if (el.matches(':popover-open')) el.hidePopover();
    if (t) el.showPopover();
  }, [t]);
  return (
    <div ref={ref} popover="manual" className={t ? 'toast on' : 'toast'} role="status" aria-live="polite">
      {t?.text}
    </div>
  );
};
