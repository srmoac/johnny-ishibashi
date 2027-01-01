'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/context/LanguageContext';
import { Flag, Arrow } from '@/components/Flags';
import { inventoryData } from '@/data/inventory';
import { useT } from '@/demo/ui';
import { motion, onFrame } from '@/lib/motion';

const Seta = () => <svg className="n-seta" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>;
const LANGS: Language[] = ['PT', 'EN', 'JP'];

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const [aba, setAba] = useState('');
  const { t: tt } = useT();
  const areas = inventoryData.map((c) => ({ href: `/inventario#${c.id}`, label: c.title[language], sub: '' }));
  const grupos = [
    { id: 'servicos', label: tt('Serviços', 'Services', 'サービス'), on: pathname === '/esportes-e-palcos', itens: [{ href: '/esportes-e-palcos', label: tt('Esportes e palcos', 'Sports and stage', 'スポーツ・舞台'), sub: tt('Jogos, shows, musicais', 'Matches, concerts, musicals', '試合・コンサート・ミュージカル') }, ...areas] },
    { id: 'aulas', label: tt('Aulas', 'Lessons', 'レッスン'), on: pathname === '/aulas', href: '/aulas', itens: [] },
    { id: 'trajetoria', label: tt('Trajetória', 'Track record', '経歴'), on: /^\/(inventario|galeria|depoimentos)/.test(pathname), itens: [
      { href: '/inventario', label: t.header.inventory, sub: '' }, { href: '/galeria#fotos', label: t.galleryPage.tabPhotos, sub: '' }, { href: '/galeria#certificados', label: t.galleryPage.tabCertificates, sub: '' },
      { href: '/galeria#links', label: t.galleryPage.tabLinks, sub: '' }, { href: '/depoimentos', label: t.header.testimonials, sub: '' },
    ] },
  ];
  // Dentro da mesma página, o menu só troca a aba.
  const fechar = () => { setAba(''); setMenuOpen(false); window.setTimeout(() => window.dispatchEvent(new Event('ji-aba')), 80); };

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
      if (!(e.target as Element).closest?.('.n-item,.mnav')) setAba('');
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

  return (
    <>
      <header className="hd" ref={header}>
        <div className="hd-in">
          <Link className="logo" href="/" onClick={() => setMenuOpen(false)} aria-label="Johnny Ishibashi">
            <i><em>JI</em></i><b>{t.footer.name}</b>
          </Link>

          <nav className="hd-nav" aria-label={t.footer.navigation}>
            {grupos.map((g) => g.href ? (
              <Link key={g.id} className="n-bt" href={g.href} onClick={fechar} aria-current={g.on ? 'page' : undefined}>{g.label}</Link>
            ) : (
              <div key={g.id} className="n-item" data-open={aba === g.id ? '' : undefined}>
                <button type="button" className="n-bt" aria-expanded={aba === g.id} aria-current={g.on ? 'page' : undefined} onClick={() => setAba(aba === g.id ? '' : g.id)}>{g.label}<Seta /></button>
                <div className="n-pan">{g.itens.map((i) => <Link key={i.href} href={i.href} onClick={fechar} tabIndex={aba === g.id ? 0 : -1} className={i.sub ? 'n-dest' : undefined}>{i.label}{i.sub && <small>{i.sub}</small>}</Link>)}</div>
              </div>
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
            <Link className="btn" href="/pedir">
              <span>{tt('Pedir proposta', 'Request a quote', 'お見積もり依頼')}</span><Arrow />
            </Link>
            <button type="button" className="burger" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu" aria-expanded={menuOpen}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="mnav" data-open={menuOpen ? '' : undefined} aria-hidden={!menuOpen}>
        <div className="n-m">
          {grupos.map((g) => g.href ? (
            <Link key={g.id} className="ml" href={g.href} onClick={fechar} tabIndex={menuOpen ? 0 : -1}>{g.label}<Arrow size={20} /></Link>
          ) : (
            <div key={g.id} data-open={aba === g.id ? '' : undefined}>
              <button type="button" className="ml" aria-expanded={aba === g.id} tabIndex={menuOpen ? 0 : -1} onClick={() => setAba(aba === g.id ? '' : g.id)}>{g.label}<Seta /></button>
              {aba === g.id && <div className="n-sub">{g.itens.map((i) => <Link key={i.href} href={i.href} onClick={fechar} className={i.sub ? 'n-dest' : undefined}>{i.label}{i.sub && <small>{i.sub}</small>}</Link>)}</div>}
            </div>
          ))}
        </div>
        <Link className="btn" href="/pedir" onClick={fechar} tabIndex={menuOpen ? 0 : -1}>
          <span>{tt('Pedir proposta', 'Request a quote', 'お見積もり依頼')}</span><Arrow />
        </Link>
      </div>
    </>
  );
}
