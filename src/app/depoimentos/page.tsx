'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { testimonialsData } from '@/data/testimonials';
import PageHero from '@/components/PageHero';
import Pic from '@/components/motion/Pic';
import ImageModal from '@/components/ImageModal';
import { motion, onFrame, clamp } from '@/lib/motion';

// Divide o depoimento em frases, que acendem uma a uma durante a rolagem.
const sentences = (text: string) => text.match(/[^。.!?！？]+[。.!?！？」”"]*\s*|[^。.!?！？]+$/g) ?? [text];

export default function DepoimentosPage() {
  const { t, language } = useLanguage();
  const list = useRef<HTMLDivElement>(null);
  const [modal, setModal] = useState<{ imgs: string[]; i: number; author: string } | null>(null);

  useEffect(() => onFrame(({ w, h }) => {
    const root = list.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>('.tst-it').forEach((it) => {
      const lines = it.querySelectorAll<HTMLElement>('.ln');
      if (w <= 860 || motion.reduced) { lines.forEach((l) => l.setAttribute('data-lit', '')); return; }
      const r = it.querySelector('.tst-q')!.getBoundingClientRect();
      const p = clamp((h * 0.78 - r.top) / (r.height + h * 0.1));
      const lit = Math.ceil(p * lines.length);
      lines.forEach((l, i) => (i < lit ? l.setAttribute('data-lit', '') : l.removeAttribute('data-lit')));
      it.querySelectorAll<HTMLElement>('.tst-imgs .pimg').forEach((img) => {
        const b = img.getBoundingClientRect();
        img.style.setProperty('--py', `${((b.top + b.height / 2) / h - 0.5) * -30}px`);
      });
    });
  }), []);

  return (
    <>
      <PageHero tag={t.header.testimonials} title={t.testimonialsPage.title} description={t.testimonialsPage.description} index={String(testimonialsData.length).padStart(2, '0')} />
      <div className="tst" ref={list}>
        {testimonialsData.map((x, n) => (
          <article className="tst-it" key={`${x.id}-${language}`}>
            <div className="tst-side" data-r>
              <div className="tst-ini" aria-hidden="true">{x.id.split('-').map((p) => p[0].toUpperCase()).join('').slice(0, 2)}</div>
              <span className="tst-n">{String(n + 1).padStart(2, '0')} / {String(testimonialsData.length).padStart(2, '0')}</span>
              <h2>{x.author}</h2>
              <p>{x.role[language]}</p>
            </div>
            <div>
              <blockquote className="tst-q">
                {sentences(x.content[language]).map((s, i) => <span className="ln" key={i}>{s}</span>)}
              </blockquote>
              {x.images && x.images.length > 0 && (
                <div className="tst-imgs">
                  {x.images.map((img, i) => (
                    <button type="button" key={img} data-cur={t.ui.view} onClick={() => setModal({ imgs: x.images!, i, author: x.author })}
                      aria-label={`Registro documental - ${x.author}`}>
                      <Pic src={img} alt={`Registro documental - ${x.author}`} sizes="(max-width: 860px) 50vw, 30vw" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      {modal && (
        <ImageModal items={modal.imgs.map((src) => ({ src, caption: `Registro documental - ${modal.author}` }))} index={modal.i}
          onIndex={(i) => setModal({ ...modal, i })} onClose={() => setModal(null)}
          labels={{ close: t.ui.close, previous: t.ui.previous, next: t.ui.next }} />
      )}
    </>
  );
}
