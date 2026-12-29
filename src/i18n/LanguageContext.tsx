import { useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';
import { LanguageContext, type Locale } from './language';
import { translations } from './locales';

const STORAGE_KEY = 'echo-lang';

function detectBrowserLocale(): Locale {
  try {
    const langs = navigator.languages || [navigator.language];
    for (const lang of langs) {
      const l = lang.toLowerCase();
      if (l === 'zh-tw' || l === 'zh-hant' || l.startsWith('zh-hant')) return 'zh-TW';
      if (l === 'zh-cn' || l === 'zh-hans' || l.startsWith('zh-hans') || l === 'zh') return 'zh-CN';
      if (l.startsWith('en')) return 'en';
    }
  } catch {
    // Fall back when browser language detection is unavailable.
  }
  return 'zh-CN';
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-CN';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved === 'zh-CN' || saved === 'zh-TW' || saved === 'en') return saved;
  } catch {
    // Fall back when local storage is unavailable.
  }
  return detectBrowserLocale();
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // Continue with in-memory language state when persistence fails.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({
    locale,
    setLocale,
    t: (key: string) => translations[locale][key] ?? key,
  }), [locale, setLocale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
