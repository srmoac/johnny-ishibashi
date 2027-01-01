'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import Mask from '@/components/motion/Mask';
import Pic from '@/components/motion/Pic';
import { Arrow, ArrowLeft } from '@/components/Flags';
import { useT } from '@/demo/ui';
import { homeFilm, trustNames, testimonialExcerpts, shortRoles } from '@/data/ui';
import { testimonialsData } from '@/data/testimonials';
import { motion, onFrame, pinProgress, clamp } from '@/lib/motion';

/* ---------- Faixa cinética: os idiomas correndo em sentidos opostos ---------- */
const KIN = [['Português', 'Español', 'English', '日本語'], ['Interpretação', 'Interpretación', 'Interpretation', '通訳']];

export function KineticLanguages() {
  const sec = useRef<HTMLElement>(null);
  const l1 = useRef<HTMLDivElement>(null);
  const l2 = useRef<HTMLDivElement>(null);
  useEffect(() => onFrame(({ h }) => {
    if (!sec.current || motion.reduced) return;
    const r = sec.current.getBoundingClientRect();
    const p = (h - r.top) / (h + r.height);
    if (l1.current) l1.current.style.transform = `translateX(${-p * 40}%)`;
    if (l2.current) l2.current.style.transform = `translateX(${-40 + p * 40}%)`;
  }), []);
  const line = (words: string[], shift: number) => [0, 1, 2].flatMap((rep) => words.flatMap((w, i) => [
    <span key={`${rep}-${i}`} className={(i + shift) % 2 ? 'o' : ''}>{w}</span>,
    <span key={`${rep}-${i}-s`} className="sq" />,
  ]));
  return (
    <section className="kin" ref={sec} aria-label="Português, Español, English, 日本語">
      <div className="kin-ln" ref={l1} aria-hidden="true">{line(KIN[0], 0)}</div>
      <div className="kin-ln" ref={l2} aria-hidden="true">{line(KIN[1], 1)}</div>
    </section>
  );
}

/* ---------- Nomes e instituições: faixa infinita que acelera com a rolagem ---------- */
export function Marquee() {
  const { t } = useLanguage();
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let m1 = 0, m2 = 0;
    return onFrame(({ vel }) => {
      const a = r1.current, b = r2.current;
      if (!a || !b || motion.reduced) return;
      const sk = clamp(vel * 0.35, -8, 8);
      const speed = 0.7 + Math.min(7, Math.abs(vel) * 0.3);
      const w1 = a.scrollWidth / 3, w2 = b.scrollWidth / 4;
      m1 -= speed; m2 += speed * 0.7;
      if (-m1 > w1) m1 += w1;
      if (m2 > 0) m2 -= w2;
      a.style.transform = `translateX(${m1}px) skewX(${-sk}deg)`;
      b.style.transform = `translateX(${m2 - w2}px)`;
    });
  }, []);
  return (
    <section className="mq" aria-label={t.home.trust}>
      <div className="tag">{t.home.trust}</div>
      <div className="mq-row" ref={r1}>{[0, 1, 2].flatMap((k) => trustNames.map((n) => <span key={`${k}${n}`} aria-hidden={k > 0}>{n}</span>))}</div>
      <div className="mq-row small" ref={r2}>{[0, 1, 2, 3].flatMap((k) => t.ui.institutions.map((n) => <span key={`${k}${n}`} aria-hidden={k > 0}>{n}</span>))}</div>
    </section>
  );
}

/* ---------- Números que contam ---------- */
export function Numbers() {
  const { t } = useLanguage();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = box.current?.querySelectorAll<HTMLElement>('[data-count]');
    if (!els) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const n = e.target as HTMLElement, end = Number(n.dataset.count), suf = n.dataset.suf ?? '';
      if (motion.reduced) { n.textContent = end + suf; return; }
      const t0 = performance.now();
      const tick = (time: number) => {
        const p = Math.min(1, (time - t0) / 1800);
        n.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const values: [number, string][] = [[30, '+'], [4, ''], [4, ''], [2, '']];
  return (
    <section className="nums">
      <div className="nums-gr" ref={box}>
        {values.map(([v, s], i) => (
          <div className="num" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
            <strong data-count={v} data-suf={s}>0</strong>
            <span>{t.ui.stats[i]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Especialidades: trilho horizontal fixado ---------- */
const SPEC_PHOTOS = ['/assets/foto18.jpeg', '/assets/foto10.jpeg', '/assets/foto11.jpeg'];

export function Specialties() {
  const { t } = useLanguage();
  const sec = useRef<HTMLElement>(null);
  const trk = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => onFrame(({ w, h, vel }) => {
    const s = sec.current, tr = trk.current;
    if (!s || !tr || w <= 800 || motion.reduced) return;
    const p = pinProgress(s, h);
    const max = tr.scrollWidth - w * 0.95;
    tr.style.transform = `translateX(${-max * p}px)`;
    if (bar.current) bar.current.style.width = `${p * 100}%`;
    const cx = w * 0.42, sk = clamp(vel * 0.35, -8, 8);
    tr.querySelectorAll<HTMLElement>('.card').forEach((c) => {
      const b = c.getBoundingClientRect();
      if (c.classList.contains('photo')) {
        c.querySelector<HTMLElement>('.pimg')?.style.setProperty('transform', `translateX(${((b.left / w) - 0.5) * -60}px)`);
      } else if (b.left < cx && b.right > cx) c.setAttribute('data-hot', '');
      else c.removeAttribute('data-hot');
      c.style.transform = `skewX(${-sk * 0.5}deg)`;
    });
  }), []);
  let photo = 0;
  return (
    <section className="pin" ref={sec} style={{ height: '420vh' }}>
      <div className="pin-stk">
        <div className="pin-head">
          <div><div className="tag">{t.ui.specialtiesTag}</div><Mask text={t.ui.specialtiesTitle} /></div>
          <div><p>{t.ui.specialtiesText}</p><div className="hint"><span>{t.ui.scrollHint}</span><Arrow size={16} /></div></div>
        </div>
        <div className="trk" ref={trk}>
          {t.home.roles.map((r, i) => (
            <React.Fragment key={r}>
              <div className="card">
                <span className="bg" aria-hidden="true">{i + 1}</span>
                <span className="sq" />
                <div><p>{String(i + 1).padStart(2, '0')} / {String(t.home.roles.length).padStart(2, '0')}</p><h3>{r}</h3></div>
              </div>
              {(i === 1 || i === 4 || i === 6) && (
                <div className="card photo"><Pic src={SPEC_PHOTOS[photo++]} alt="" sizes="360px" /></div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="bar"><i ref={bar} /></div>
      </div>
    </section>
  );
}

/* ---------- Rakuten: a foto abre de um quadrado e a frase acende ---------- */
export function Rakuten() {
  const { t, language } = useLanguage();
  const sec = useRef<HTMLElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const qt = useRef<HTMLParagraphElement>(null);
  useEffect(() => onFrame(({ w, h }) => {
    const s = sec.current;
    if (!s) return;
    const words = qt.current?.querySelectorAll<HTMLElement>('.wd') ?? [];
    if (w <= 860 || motion.reduced) { words.forEach((el) => el.setAttribute('data-lit', '')); return; }
    const p = pinProgress(s, h);
    img.current?.style.setProperty('--ci', `${30 * (1 - clamp(p / 0.35))}%`);
    img.current?.style.setProperty('--is', (1.4 - 0.3 * clamp(p / 0.5)).toFixed(3));
    const lit = Math.floor(clamp((p - 0.2) / 0.5) * words.length);
    words.forEach((el, i) => (i < lit ? el.setAttribute('data-lit', '') : el.removeAttribute('data-lit')));
    s.querySelectorAll<HTMLElement>('.rk-p').forEach((el) => el.style.setProperty('--po', clamp((p - 0.65) / 0.2).toFixed(2)));
  }), []);
  const quote = t.home.rakutenQuote.replace(/^"|"$/g, '');
  const parts = language === 'JP' ? [...`「${quote.replace(/^「|」$/g, '')}」`] : `“${quote}”`.split(' ');
  return (
    <section className="rk" ref={sec} style={{ height: '260vh' }}>
      <div className="rk-stk">
        <div className="rk-img" ref={img}><Pic src="/assets/foto4.jpeg" alt="Coletiva da Rakuten com o FC Barcelona no Japão, 2017" sizes="(max-width: 860px) 100vw, 40vw" /></div>
        <div>
          <div className="tag">{t.home.rakutenTag}</div>
          {t.home.rakutenTitle && <h2 className="h2">{t.home.rakutenTitle}</h2>}
          <p className="qt" ref={qt}>
            {parts.map((w, i) => <React.Fragment key={i}><span className="wd">{w}</span>{language === 'JP' ? '' : ' '}</React.Fragment>)}
          </p>
          <p className="rk-p">{t.home.rakutenP1_1}{t.home.rakutenP1_strong && <strong>{t.home.rakutenP1_strong}</strong>}{t.home.rakutenP1_2}</p>
          {t.home.rakutenP2_1 && <p className="rk-p">{t.home.rakutenP2_1}<strong>{t.home.rakutenP2_strong}</strong>{t.home.rakutenP2_2}</p>}
        </div>
      </div>
    </section>
  );
}

/* ---------- Galeria em filme: zoom fluido no centro ---------- */
export function Film() {
  const { t, language } = useLanguage();
  const sec = useRef<HTMLElement>(null);
  const trk = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const idx = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let last = -1;
    return onFrame(({ w, h, vel }) => {
      const s = sec.current, ft = trk.current;
      if (!s || !ft || w <= 800 || motion.reduced) return;
      const p = pinProgress(s, h);
      const max = ft.scrollWidth - w;
      ft.style.transform = `translateX(${-max * p}px)`;
      if (bar.current) bar.current.style.width = `${p * 100}%`;
      const sk = clamp(vel * 0.35, -8, 8);
      let best = 0, bd = Infinity;
      ft.querySelectorAll<HTMLElement>('.fi').forEach((f, i) => {
        const c = f.offsetLeft - max * p + f.offsetWidth / 2 - w / 2;
        const d = clamp(Math.abs(c) / (w * 0.62));
        const k = 1 - d * d * (3 - 2 * d);
        f.style.transform = `scale(${(0.62 + 0.38 * k).toFixed(4)})`;
        f.style.setProperty('--co', (0.25 + 0.75 * k).toFixed(3));
        const im = f.querySelector<HTMLElement>('.pimg');
        im?.style.setProperty('--px', `${(c / w) * -60}px`);
        im?.style.setProperty('--gs', (0.85 * (1 - k)).toFixed(3));
        im?.style.setProperty('--br', (0.72 + 0.28 * k).toFixed(3));
        im?.style.setProperty('--is', (1.18 - 0.1 * k).toFixed(4));
        f.querySelector<HTMLElement>('.fi-fr')?.style.setProperty('--sk', `${-sk * 0.35}deg`);
        if (Math.abs(c) < bd) { bd = Math.abs(c); best = i; }
      });
      if (best !== last && idx.current) { last = best; idx.current.textContent = String(best + 1).padStart(2, '0'); }
    });
  }, []);
  return (
    <section className="film" ref={sec} style={{ height: '480vh' }}>
      <div className="film-stk">
        <div className="film-ttl"><div className="tag">{t.ui.galleryTag}</div><Mask text={t.ui.galleryTitle} /></div>
        <div className="film-cnt"><span ref={idx}>01</span> <small>/ {String(homeFilm.length).padStart(2, '0')}</small></div>
        <div className="ftrk" ref={trk}>
          {homeFilm.map((f) => (
            <figure className="fi" key={f.src} style={{ '--rw': f.ratio.toFixed(3) } as React.CSSProperties} data-cur={t.ui.view}>
              <Link href="/galeria" className="fi-fr" aria-label={f.name}><Pic src={f.src} alt={f.name} sizes="60vw" /></Link>
              <figcaption>{f.name}<small>{f.caption[language]}</small></figcaption>
            </figure>
          ))}
        </div>
        <Link className="lnk film-all" href="/galeria"><span>{t.ui.galleryAll}</span><Arrow /></Link>
        <div className="bar"><i ref={bar} /></div>
      </div>
    </section>
  );
}

/* ---------- Depoimentos: cartões de arrastar ---------- */
export function TestimonialsSlider() {
  const { t, language } = useLanguage();
  const sl = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sl.current;
    if (!el) return;
    let down = false, sx = 0, start = 0;
    const onDown = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; start = el.scrollLeft; el.setAttribute('data-drag', ''); };
    const onUp = () => { if (!down) return; down = false; el.removeAttribute('data-drag'); };
    const onMove = (e: PointerEvent) => { if (down) el.scrollLeft = start - (e.clientX - sx); };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);
    return () => { el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointermove', onMove); };
  }, []);
  const step = (d: number) => {
    const el = sl.current, card = el?.querySelector<HTMLElement>('.tc');
    if (el && card) el.scrollBy({ left: d * (card.offsetWidth + 24), behavior: 'smooth' });
  };
  return (
    <section className="dp">
      <div className="dp-head">
        <div><div className="tag">{t.ui.testimonialsTag}</div><Mask text={t.ui.testimonialsTitle} /></div>
        <div className="arrows">
          <button type="button" onClick={() => step(-1)} aria-label={t.ui.previous}><ArrowLeft /></button>
          <button type="button" onClick={() => step(1)} aria-label={t.ui.next}><Arrow size={18} /></button>
        </div>
      </div>
      <div className="sl" ref={sl} data-cur={t.ui.drag} tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {testimonialsData.map((x) => (
          <article className="tc" key={x.id}>
            <p>{testimonialExcerpts[x.id]?.[language] ?? x.content[language]}</p>
            <div className="who">
              <i>{x.id.split('-').map((p) => p[0].toUpperCase()).join('').slice(0, 2)}</i>
              <div><b>{x.author}</b><span>{shortRoles[x.id]?.[language] ?? x.role[language]}</span></div>
            </div>
          </article>
        ))}
      </div>
      <Link className="lnk dp-all" href="/depoimentos"><span>{t.ui.testimonialsAll}</span><Arrow /></Link>
    </section>
  );
}

/* ---------- Fechamento: quadrado verde que cresce até tomar a tela ---------- */
export function CtaGrow() {
  const { t } = useLanguage();
  const sec = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const mag = useRef<HTMLAnchorElement>(null);
  const { t: tt } = useT();
  useEffect(() => onFrame(({ w, h }) => {
    const s = sec.current, c = box.current;
    if (!s || !c || w <= 760 || motion.reduced) return;
    const p = pinProgress(s, h);
    const e = 1 - Math.pow(1 - clamp(p / 0.6), 3);
    c.style.setProperty('--cx', `${38 * (1 - e)}%`);
    c.style.setProperty('--cy', `${38 * (1 - e)}%`);
    c.style.setProperty('--co', clamp((p - 0.45) / 0.3).toFixed(2));
  }), []);
  useEffect(() => {
    const m = mag.current;
    if (!m || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (e: MouseEvent) => {
      if (motion.reduced) return;
      const b = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.35}px, ${(e.clientY - b.top - b.height / 2) * 0.35}px)`;
    };
    const leave = () => { m.style.transform = ''; };
    m.addEventListener('mousemove', move);
    m.addEventListener('mouseleave', leave);
    return () => { m.removeEventListener('mousemove', move); m.removeEventListener('mouseleave', leave); };
  }, []);
  return (
    <section className="ctaw" ref={sec}>
      <div className="ctaw-stk">
        <div className="cta" ref={box}>
          <div className="cta-ji" aria-hidden="true">JI</div>
          <div className="cta-in">
            <div><div className="tag">{t.ui.ctaTag}</div><h2 className="cta-big">{t.ui.ctaTitle}</h2></div>
            <Link className="mag" ref={mag} href="/pedir">{tt('Pedir proposta', 'Request a quote', 'お見積もり依頼')}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
