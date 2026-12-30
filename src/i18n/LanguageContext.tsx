import { useEffect, useState, type ReactNode } from 'react';
import { uiStrings } from './translations';
import type { AppLanguage } from './types';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'local_biz_starter_lang';

function readStoredLang(): AppLanguage {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'en' || raw === 'hi' || raw === 'bn') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<AppLanguage>(() =>
    typeof window === 'undefined' ? 'en' : readStoredLang(),
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: uiStrings[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
