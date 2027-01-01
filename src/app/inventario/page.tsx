'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { inventoryData } from '@/data/inventory';
import PageHero from '@/components/PageHero';
import { External } from '@/components/Flags';
import { motion, onFrame, clamp } from '@/lib/motion';

export default function InventarioPage() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(inventoryData[0].id);
  const activeData = inventoryData.find((cat) => cat.id === activeCategory);
  const panel = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLOListElement>(null);
  const countOf = (id: string) => {
    const c = inventoryData.find((x) => x.id === id);
    return c?.specialties ? c.specialties[language].length : c?.items.length ?? 0;
  };

  // Abre direto na área pedida pelo menu (#artistica, #midia...).
  useEffect(() => {
    const f = () => { const h = window.location.hash.slice(1); if (inventoryData.some((c) => c.id === h)) setActiveCategory(h); };
    f();
    window.addEventListener('ji-aba', f);
    return () => window.removeEventListener('ji-aba', f);
  }, []);

  // A linha verde da trajetória cresce conforme a rolagem.
  useEffect(() => onFrame(({ h }) => {
    const l = line.current;
    if (!l) return;
    if (motion.reduced) { l.style.setProperty('--tp', '1'); return; }
    const r = l.getBoundingClientRect();
    l.style.setProperty('--tp', clamp((h * 0.6 - r.top) / r.height).toFixed(3));
  }), []);

  const choose = (id: string) => {
    setActiveCategory(id);
    const top = panel.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) {
      if (motion.lenis && panel.current) motion.lenis.scrollTo(panel.current, { offset: -120, duration: 1.1 });
      else panel.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const catButton = (id: string, i: number, title: string, compact = false) => (
    <button key={id} type="button" className={compact ? undefined : 'inv-cat'} aria-pressed={activeCategory === id}
      aria-controls="inventory-category-content" onClick={() => choose(id)}>
      {compact ? title : (<>
        <small>{String(i + 1).padStart(2, '0')}</small><span>{title}</span><em>{countOf(id)}</em>
      </>)}
    </button>
  );

  return (
    <>
      <PageHero tag={t.header.inventory} title={t.inventoryPage.title} description={t.inventoryPage.description} index="30+" />
      <div className="inv">
        <aside className="inv-side">
          <span className="tag">{t.ui.categories}</span>
          <div className="inv-cats">{inventoryData.map((c, i) => catButton(c.id, i, c.title[language]))}</div>
          <p style={{ color: 'var(--mut)', fontSize: 14, marginTop: 18 }}>{t.ui.inventoryHint}</p>
        </aside>

        <div className="inv-panel" id="inventory-category-content" ref={panel}>
          <div className="inv-chips">{inventoryData.map((c, i) => catButton(c.id, i, c.title[language], true))}</div>
          {activeData && (
            <div key={`${activeData.id}-${language}`}>
              <div className="inv-ph">
                <h2 className="mask" data-reveal>
                  <span aria-hidden="true">
                    {(language === 'JP' ? [activeData.title[language]] : activeData.title[language].split(' ')).map((w, i, a) => (
                      <React.Fragment key={i}><span className="w"><span style={{ transitionDelay: `${i * 60}ms` }}>{w}</span></span>{language !== 'JP' && i < a.length - 1 ? ' ' : ''}</React.Fragment>
                    ))}
                  </span>
                  <span className="sr-only">{activeData.title[language]}</span>
                </h2>
                <strong>{countOf(activeData.id)}<small>{t.ui.entries}</small></strong>
              </div>

              {activeData.specialties ? (
                <section aria-labelledby="specialties-heading">
                  <h3 id="specialties-heading" className="tag" style={{ marginTop: 28 }}>{t.inventoryPage.areasOfExpertise}</h3>
                  <ol className="spec">
                    {activeData.specialties[language].map((s, i) => (
                      <li key={s} style={{ transitionDelay: `${(i % 2) * 0.08}s` }}><b>{String(i + 1).padStart(2, '0')}</b><span>{s}</span></li>
                    ))}
                  </ol>
                </section>
              ) : (
                <ol className="tl" ref={line}>
                  {activeData.items.map((item, idx) => (
                    <li className="tl-it" key={idx}>
                      <i aria-hidden="true" />
                      <div className="tl-y">{typeof item.year === 'string' ? item.year : item.year[language]}</div>
                      <div className="tl-t">
                        <p style={{ margin: 0 }}>{item.title[language]}</p>
                        {item.url && (
                          <a className="tl-link" href={item.url} target="_blank" rel="noopener noreferrer">{t.inventoryPage.viewLink}<External size={14} /></a>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
