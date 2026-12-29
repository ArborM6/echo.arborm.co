import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu } from 'lucide-react';
import { HeaderPopover } from './HeaderPopover';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../i18n';
export function Nav() {
  const location = useLocation();
  const onHome = location.pathname === '/';
  const { t } = useLanguage();
  const links = ['features', 'showcase', 'subscription', 'faq'].map((section) => ({
    label: t(`nav.${section}`),
    href: `/#${section}`,
  }));

  const handleBrandClick = (e: React.MouseEvent) => {
    if (onHome) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };
  return (
    <motion.header
      initial={{
        opacity: 0,
        y: -8
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 1.2,
        ease: 'easeOut'
      }}
      className="fixed top-0 inset-x-0 z-40"
      style={{
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)'
      }}>
      
      {/* faint ink-wash mountain watermark — full width, echoing the footer */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-10 pointer-events-none overflow-hidden">
        
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-full"
          preserveAspectRatio="none">
          
          <path
            d="M0,42 C90,18 180,46 280,22 C380,-2 460,40 560,18 C660,-4 740,42 840,20 C940,-2 1020,40 1120,22 C1220,4 1320,42 1410,26 C1425,23 1435,24 1440,24 L1440,60 L0,60 Z"
            fill="#4A4A47"
            opacity="0.06" />
          
        </svg>
      </div>
      {/* breath line — full width, fades from center outward */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-px pointer-events-none"
        style={{
          background:
          'linear-gradient(90deg, transparent 0%, rgba(74, 74, 69, 0.12) 50%, transparent 100%)'
        }} />
      

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 py-3 md:py-3.5 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          onClick={handleBrandClick}
          aria-label={t('nav.brand_aria')}
          className="flex items-center gap-2 sm:gap-3 group shrink-0">
          
          {/* Brand logo */}
          <span
            className="relative inline-flex items-center justify-center w-[26px] h-[26px] rounded-full overflow-hidden shrink-0"
            aria-hidden="true"
            style={{
              border: '1px solid var(--hairline)'
            }}>
            
            <img
              src="/logo-square.png"
              alt=""
              className="w-full h-full object-cover" />
            
          </span>

          <span className="flex items-baseline gap-2 whitespace-nowrap transition-opacity duration-500 group-hover:opacity-90">
            <span className="brand-script text-2xl md:text-[26px] ink-text leading-none">
              回响
            </span>
            <span className="hidden sm:inline-block w-px h-3 bg-current opacity-25" />
            <span className="hidden min-[390px]:inline font-sans-cn text-[10px] md:text-[11px] tracking-[0.32em] ink-faint uppercase">
              Echo
            </span>
          </span>
        </Link>

        {/* Right side */}
        <nav aria-label={t('nav.menu')} className="flex items-center gap-1 sm:gap-2 shrink-0">
          {onHome &&
          links.map((l) =>
          <a
            key={l.label}
            href={l.href}
            className="hidden lg:inline-block relative whitespace-nowrap font-song text-sm ink-soft hover:ink-text transition-colors duration-500 px-3 py-1.5 group/link">
            
                <span>{l.label}</span>
                {/* animated underline */}
                <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0.5 h-px w-4 origin-center scale-x-0 group-hover/link:scale-x-100 transition-transform duration-500 ease-out"
              style={{
                background: 'rgba(74, 74, 69, 0.45)'
              }} />
            
              </a>
          )}

          {/* Divider */}
          {onHome &&
          <span
            aria-hidden="true"
            className="hidden lg:inline-block w-px h-3.5 mx-1 md:mx-2"
            style={{
              background: 'rgba(74, 74, 69, 0.18)'
            }} />

          }

          {/* Company link */}
          <a
            href="https://arborm.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="group/company hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap font-song text-sm ink-soft hover:ink-text transition-colors duration-500 px-2.5 md:px-3 py-1.5"
            aria-label={t('nav.company_aria')}>
            
            <span>{t('nav.company')}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-500 group-hover/company:translate-x-0.5 group-hover/company:-translate-y-0.5"
              strokeWidth={1.4} />
            
          </a>

          {/* Language toggle */}
          <LanguageToggle />

          {/* Theme toggle */}
          <ThemeToggle />
          <HeaderPopover
            label={t('nav.menu')}
            icon={<Menu aria-hidden className="w-4 h-4" strokeWidth={1.4} />}
            className="lg:hidden">
            {(close) => (
              <>
                {links.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    onClick={close}
                    className="block font-song text-sm ink-soft hover:ink-text px-4 py-2.5">
                    {label}
                  </a>
                ))}
                <a
                  href="https://arborm.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('nav.company_aria')}
                  onClick={close}
                  className="flex items-center gap-1.5 font-song text-sm ink-soft hover:ink-text px-4 py-2.5">
                  {t('nav.company')}
                  <ArrowUpRight aria-hidden className="w-3.5 h-3.5" strokeWidth={1.4} />
                </a>
              </>
            )}
          </HeaderPopover>
        </nav>
      </div>
    </motion.header>);

}