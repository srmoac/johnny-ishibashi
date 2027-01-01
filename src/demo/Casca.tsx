'use client';

// Decide o que envolve cada página: site completo ou tela de aplicativo. E avisa que é teste.
import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/context/LanguageContext';
import { useT } from '@/demo/ui';

const APP = /^\/(pedir|pedido|painel|teste|apresentar|aulas\/marcar)(\/|$)/;

export default function Casca({ topo, rodape, children }: { topo: React.ReactNode; rodape: React.ReactNode; children: React.ReactNode }) {
  const path = usePathname();
  const { t } = useT();
  const { language, setLanguage } = useLanguage();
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
          {cliente && <select aria-label="Idioma / Language / 言語" value={language} onChange={(e) => setLanguage(e.target.value as Language)}><option value="PT">PT</option><option value="EN">EN</option><option value="JP">日本語</option></select>}
          {path !== '/teste' && <Link href="/teste">{t('Roteiro', 'Guide', 'ガイド')}</Link>}
        </div>
      )}
      {!app && topo}
      <main className={app ? 'd-main' : undefined}>{children}</main>
      {!app && rodape}
    </>
  );
}
