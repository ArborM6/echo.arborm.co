import { useRef } from 'react';
import { track } from '@vercel/analytics/react';
import { useScroll } from 'framer-motion';
import { Apple, ArrowUpRight } from 'lucide-react';
import { InkBackground } from './InkBackground';
import { PhoneMockup } from './PhoneMockup';
import { useLanguage } from '../i18n';

function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M5 11a7 7 0 0 1 14 0v6H5z" />
      <line x1="8" y1="3" x2="9.5" y2="6" />
      <line x1="16" y1="3" x2="14.5" y2="6" />
      <circle cx="9" cy="13" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="0.6" fill="currentColor" stroke="none" />
      <line x1="3" y1="12" x2="3" y2="17" />
      <line x1="21" y1="12" x2="21" y2="17" />
      <line x1="9" y1="17" x2="9" y2="20" />
      <line x1="15" y1="17" x2="15" y2="20" />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });
  const { t, locale } = useLanguage();

  return (
    <section
      ref={ref}
      className="relative min-h-[100vh] w-full overflow-hidden">
      
      <InkBackground variant="hero" scrollYProgress={scrollYProgress} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-36 md:pt-32 pb-10 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* text */}
          <div className="lg:col-span-7 z-10 lg:pl-16 xl:pl-24">
            <h1 className="font-song font-medium ink-text">
              <span className="block font-sans-cn text-sm tracking-[0.14em] ink-soft mb-6">
                {t('hero.subtitle')}
              </span>
              <span className="block whitespace-pre-line text-balance text-[clamp(1.6rem,9.8vw,3.25rem)] lg:text-[clamp(2.6rem,5.2vw,3.4rem)] leading-[1.32] tracking-wide">
                {t('hero.title')}
              </span>
            </h1>

            <p className="mt-8 font-song text-pretty text-[15px] md:text-base leading-[2] ink-soft max-w-xl">
              
              {t('hero.desc_1')}
              <br className="hidden md:block" />
              {t('hero.desc_2')}
            </p>

            <div
              className="mt-10 flex flex-col gap-4 max-w-[480px] md:flex-row md:flex-wrap"
              id="download" style={{ scrollMarginTop: 96 }}>

              <a
                onClick={() => track('store_click', { platform: 'iOS', locale })}
                href="https://apps.apple.com/app/echo-%E5%9B%9E%E5%93%8D/id6826781454"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('hero.ios_aria')}
                className="pill-ghost inline-flex items-center gap-2 h-14 px-4 rounded-2xl text-left md:flex-1">
                <Apple className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                <span className="flex-1 whitespace-nowrap font-song text-base">
                  {t('hero.app_store_label')}
                </span>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0 opacity-70" strokeWidth={1.5} />
              </a>

              <a
                onClick={() => track('store_click', { platform: 'Android', locale })}
                href="https://play.google.com/store/apps/details?id=co.arborm.echo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('hero.android_aria')}
                className="pill-ghost inline-flex items-center gap-2 h-14 px-4 rounded-2xl text-left md:flex-1">
                <AndroidIcon className="w-5 h-5 flex-shrink-0" />
                <span className="flex-1 whitespace-nowrap font-song text-base">
                  {t('hero.android_label')}
                </span>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0 opacity-70" strokeWidth={1.5} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-2 sm:gap-x-4 gap-y-2 ink-faint font-sans-cn text-[11px] tracking-normal sm:tracking-widest">
              <span>{t('hero.tag_langs')}</span>
              <span className="w-px h-3 bg-current opacity-30" />
              <span>{t('hero.tag_guest')}</span>
              <span className="w-px h-3 bg-current opacity-30" />
              <span>{t('hero.tag_no_ads')}</span>
            </div>
          </div>

          {/* phone */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:-translate-x-[58px] xl:-translate-x-[74px] relative z-10">
            
            <div>
              
              <PhoneMockup
                imageSrc="/screens/hero.webp"
                imageAlt={t('hero.mockup_alt')}
                eager />
              
            </div>
          </div>
        </div>
      </div>

      {/* sliver hint of next section */}
      <div className="absolute bottom-0 inset-x-0 h-10 pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-center">
          <span className="font-song text-xs ink-faint">{t('hero.bottom_hint')}</span>
        </div>
      </div>
    </section>);

}
