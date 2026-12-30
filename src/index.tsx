import './index.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { App } from './App';
import { LanguageProvider } from './i18n';
import { confirmation, languages, localeFromPath } from './site';

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const locale = localeFromPath(path);
const root = document.getElementById('root');
if (!root) throw new Error('Missing root element');
const app = (
  <BrowserRouter basename={languages[locale].base}>
    <LanguageProvider initialLocale={locale}>
      <App />
      {path !== confirmation && <><Analytics /><SpeedInsights /></>}
    </LanguageProvider>
  </BrowserRouter>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
