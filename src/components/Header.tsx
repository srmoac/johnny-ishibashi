'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/context/LanguageContext';
import { Flag, Arrow, WHATSAPP } from '@/components/Flags';
import { motion, onFrame } from '@/lib/motion';

const LANGS: Language[] = ['PT', 'EN', 'JP'];

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const links = [
    { href: '/', label: t.header.home },
    { href: '/inventario', label: t.header.inventory },
    { href: '/galeria', label: t.header.gallery },
    { href: '/depoimentos', label: t.header.testimonials },
  ];

  // Some ao rolar para baixo, volta ao rolar para cima.
  useEffect(() => onFrame(({ y, dy }) => {
    const h = header.current;
    if (!h) return;
    if (y > 10) h.setAttribute('data-sc', ''); else h.removeAttribute('data-sc');
    const locked = h.querySelector('.lang[data-open]') || document.querySelector('.mnav[data-open]');
    if (dy > 2 && y > 500 && !locked) h.setAttribute('data-hide', '');
    if (dy < -2 || y < 200) h.removeAttribute('data-hide');
  }), []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  // Trava a rolagem com o menu do celular aberto.
  useEffect(() => {
    if (menuOpen) motion.lenis?.stop(); else motion.lenis?.start();
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const choose = (lang: Language) => { setLanguage(lang); setLangOpen(false); };
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <div className="topbar"><span>{t.ui.topline}</span><span>+55 11 99431-3912</span></div>
      <header className="hd" ref={header}>
        <div className="hd-in">
          <Link className="logo" href="/" onClick={() => setMenuOpen(false)} aria-label="Johnny Ishibashi">
            <i><em>JI</em></i><b>{t.footer.name}</b>
          </Link>

          <nav className="hd-nav" aria-label={t.footer.navigation}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}>
                <span data-x={l.label}>{l.label}</span>
              </Link>
            ))}
          </nav>

          <div className="hd-act">
            <div className="lang" ref={langRef} data-open={langOpen ? '' : undefined}>
              <button type="button" onClick={() => setLangOpen((o) => !o)} aria-haspopup="true" aria-expanded={langOpen} aria-label="Alterar idioma / Language / 言語">
                <Flag lang={language} /><span>{language}</span>
                <svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
              </button>
              <ul>
                {LANGS.map((l) => (
                  <li key={l}>
                    <button type="button" onClick={() => choose(l)} aria-current={language === l}>
                      <Flag lang={l} /><b>{l}</b>{t.ui.languages[l]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <a className="btn" href={WHATSAPP} target="_blank" rel="noopener noreferrer" data-cur="WhatsApp">
              <span>{t.header.contact}</span><Arrow />
            </a>
            <button type="button" className="burger" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu" aria-expanded={menuOpen}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="mnav" data-open={menuOpen ? '' : undefined} aria-hidden={!menuOpen}>
        {links.map((l, i) => (
          <Link key={l.href} className="ml" href={l.href} onClick={() => setMenuOpen(false)} aria-current={isActive(l.href) ? 'page' : undefined}
            style={{ transitionDelay: menuOpen ? `${0.15 + i * 0.07}s` : '0s' }} tabIndex={menuOpen ? 0 : -1}>
            {l.label}<Arrow size={20} />
          </Link>
        ))}
        <a className="btn" href={WHATSAPP} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
          <span>{t.header.contact}</span><Arrow />
        </a>
      </div>
    </>
  );
}
