import { Globe } from 'lucide-react';
import { useLanguage, type Locale } from '../i18n';
import { HeaderPopover } from './HeaderPopover';

const options: { value: Locale; label: string }[] = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'en', label: 'English' },
];

export function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();
  return (
    <HeaderPopover
      label={t('nav.language')}
      icon={<Globe aria-hidden className="w-4 h-4" strokeWidth={1.4} />}>
      {(close) => options.map(({ value, label }) => (
        <button
          type="button"
          key={value}
          lang={value}
          aria-pressed={locale === value}
          onClick={() => {
            setLocale(value);
            close();
          }}
          className="block w-full text-left px-4 py-2.5 font-song text-sm ink-soft hover:ink-text"
          style={locale === value ? { color: 'var(--gold)', background: 'rgba(168,149,114,0.08)' } : undefined}>
          {label}
        </button>
      ))}
    </HeaderPopover>
  );
}
