import type { Locale } from './i18n';

export const origin = 'https://echo.arborm.co';
export const languages = {
  'zh-CN': { base: '/', alternate: 'zh-Hans', label: '简体中文', og: 'zh_CN' },
  'zh-TW': { base: '/zh-hant', alternate: 'zh-Hant', label: '繁體中文', og: 'zh_TW' },
  en: { base: '/en', alternate: 'en', label: 'English', og: 'en_US' },
} as const;
export const locales = Object.keys(languages) as Locale[];
export const confirmation = '/delete-account/confirm';
export const guideTopics = ['ai-poem', 'photo-poem', 'daily-poem'] as const;
export type GuideTopic = typeof guideTopics[number];
export const publicPages = ['/', ...guideTopics.map(topic => `/${topic}` as const), '/support', '/privacy', '/terms', '/delete-account'] as const;
export type PublicPage = typeof publicPages[number];

export function localizedPath(locale: Locale, path: string) {
  const base = languages[locale].base;
  if (base === '/') return path;
  return path === '/' ? base : base + path;
}

export function localeFromPath(path: string): Locale {
  const prefix = '/' + path.split('/')[1];
  return locales.find(locale => languages[locale].base === prefix) ?? 'zh-CN';
}
