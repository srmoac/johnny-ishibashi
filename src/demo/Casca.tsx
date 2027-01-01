'use client';

// Decide o que envolve cada página: site completo ou tela de aplicativo. E avisa que é teste.
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/context/LanguageContext';
import { useT } from '@/demo/ui';
import { Icone } from '@/marca/Marca';

const APP = /^\/(pedir|pedido|painel|teste|apresentar|aulas\/marcar)(\/|$)/;
const LINGUAS: [Language, string][] = [['PT', 'Português'], ['EN', 'English'], ['JP', '日本語']];

function Lingua() {
  const { language, setLanguage } = useLanguage();
  const [on, setOn] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!on) return;
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setOn(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOn(false); };
    document.addEventListener('pointerdown', fora); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', fora); document.removeEventListener('keydown', esc); };
  }, [on]);
  return (
    <div className="l-ling" ref={caixa}>
      <button type="button" className="l-bt" aria-haspopup="menu" aria-expanded={on} aria-label="Idioma / Language / 言語" onClick={() => setOn(!on)}><Icone n="mundo" s={18} />{language === 'JP' ? '日本語' : language}<Icone n="desce" s={16} /></button>
      <ul role="menu" data-on={on ? '' : undefined}>{LINGUAS.map(([k, n]) => <li key={k} role="none"><button type="button" role="menuitemradio" aria-checked={k === language} onClick={() => { setLanguage(k); setOn(false); }}>{n}{k === language && <Icone n="ok" s={18} />}</button></li>)}</ul>
    </div>
  );
}

export default function Casca({ topo, rodape, children }: { topo: React.ReactNode; rodape: React.ReactNode; children: React.ReactNode }) {
  const path = usePathname();
  const { t } = useT();
  const app = APP.test(path);
  const cliente = /^\/(pedir|pedido|aulas\/marcar)/.test(path);
  useEffect(() => { if (app) document.documentElement.setAttribute('data-ready', ''); }, [app]);
  // Dentro dos dois celulares da apresentação, os atalhos entre os lados sobram.
  useEffect(() => { if (window.self !== window.top) document.documentElement.setAttribute('data-duo', ''); }, []);
  return (
    <>
      {path !== '/apresentar' && (
        <div className="d-teste">
          <span>{t('Versão de teste', 'Test version', 'テスト版')}<em>{t(', dados inventados', ', made-up data', '・架空のデータ')}</em></span>
          {cliente && <Lingua />}
          {path !== '/teste' && <Link href="/teste">{t('Roteiro', 'Guide', 'ガイド')}</Link>}
        </div>
      )}
      {!app && topo}
      <main className={app ? 'd-main' : undefined}>{children}</main>
      {!app && rodape}
    </>
  );
}
