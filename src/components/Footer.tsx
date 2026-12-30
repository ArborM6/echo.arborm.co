import { Mail } from 'lucide-react';
import { confirmation, languages, locales, localizedPath } from '../site';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
export function Footer() {
  const { t, locale } = useLanguage();
  const { pathname } = useLocation();
  return (
    <footer className="relative w-full pt-16 pb-12 overflow-hidden">
      {/* faint ink-wash mountain watermark */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        aria-hidden="true">
        
        <svg
          viewBox="0 0 1440 200"
          className="w-full h-full"
          preserveAspectRatio="none">
          
          <path
            d="M0,160 C80,140 160,150 240,135 C320,120 380,142 460,128 C540,115 600,140 680,128 C760,116 820,138 900,128 C980,118 1040,140 1120,130 C1200,120 1280,138 1360,130 C1400,126 1430,128 1440,128 L1440,200 L0,200 Z"
            fill="#4A4A47"
            opacity="0.05" />
          
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        {/* 双线书口装 — distinct from header's centered breath line */}
        <div aria-hidden="true">
          <div
            className="h-px w-full"
            style={{
              background: 'rgba(74, 74, 69, 0.16)'
            }} />
          
          <div
            className="h-px w-full mt-[3px]"
            style={{
              background: 'rgba(74, 74, 69, 0.08)'
            }} />
          
        </div>

        <div className="mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full overflow-hidden"
                style={{
                  border: '1px solid var(--hairline)'
                }}
                aria-hidden="true">
                
                <img
                  src="/logo-square.png"
                  alt=""
                  className="w-full h-full object-cover" />
                
              </span>
              <span className="flex items-baseline gap-2">
                <span className="brand-script text-3xl ink-text">回响</span>
                <span className="font-sans-cn text-[11px] tracking-[0.3em] ink-faint uppercase">
                  Echo
                </span>
              </span>
            </div>
            <p className="mt-5 font-song text-sm leading-[2] ink-soft max-w-sm">
              {t('footer.slogan_1')}
              <br />
              {t('footer.slogan_2')}
            </p>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:gap-14 md:items-start">
            <div>
              <p className="font-song text-sm ink-text mb-3 tracking-wider">
                {t('footer.contact')}
              </p>
              <a href="https://arborm.co/" className="block mb-2 min-[480px]:hidden font-song text-sm ink-soft">
                {t('nav.company')} ↗
              </a>
              <a
                href="mailto:support@arborm.co"
                className="inline-flex items-center gap-2 font-song text-[14px] ink-soft hover:ink-text transition-colors duration-500">
                
                <Mail className="w-4 h-4" strokeWidth={1.4} />
                support@arborm.co
              </a>
            </div>
            <div>
              <p className="font-song text-sm ink-text mb-3 tracking-wider">
                {t('footer.terms_label')}
              </p>
              <ul className="space-y-2">
                <li>
                  <Link reloadDocument
                    to="/privacy"
                    className="font-song text-[14px] ink-soft hover:ink-text transition-colors duration-500">
                    
                    {t('footer.privacy')}
                  </Link>
                </li>
                <li>
                  <Link reloadDocument
                    to="/terms"
                    className="font-song text-[14px] ink-soft hover:ink-text transition-colors duration-500">
                    
                    {t('footer.terms')}
                  </Link>
                </li>
                <li><Link reloadDocument to="/support" className="font-song text-[14px] ink-soft hover:ink-text transition-colors duration-500">{t('footer.support')}</Link></li>
                <li><Link reloadDocument to="/delete-account" className="font-song text-[14px] ink-soft hover:ink-text transition-colors duration-500">{t('footer.delete_account')}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 font-sans-cn text-[11px] ink-faint text-center">
          {pathname !== confirmation && (
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm ink-soft">
              {locales.map((lang) => (
                <a key={lang} href={localizedPath(lang, pathname)} lang={lang}
                  hrefLang={languages[lang].alternate} aria-current={lang === locale ? 'page' : undefined}>
                  {languages[lang].label}
                </a>
              ))}
            </div>
          )}
          <span className="block mt-6">{t('footer.copyright')}</span>
        </div>
      </div>
    </footer>);

}
