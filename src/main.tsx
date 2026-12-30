import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { ACTIVE_CONFIG } from './config/index.ts';
import { SiteConfigProvider } from './config/SiteConfigProvider.tsx';
import { LanguageProvider } from './i18n/LanguageContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteConfigProvider config={ACTIVE_CONFIG}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </SiteConfigProvider>
  </StrictMode>,
);
