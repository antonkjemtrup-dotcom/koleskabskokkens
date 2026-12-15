import '@fontsource-variable/familjen-grotesk';
import './styles/app.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App';
import { loadOffers } from './lib/offers';
import { initStore } from './store/store';

initStore();
void loadOffers();
registerSW({ immediate: true });
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
