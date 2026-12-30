import { createContext, useContext } from 'react';

export type Locale = 'zh-CN' | 'zh-TW' | 'en';

type LanguageContextValue = {
  locale: Locale;
  preferred?: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
};
export const LanguageContext = createContext<LanguageContextValue>({
  locale: 'zh-CN', setLocale: () => undefined, t: (key) => key,
});

export const useLanguage = () => useContext(LanguageContext);
