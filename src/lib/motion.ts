// Motor único de animação: um só requestAnimationFrame para o site inteiro.
import type Lenis from 'lenis';

export interface FrameState {
  y: number;       // posição da rolagem
  dy: number;      // quanto rolou desde o último quadro
  vel: number;     // velocidade suavizada (usada para inclinações)
  w: number;       // largura da janela
  h: number;       // altura da janela
}

type FrameFn = (s: FrameState) => void;

const subs = new Set<FrameFn>();

export const motion = {
  lenis: null as Lenis | null,
  reduced: false,
};

export function onFrame(fn: FrameFn) {
  subs.add(fn);
  return () => { subs.delete(fn); };
}

export function runFrame(s: FrameState) {
  subs.forEach((fn) => fn(s));
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Progresso (0 → 1) de uma seção fixada: 0 quando o topo encosta no topo da tela, 1 quando termina.
export function pinProgress(el: HTMLElement, vh: number) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - vh));
}

export function isReady() {
  return typeof document !== 'undefined' && document.documentElement.hasAttribute('data-ready');
}
