'use client';

import { useTranslations, useLocale } from 'next-intl';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { useState, useEffect } from 'react';

export default function Header({ solid = false, placeName }: { placeName?: string; solid?: boolean }) {
  const t = useTranslations('header');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const showBackground = solid || scrolled;
  const locale = useLocale();
  const logoHref = placeName ? "#guide" : `/${locale}`;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: showBackground ? 'var(--bg-secondary)' : 'transparent',
        borderBottom: showBackground ? '1px solid var(--border-color)' : 'none',
        backdropFilter: showBackground ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href={logoHref} className={placeName ? "font-display text-sm sm:text-lg leading-tight font-semibold pr-2" : "font-display text-lg font-semibold tracking-tight"} style={{ color: showBackground ? 'var(--text-primary)' : '#fff' }}>
          {placeName || "McCaig's Tower & Battery Hill"}
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {(placeName ? ['visit', 'faq', 'map'] : ['gallery', 'reviews', 'map']).map((section) => (
            <a
              key={section}
              href={placeName ? '#' + section : `/${locale}/#${section}`}
              className="text-sm font-medium transition-colors"
              style={{ color: showBackground ? 'var(--text-secondary)' : 'rgba(255,255,255,0.85)' }}
            >
              {placeName ? (locale === 'zh' ? {visit:'玩法',faq:'常见问题',map:'地图'} : {visit:'Things to do',faq:'FAQ',map:'Map'})[section as 'visit'|'faq'|'map'] : t(section)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
