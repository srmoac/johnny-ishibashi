'use client';

import { useEffect, useRef } from 'react';

// Cursor quadrado verde: cresce e mostra um rótulo sobre elementos com data-cur.
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = el.current;
    if (!c) return;
    if (!fine || reduced) { c.style.display = 'none'; return; }
    let mx = -100, my = -100, cx = -100, cy = -100, frame = 0, raf = 0;
    const update = () => {
      const target = document.elementFromPoint(mx, my)?.closest<HTMLElement>('[data-cur]');
      if (target) c.setAttribute('data-big', ''); else c.removeAttribute('data-big');
      if (label.current) label.current.textContent = target?.dataset.cur ?? '';
    };
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; update(); };
    const loop = () => {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      c.style.transform = `translate(${cx}px, ${cy}px)`;
      if (++frame % 6 === 0 && mx > 0) update();
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);

  return <div className="cur" ref={el} aria-hidden="true"><span ref={label} /></div>;
}
