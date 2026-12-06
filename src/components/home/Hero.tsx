'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanguage, translations, Language } from '@/context/LanguageContext';
import { maskWords } from '@/components/motion/Mask';
import Pic from '@/components/motion/Pic';
import { Arrow } from '@/components/Flags';
import { motion, onFrame } from '@/lib/motion';

const ROLE_MS = 2800;
const SUB_LANGS: Language[] = ['PT', 'EN', 'JP'];

export default function Hero() {
  const { language, t } = useLanguage();
  const isJP = language === 'JP';
  const rot = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const subTag = useRef<HTMLElement>(null);
  const subTxt = useRef<HTMLParagraphElement>(null);
  const ph = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const goTo = useRef<(i: number) => void>(() => {});
  const roles = t.home.roles;

  // Rotador dos 8 títulos: troca letra por letra, barrinhas enchendo.
  useEffect(() => {
    const box = rot.current, bar = dots.current;
    if (!box || !bar) return;
    let idx = 0;
    let timer = 0;
    let current: HTMLElement | null = null;
    const show = (i: number) => {
      const old = current;
      const s = document.createElement('span');
      s.dataset.st = 'wait';
      [...roles[i]].forEach((c, k) => {
        const ch = document.createElement('span');
        ch.className = 'ch';
        ch.style.transitionDelay = `${k * 14}ms`;
        ch.textContent = c;
        s.appendChild(ch);
      });
      box.appendChild(s);
      current = s;
      // Só pode existir o título que sai e o que entra: qualquer outro é removido na hora.
      [...box.children].forEach((c) => { if (c !== s && c !== old) c.remove(); });
      if (old) {
        old.dataset.st = 'out';
        window.setTimeout(() => old.remove(), 1000);
      }
      requestAnimationFrame(() => requestAnimationFrame(() => { if (current === s) s.dataset.st = 'cur'; }));
      [...bar.children].forEach((d, k) => { (d as HTMLElement).dataset.st = k < i ? 'done' : ''; });
      const active = bar.children[i] as HTMLElement;
      void active.offsetWidth;
      active.dataset.st = 'on';
      if (count.current) count.current.textContent = `${String(i + 1).padStart(2, '0')} / ${String(roles.length).padStart(2, '0')}`;
    };
    const start = (i: number) => {
      window.clearInterval(timer);
      idx = i;
      show(idx);
      if (!motion.reduced && !document.hidden) timer = window.setInterval(() => { idx = (idx + 1) % roles.length; show(idx); }, ROLE_MS);
    };
    // Aba em segundo plano: pausa o rotador; ao voltar, segue do título seguinte.
    const onVisibility = () => {
      if (document.hidden) window.clearInterval(timer);
      else start((idx + 1) % roles.length);
    };
    document.addEventListener('visibilitychange', onVisibility);
    goTo.current = start;
    box.innerHTML = '';
    start(0);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [roles]);

  // Legenda ao vivo: a frase do Johnny digitada em PT, EN e JP.
  useEffect(() => {
    let n = 0, k = 0, typing = 0;
    const next = () => {
      const lang = SUB_LANGS[k++ % SUB_LANGS.length];
      const q = translations[lang].home.rakutenQuote.replace(/^"|"$/g, '');
      if (subTag.current) subTag.current.textContent = lang;
      window.clearInterval(typing);
      n = 0;
      if (!subTxt.current) return;
      if (motion.reduced) { subTxt.current.textContent = q; return; }
      typing = window.setInterval(() => {
        n += lang === 'JP' ? 1 : 2;
        if (subTxt.current) subTxt.current.textContent = q.slice(0, n);
        if (n >= q.length) window.clearInterval(typing);
      }, 28);
    };
    next();
    const loop = window.setInterval(next, 5200);
    return () => { window.clearInterval(loop); window.clearInterval(typing); };
  }, []);

  // Zoom da foto ao rolar + inclinação seguindo o mouse.
  useEffect(() => {
    const off = onFrame(() => {
      if (!ph.current || motion.reduced) return;
      const top = ph.current.getBoundingClientRect().top;
      ph.current.style.setProperty('--z', (1.06 + Math.max(0, -top) / 3000).toFixed(3));
    });
    const p = ph.current, f = frame.current;
    if (!p || !f || !window.matchMedia('(pointer: fine)').matches) return off;
    const move = (e: MouseEvent) => {
      if (motion.reduced) return;
      const b = f.getBoundingClientRect();
      f.style.transform = `rotateY(${((e.clientX - b.left) / b.width - 0.5) * 6}deg) rotateX(${-((e.clientY - b.top) / b.height - 0.5) * 6}deg)`;
    };
    const leave = () => { f.style.transform = ''; };
    p.addEventListener('mousemove', move);
    p.addEventListener('mouseleave', leave);
    return () => { off(); p.removeEventListener('mousemove', move); p.removeEventListener('mouseleave', leave); };
  }, []);

  const lead = t.home.subtitle.split('\n')[0];
  const titleWords = (isJP ? 1 : t.home.title1.split(' ').length);

  return (
    <section className="hero">
      <div>
        <div className="tag" data-r>{t.ui.eyebrow}</div>
        <h1 className="h1 mask" data-reveal aria-label={`${t.home.title1} ${t.home.title2}`} key={language}>
          <span aria-hidden="true">
            {maskWords(t.home.title1, isJP)}
            {isJP ? <br /> : ' '}
            {maskWords(t.home.title2, isJP, 'g', titleWords)}
          </span>
        </h1>
        <p className="lead" data-r>{lead}</p>
        <div className="roles" data-r>
          <div className="roles-lbl"><span className="tag">{t.ui.rolesLabel}</span><span className="roles-cnt" ref={count} /></div>
          <div className="rot" ref={rot} aria-live="polite" />
          <div className="dots" ref={dots} style={{ '--dur': `${ROLE_MS}ms` } as React.CSSProperties}>
            {roles.map((r, i) => (
              <button key={r} type="button" aria-label={r} onClick={() => goTo.current(i)} />
            ))}
          </div>
        </div>
        <div className="ctas" data-r>
          <Link className="btn" href="/inventario"><span>{t.home.ctaInventory}</span><Arrow /></Link>
          <Link className="ghost" href="/galeria"><span>{t.home.ctaGallery}</span></Link>
        </div>
      </div>
      <div className="ph" ref={ph}>
        <div className="ph-blk" />
        <div className="ph-frame" ref={frame}>
          <Pic src="/assets/foto3.jpeg" alt="Johnny Ishibashi entrevistando Pelé" sizes="(max-width: 900px) 100vw, 45vw" priority />
          <div className="sub">
            <b ref={subTag}>PT</b>
            <div><p ref={subTxt} /><small>{t.ui.liveLabel}</small></div>
          </div>
          <div className="strips">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ transitionDelay: `${i * 0.07}s` }} />)}</div>
        </div>
        <div className="ph-cap">{t.ui.heroCaption}</div>
      </div>
    </section>
  );
}
