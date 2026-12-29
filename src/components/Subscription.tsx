import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { MountainDivider } from './MountainDivider';
import { useLanguage } from '../i18n';

export function Subscription() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const perks = [t('sub.perk1'), t('sub.perk2')];

  const included = t('sub.included');
  const rows = [
    [t('sub.row_monthly'), t('sub.free_count'), t('sub.pro_count')],
    [t('sub.row_image'), t('sub.trial'), included],
    [t('sub.row_daily'), included, included],
    [t('sub.row_reading'), included, included],
  ];

  return (
    <section
      id="subscription"
      className="relative w-full pt-16 md:pt-20 pb-16 md:pb-20"
      style={{
        background: 'var(--section-alt)'
      }}>
      
      <div className="max-w-2xl mx-auto px-3 sm:px-6 md:px-10 text-center">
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
          }}>
          
          <p
            className="font-sans-cn text-[11px] tracking-[0.4em] mb-4"
            style={{
              color: 'var(--gold)'
            }}>
            
            {t('sub.label')}
          </p>
          <h2 className="font-song text-3xl md:text-4xl ink-text leading-relaxed">
            {t('sub.title')}
          </h2>
          <p className="mt-6 font-song text-sm md:text-base leading-[2] ink-soft">
            {t('sub.desc_1')}
            <br />
            {t('sub.desc_2')}
          </p>
          <p className="mt-5 font-song text-sm md:text-[15px] leading-[2] ink-faint italic">
            {t('sub.poetic_1')}{' '}
            <br className="md:hidden" />
            {t('sub.poetic_2')}
          </p>

          <div className="mt-10">
            <MountainDivider opacity={0.4} />
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-6 max-w-md mx-auto">
            {perks.map((p, i) =>
            <motion.li
              key={p}
              initial={{
                opacity: 0,
                y: 8
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 1,
                delay: 0.2 + i * 0.1,
                ease: 'easeOut'
              }}
              className="font-song text-base ink-text flex items-center justify-center gap-2">
              
                <span
                className="inline-block w-1 h-1 rounded-full"
                style={{
                  background: 'var(--gold)'
                }} />
              
                {p}
              </motion.li>
            )}
          </ul>

          <motion.div
            initial={{
              opacity: 0
            }}
            whileInView={{
              opacity: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1.2,
              delay: 0.6
            }}
            className="mt-12">
            
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="pro-comparison-panel"
              className="pill-ghost inline-flex items-center gap-2 px-7 py-3 rounded-full font-song text-sm"
              style={{
                borderColor: 'rgba(168,149,114,0.38)',
                color: 'var(--gold)'
              }}>
              
              {open ? t('sub.collapse') : t('sub.expand')}
              <motion.span
                animate={{
                  rotate: open ? 180 : 0
                }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut'
                }}
                className="inline-flex">
                
                <ChevronDown className="w-4 h-4" strokeWidth={1.4} />
              </motion.span>
            </button>
          </motion.div>

          <AnimatePresence initial={false}>
            {open &&
            <motion.div
              key="panel"
              id="pro-comparison-panel"
              initial={{
                height: 0,
                opacity: 0
              }}
              animate={{
                height: 'auto',
                opacity: 1
              }}
              exit={{
                height: 0,
                opacity: 0
              }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="overflow-hidden">
              
                <div className="mt-10 mx-auto max-w-xl text-left">
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{ background: 'var(--paper)', border: '1px solid var(--hairline)' }}>
                    <table
                      className="w-full table-fixed font-song text-[14px] leading-relaxed"
                      aria-label={t('sub.expand')}
                      aria-describedby="pro-usage-note">
                      <thead className="font-sans-cn text-[12px] tracking-wide ink-faint">
                        <tr>
                          <th scope="col" className="w-[44%] px-2 sm:px-5 py-4 font-normal">{t('sub.col_feature')}</th>
                          <th scope="col" className="px-1 py-4 text-center font-normal">{t('sub.col_free')}</th>
                          <th scope="col" className="px-1 py-4 text-center font-normal" style={{ color: 'var(--gold)' }}>
                            {t('sub.col_pro')}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map(([feature, free, pro]) => (
                          <tr key={feature} style={{ borderTop: '1px solid var(--hairline-soft)' }}>
                            <th scope="row" className="px-2 sm:px-5 py-4 font-normal ink-text">{feature}</th>
                            <td className="px-1 py-4 text-center ink-soft">{free}</td>
                            <td className="px-1 py-4 text-center" style={{ color: 'var(--gold)' }}>{pro}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p id="pro-usage-note" className="mt-4 px-2 text-[14px] leading-relaxed ink-soft">
                    {t('sub.note')}
                  </p>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </motion.div>
      </div>
    </section>);

}