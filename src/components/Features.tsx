import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mountain,
  ScrollText,
  Languages,
  Calendar,
  LayoutGrid,
  BookOpen
} from 'lucide-react';
import { MountainDivider } from './MountainDivider';
import { useLanguage } from '../i18n';

export function Features() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Mountain className="w-5 h-5" strokeWidth={1.3} />,
      title: t('features.item1_title'),
      desc: t('features.item1_desc'),
      guide: '/photo-poem',
      link: t('guide.photo-poem')
    },
    {
      icon: <ScrollText className="w-5 h-5" strokeWidth={1.3} />,
      title: t('features.item2_title'),
      desc: t('features.item2_desc')
    },
    {
      icon: <Languages className="w-5 h-5" strokeWidth={1.3} />,
      title: t('features.item3_title'),
      desc: t('features.item3_desc')
    },
    {
      icon: <Calendar className="w-5 h-5" strokeWidth={1.3} />,
      title: t('features.item4_title'),
      desc: t('features.item4_desc')
    },
    {
      icon: <LayoutGrid className="w-5 h-5" strokeWidth={1.3} />,
      title: t('features.item5_title'),
      desc: t('features.item5_desc'),
      guide: '/daily-poem',
      link: t('guide.daily-poem')
    },
    {
      icon: <BookOpen className="w-5 h-5" strokeWidth={1.3} />,
      title: t('features.item6_title'),
      desc: t('features.item6_desc')
    }
  ];

  return (
    <section
      id="features"
      className="relative w-full pt-20 md:pt-28 pb-20 md:pb-28"
      style={{
        background: 'var(--section-alt)'
      }}>
      
      <div className="max-w-6xl mx-auto px-6 md:px-10">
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
            {t('features.label')}
          </p>
          <h2 className="font-song text-3xl md:text-4xl ink-text leading-relaxed">
            {t('features.title_1')}
            <br className="md:hidden" />
            {t('features.title_2')}
          </h2>
          <p className="mt-6 font-song text-sm md:text-base leading-[2] ink-soft">
            {t('features.desc_1')}
            <br className="md:hidden" />
            {t('features.desc_2')}
          </p>
          <div className="mt-10">
            <MountainDivider />
          </div>
        </motion.div>

        <div className="mt-20 md:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16 relative">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 20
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
                duration: 1.0,
                delay: (i % 3) * 0.12,
                ease: 'easeOut'
              }}
              className="relative px-6 py-7 rounded-2xl text-center sm:text-left transition-colors duration-500"
              style={{
                background: 'var(--frosted-bg)',
                border: '1px solid var(--hairline-soft)'
              }}>
              <div
                className="ink-soft mb-5 inline-flex items-center justify-center w-11 h-11 rounded-full"
                style={{
                  background: 'var(--paper-warm)',
                  border: '1px solid var(--hairline)'
                }}>
                {f.icon}
              </div>
              <h3 className="font-song text-xl ink-text tracking-wider mb-3">
                {f.title}
              </h3>
              <p className="font-song text-sm leading-[2] ink-soft">{f.desc}</p>
              {f.guide && (
                <Link reloadDocument to={f.guide} className="inline-block mt-4 text-sm font-song ink-text underline underline-offset-4 decoration-[var(--gold)]">
                  {f.link} <span aria-hidden="true">↗</span>
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}