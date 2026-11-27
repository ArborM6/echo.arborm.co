import React, { useRef, useState } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { PhoneMockup } from './PhoneMockup';
import { InkBackground } from './InkBackground';
import { MountainDivider } from './MountainDivider';
import { useLanguage } from '../i18n';

export function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const { t } = useLanguage();
  const [tabletTab, setTabletTab] = useState<'spread' | 'stats'>('spread');

  const screens = [
    {
      key: 'paper',
      caption: t('showcase.paper_title'),
      sub: t('showcase.paper_sub'),
      offset: 'lg:translate-y-0',
      imageSrc: '/screens/poem-light.webp'
    },
    {
      key: 'dark',
      caption: t('showcase.dark_title'),
      sub: t('showcase.dark_sub'),
      offset: 'lg:translate-y-10',
      imageSrc: '/screens/poem-dark.webp'
    },
    {
      key: 'history',
      caption: t('showcase.history_title'),
      sub: t('showcase.history_sub'),
      offset: 'lg:-translate-y-6',
      imageSrc: '/screens/history.webp'
    }
  ];

  const tabletViews = {
    spread: {
      src: '/screens/tablet-spread.webp',
      alt: t('showcase.tablet_spread_alt'),
      caption: t('showcase.tablet_spread_desc')
    },
    stats: {
      src: '/screens/tablet-stats.webp',
      alt: t('showcase.tablet_stats_alt'),
      caption: t('showcase.tablet_stats_desc')
    }
  };

  return (
    <section
      ref={ref}
      id="showcase"
      className="relative w-full pt-16 md:pt-24 pb-20 md:pb-28 overflow-hidden">
      
      <InkBackground variant="soft" scrollYProgress={scrollYProgress} />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 16
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 1.2,
            ease: 'easeOut'
          }}
          className="text-center max-w-2xl mx-auto">
          
          <p className="font-sans-cn text-[11px] tracking-[0.4em] ink-faint mb-4">
            {t('showcase.label')}
          </p>
          <h2 className="font-song text-3xl md:text-4xl ink-text leading-relaxed">
            {t('showcase.title')}
          </h2>
          <p className="mt-6 font-song text-sm md:text-base leading-[2] ink-soft">
            {t('showcase.desc')}
          </p>
          <div className="mt-8">
            <MountainDivider />
          </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 items-start justify-items-center">
          {screens.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true,
                margin: '-80px'
              }}
              transition={{
                duration: 1.4,
                delay: i * 0.15,
                ease: 'easeOut'
              }}
              className={`flex flex-col items-center text-center transform ${s.offset}`}>
              <PhoneMockup
                imageSrc={s.imageSrc}
                imageAlt={`Echo - ${s.caption}`}
                scale={0.86} />
              <p className="mt-6 font-song text-base ink-text tracking-[0.22em]">
                {s.caption}
              </p>
              <p className="mt-2 font-song text-xs ink-faint max-w-[240px] leading-relaxed">
                {s.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Large screen / dual-pane showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mt-24 md:mt-32 max-w-3xl mx-auto text-center">
          <p className="font-sans-cn text-[11px] tracking-[0.35em] ink-faint mb-3">
            {t('showcase.tablet_label')}
          </p>
          <h3 className="font-song text-2xl md:text-3xl ink-text leading-relaxed">
            {t('showcase.tablet_title')}
          </h3>

          <div
            className="mt-7 inline-flex items-center p-1 rounded-full"
            style={{
              background: 'var(--frosted-bg)',
              border: '1px solid var(--hairline)'
            }}
            role="tablist"
            aria-label={t('showcase.tablet_title')}>
            <button
              type="button"
              role="tab"
              aria-selected={tabletTab === 'spread'}
              onClick={() => setTabletTab('spread')}
              className="px-5 py-2 rounded-full font-song text-sm transition-all duration-400"
              style={{
                background: tabletTab === 'spread' ? 'var(--pill-primary-bg)' : 'transparent',
                color: tabletTab === 'spread' ? 'var(--pill-primary-fg)' : 'var(--ink-soft)'
              }}>
              {t('showcase.tablet_tab_spread')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tabletTab === 'stats'}
              onClick={() => setTabletTab('stats')}
              className="px-5 py-2 rounded-full font-song text-sm transition-all duration-400"
              style={{
                background: tabletTab === 'stats' ? 'var(--pill-primary-bg)' : 'transparent',
                color: tabletTab === 'stats' ? 'var(--pill-primary-fg)' : 'var(--ink-soft)'
              }}>
              {t('showcase.tablet_tab_stats')}
            </button>
          </div>

          <div className="mt-8 mx-auto max-w-[600px]">
            <div
              className="relative rounded-[28px] p-[8px]"
              style={{
                background: 'linear-gradient(160deg, #d4d4d2, #a8a8a4)',
                boxShadow: '0 1px 0 rgba(255,255,255,0.5) inset, 0 24px 54px -26px rgba(30,30,28,0.34)'
              }}>
              <div
                className="relative rounded-[21px] overflow-hidden aspect-[3/4]"
                style={{ background: '#F5F1E6' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={tabletTab}
                    src={tabletViews[tabletTab].src}
                    alt={tabletViews[tabletTab].alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async" />
                </AnimatePresence>
              </div>
            </div>
            <p className="mt-5 font-song text-sm ink-soft leading-relaxed">
              {tabletViews[tabletTab].caption}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}