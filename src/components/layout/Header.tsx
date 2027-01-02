import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';
import { useThemeStore } from '@/store/themeStore';

export function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);

  const nav = useMemo(
    () => [
      { to: '/', label: t('nav.home') },
      { to: '/projects', label: t('nav.projects') },
      { to: '/skills', label: t('nav.skills') },
      { to: '/contact', label: t('nav.contact') },
    ],
    [t],
  );

  const go = useCallback(
    (to: string) => {
      void navigate(to);
      setOpen(false);
    },
    [navigate],
  );

  const toggleLang = () => {
    const next = i18n.language.startsWith('es') ? 'en' : 'es';
    void i18n.changeLanguage(next);
  };

  return (
    <header className="l-header">
      <nav className="c-nav">
        <div className={`c-nav__brand${open ? ' c-nav__brand--hidden' : ''}`}>
          <Link to="/">my-portafolio</Link>
        </div>

        <div className={`c-nav__menu${open ? ' c-nav__menu--open' : ''}`}>
          {nav.map((i) => (
            <button key={i.to} className="c-nav__link" onClick={() => go(i.to)}>
              {i.label}
            </button>
          ))}
        </div>

        <div
          className={`c-nav__controls${open ? ' c-nav__controls--open' : ''}`}
        >
          <button
            className="c-btn c-btn--ghost c-nav__util"
            onClick={toggleLang}
            aria-label="Language"
          >
            {i18n.language.startsWith('es') ? 'EN' : 'ES'}
          </button>

          <button
            className="c-btn c-btn--ghost c-nav__util"
            onClick={toggle}
            aria-label="Toggle theme"
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <button
            className="c-btn c-btn--ghost c-nav__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>
    </header>
  );
}
