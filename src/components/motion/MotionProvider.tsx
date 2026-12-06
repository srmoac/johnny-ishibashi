'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { motion, runFrame } from '@/lib/motion';

// Tudo que deve "entrar" quando aparece na tela.
const REVEAL = '[data-r],[data-reveal],.num,.tl-it,.spec li,.gi,.lk';

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Rolagem suave + um único laço de animação.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    motion.reduced = reduced;
    const lenis = reduced ? null : new Lenis({ lerp: 0.085, smoothWheel: true });
    motion.lenis = lenis;
    if (lenis) (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let lastY = window.scrollY;
    let vel = 0;
    let raf = 0;
    const loop = (t: number) => {
      lenis?.raf(t);
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      vel += ((lenis ? lenis.velocity : dy) - vel) * 0.12;
      runFrame({ y, dy, vel, w: window.innerWidth, h: window.innerHeight });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      motion.lenis = null;
    };
  }, []);

  // Revela elementos ao entrar na tela (inclusive os criados depois, ao trocar idioma ou aba).
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).dataset.in = '';
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' },
    );
    const scan = () => document.querySelectorAll(REVEAL).forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  // Cada página nova começa do topo.
  useEffect(() => {
    if (motion.lenis) motion.lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    requestAnimationFrame(() => motion.lenis?.resize());
  }, [pathname]);

  return <>{children}</>;
}
