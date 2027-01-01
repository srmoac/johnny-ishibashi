'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP } from '@/components/Flags';
import { useT } from '@/demo/ui';

export default function Footer() {
  const { t } = useLanguage();
  const { t: tt } = useT();

  return (
    <footer className="ft">
      <div className="ft-wrap">
        <div>
          <Link className="logo" href="/"><i><em>JI</em></i><b>{t.footer.name}</b></Link>
          <p>{t.footer.summary}</p>
        </div>
        <div>
          <h4>{t.footer.navigation}</h4>
          <ul>
            <li><Link href="/">{t.header.home}</Link></li>
            <li><Link href="/esportes-e-palcos">{tt('Esportes e palcos', 'Sports and stage', 'スポーツ・舞台')}</Link></li>
            <li><Link href="/aulas">{tt('Aulas', 'Lessons', 'レッスン')}</Link></li>
            <li><Link href="/inventario">{t.header.inventory}</Link></li>
            <li><Link href="/galeria">{t.header.gallery}</Link></li>
            <li><Link href="/depoimentos">{t.header.testimonials}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{t.footer.contact}</h4>
          <ul>
            <li><Link href="/pedir">{tt('Pedir proposta', 'Request a quote', 'お見積もり依頼')}</Link></li>
            <li>
              {/* TODO: inserir o endereço do LinkedIn do Johnny quando ele enviar */}
              <a href="#" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                {t.footer.linkedIn}
              </a>
            </li>
            <li>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                {t.footer.whatsapp}
              </a>
            </li>
            <li>+55 11 99431-3912</li>
          </ul>
        </div>
      </div>
      <p className="ft-line">{t.footer.bottomLine}</p>
      <div className="ft-bot">
        <span>© {new Date().getFullYear()} {t.footer.name}. {t.footer.credits1}</span>
        <span>{t.footer.credits2}<a href="https://mrsaoc.vercel.app/" target="_blank" rel="noopener noreferrer">mrsaoc</a></span>
      </div>
    </footer>
  );
}
