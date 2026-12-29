import { createContext, useContext } from 'react';

export type Locale = 'zh-CN' | 'zh-TW' | 'en';

type LanguageContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
};

export const LanguageContext = createContext<LanguageContextValue>({
  locale: 'zh-CN',
  setLocale: () => undefined,
  t: (k) => k,
});

export const useLanguage = () => useContext(LanguageContext);
