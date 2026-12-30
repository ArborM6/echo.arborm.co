import { useState, useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { confirmation, localizedPath } from '../site';
import { translations } from './locales';
import { LanguageContext, type Locale } from './language';

const STORAGE_KEY = 'echo-lang';

function preferredLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'zh-CN' || saved === 'zh-TW' || saved === 'en') return saved;
  } catch { /* Private browsing may disable storage. */ }
  for (const lang of navigator.languages || [navigator.language]) {
    if (/^zh-(tw|hk|mo|hant)/i.test(lang)) return 'zh-TW';
    if (/^zh/i.test(lang)) return 'zh-CN';
    if (/^en/i.test(lang)) return 'en';
  }
  return 'zh-CN';
}

export function LanguageProvider({ children, initialLocale }: { children: ReactNode; initialLocale: Locale }) {
  const { pathname, hash } = useLocation();
  const [locale, setLanguage] = useState(initialLocale);
  const [preferred, setPreferred] = useState<Locale>();
  const confirming = pathname === confirmation;

  useEffect(() => {
    const language = preferredLocale();
    setPreferred(language);
    if (confirming) setLanguage(language);
  }, [confirming]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(next: Locale) {
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* Optional preference. */ }
    // Never reload a one-time confirmation URL or copy its token into a language link.
    if (confirming) setLanguage(next);
    else if (next !== locale) window.location.assign(localizedPath(next, pathname) + hash);
  }

  const t = (key: string) => translations[locale][key] ?? key;
  return (
    <LanguageContext.Provider value={{ locale, preferred, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
