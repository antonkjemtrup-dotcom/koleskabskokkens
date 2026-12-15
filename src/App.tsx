import { useState } from 'react';
import { ConsentSheet } from './components/ConsentSheet';
import { TabBar } from './components/TabBar';
import { Toast } from './components/Toast';
import { recipeById } from './data/recipes';
import { useReminders } from './lib/reminders';
import { go, useRoute } from './lib/router';
import { useToday } from './lib/useToday';
import { Fridge } from './screens/Fridge';
import { Legal } from './screens/Legal';
import { RecipeDetail } from './screens/RecipeDetail';
import { DEFAULT_VIEW, Recipes } from './screens/Recipes';
import { Shopping } from './screens/Shopping';
import { Week } from './screens/Week';
import { useStore } from './store/store';

export const App = () => {
  const route = useRoute();
  const { consent, reminders } = useStore();
  useReminders(useToday(), reminders.enabled);
  const [view, setView] = useState(DEFAULT_VIEW);
  const [consentOpen, setConsentOpen] = useState(false);

  const screen = () => {
    switch (route.screen) {
      case 'koleskab': return <Fridge onFind={(query = '') => { setView({ ...DEFAULT_VIEW, query }); go('opskrifter'); }} />;
      case 'opskrift': {
        const r = recipeById(route.id);
        if (r) return <RecipeDetail key={r.id} recipe={r} />;
        return <Recipes view={view} onView={setView} />;
      }
      case 'opskrifter': return <Recipes view={view} onView={setView} />;
      case 'ugeplan': return <Week />;
      case 'indkob': return <Shopping />;
      case 'juridisk': return <Legal page={route.page} onConsent={() => setConsentOpen(true)} />;
    }
  };

  return (
    <>
      {screen()}
      <TabBar screen={route.screen} />
      {!consent ? <ConsentSheet key="first" /> : consentOpen && <ConsentSheet key="edit" onClose={() => setConsentOpen(false)} />}
      <Toast />
    </>
  );
};
