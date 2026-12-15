import { go, type Route } from '../lib/router';
import { useStore } from '../store/store';
import { Icon, type IconName } from './Icon';

const TABS: { path: string; screens: Route['screen'][]; label: string; icon: IconName }[] = [
  { path: '', screens: ['koleskab'], label: 'Køleskab', icon: 'fridge' },
  { path: 'opskrifter', screens: ['opskrifter'], label: 'Opskrifter', icon: 'book' },
  { path: 'ugeplan', screens: ['ugeplan'], label: 'Ugeplan', icon: 'cal' },
  { path: 'indkob', screens: ['indkob', 'juridisk'], label: 'Indkøb', icon: 'list' },
];

export const TabBar = ({ screen }: { screen: Route['screen'] }) => {
  const open = useStore().shopping.filter((s) => !s.done).length;
  return (
    <nav className="tabs" aria-label="Hovedmenu">
      {TABS.map((t) => (
        <button key={t.path} onClick={() => go(t.path)} aria-current={t.screens.includes(screen) ? 'page' : undefined}>
          <span className="tab-icon">
            <Icon name={t.icon} />
            {t.path === 'indkob' && open > 0 && <span className="badge">{open}<span className="sr-only"> varer</span></span>}
          </span>
          {t.label}
        </button>
      ))}
    </nav>
  );
};
