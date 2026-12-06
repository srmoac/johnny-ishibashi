'use client';

import { useEffect, useRef, useState } from 'react';

const WORDS = ['Interpretação', 'Interpretación', 'Interpretation', '通訳'];

// Abertura: contador + a palavra "interpretação" traduzindo, cortina verde em 5 blocos.
export default function Preloader() {
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const word = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try { seen = sessionStorage.getItem('ji-intro') === '1'; sessionStorage.setItem('ji-intro', '1'); } catch { /* ignora */ }
    const duration = reduced ? 0 : seen ? 700 : 1900;
    const t0 = performance.now();
    let wi = -1;
    let raf = 0;
    const timers: number[] = [];
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / Math.max(1, duration));
      if (num.current) num.current.textContent = String(Math.round(p * 100));
      if (bar.current) bar.current.style.width = `${p * 100}%`;
      const next = Math.min(WORDS.length - 1, Math.floor(p * WORDS.length));
      if (next !== wi && word.current) {
        wi = next;
        word.current.innerHTML = '';
        const s = document.createElement('span');
        s.textContent = WORDS[next];
        word.current.appendChild(s);
      }
      if (p < 1) { raf = requestAnimationFrame(step); return; }
      root.current?.setAttribute('data-go', '');
      timers.push(window.setTimeout(() => html.setAttribute('data-ready', ''), 300));
      timers.push(window.setTimeout(() => setGone(true), 1500));
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, []);

  if (gone) return null;
  return (
    <div className="pre" ref={root} aria-hidden="true">
      <div className="pre-cols">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ transitionDelay: `${i * 0.06}s` }} />)}</div>
      <div className="pre-c">
        <div>
          <div className="pre-mono">JI<b ref={bar} /></div>
          <div className="pre-wd" ref={word}><span>{WORDS[0]}</span></div>
        </div>
        <div className="pre-n" ref={num}>0</div>
      </div>
    </div>
  );
}
