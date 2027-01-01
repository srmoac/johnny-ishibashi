'use client';

// Peças da identidade: a ponte de pedra (石橋, Ishibashi), os desenhos em blocos, os ícones e o selo.
import React, { useEffect, useRef, useState } from 'react';
import { ICONES, NomeIcone } from '@/marca/icones';

/* ---------- ícones ---------- */
export function Icone({ n, s = 20, className }: { n: NomeIcone; s?: number; className?: string }) {
  return (
    <svg className={`m-ic m-ic-${n}${className ? ' ' + className : ''}`} width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
      {ICONES[n].map((d, i) => <path key={i} d={d} pathLength={1} />)}
    </svg>
  );
}

/* ---------- desenhos em blocos (7 x 7) ---------- */
const BLOCOS = {
  esporte: ['1111111', '1.222.1', '1122211', '.11111.', '...1...', '...1...', '.22222.'],
  show: ['..222..', '..222..', '1.222.1', '1.222.1', '.1...1.', '..111..', '.11111.'],
  musical: ['..11111', '..1...1', '..1...1', '..1...1', '222.222', '222.222', '.......'],
  outro: ['1111111', '1.....1', '1.2.2.1', '1.....1', '1111111', '.11....', '.1.....'],
  aula: ['11...11', '1.1.1.1', '1..1..1', '1.212.1', '1..1..1', '11.1.11', '..111..'],
  cliente: ['..111..', '..111..', '..111..', '.......', '.11111.', '1111111', '11222.1'],
  // O trabalho do Johnny inteiro: a ponte de pedra sobre o rio.
  ponte: ['.......', '1112111', '1111111', '11...11', '1.....1', '.......', '22.2.22'],
  aviso: ['...1...', '..111..', '.11111.', '.11111.', '.11111.', '1111111', '..222..'],
  site: ['2211111', '1111111', '1.....1', '1.222.1', '1.....1', '1.22..1', '1111111'],
  data: ['.1...1.', '1111111', '1.....1', '1.22..1', '1.22..1', '1.....1', '1111111'],
} as const;
export type NomeBloco = keyof typeof BLOCOS;
export function Blocos({ n, s = 42 }: { n: NomeBloco; s?: number }) {
  return (
    <svg className="m-bl" width={s} height={s} viewBox="0 0 70 70" aria-hidden="true">
      {BLOCOS[n].flatMap((l, y) => [...l].map((c, x) => c === '.' ? null : (
        <rect key={`${x}-${y}`} x={x * 10 + 0.7} y={y * 10 + 0.7} width="8.6" height="8.6" className={c === '2' ? 'b2' : 'b1'} style={{ '--i': (6 - y) * 2 + Math.abs(x - 3) } as React.CSSProperties} />
      )))}
    </svg>
  );
}

/* ---------- a ponte ---------- */
// Cinco pedras. As do cliente entram pela esquerda, as do Johnny pela direita, e a do meio fecha o arco: a data reservada.
const LUGAR = [0, 1, 4, 3, 2];
const px = (a: number, rx: number, ry: number): [number, number] => [200 - Math.cos(a) * rx, 150 - Math.sin(a) * ry];
const PEDRAS = Array.from({ length: 5 }, (_, i) => {
  const f = 0.022, a0 = (Math.PI * i) / 5 + f, a1 = (Math.PI * (i + 1)) / 5 - f, m = (a0 + a1) / 2;
  const p = [px(a0, 190, 138), px(a1, 190, 138), px(a1, 132, 84), px(a0, 132, 84)];
  const c = px((a0 + a1) / 2, 196, 144);
  const ar = (r: [number, number], rx: number, ry: number, v: number) => `A${rx} ${ry} 0 0 ${v} ${r[0].toFixed(1)} ${r[1].toFixed(1)}`;
  return { d: `M${p[0].map((n) => n.toFixed(1)).join(' ')}${ar(p[1], 190, 138, 1)}L${p[2].map((n) => n.toFixed(1)).join(' ')}${ar(p[3], 132, 84, 0)}Z`, dx: -Math.cos(m) * 34, dy: -Math.sin(m) * 34, c };
});
export function Ponte({ feitas, atual, escuro, rotulo }: { feitas: number; atual?: boolean; escuro?: boolean; rotulo?: string }) {
  const pronta = feitas >= 5;
  return (
    <svg className={`m-ponte${escuro ? ' m-escuro' : ''}`} data-pronta={pronta ? '' : undefined} viewBox="0 0 400 168" role="img" aria-label={rotulo ?? `Etapa ${Math.min(5, feitas + 1)} de 5`}>
      <path className="chao" d="M0 158H400" />
      {PEDRAS.map((p, lugar) => {
        const ordem = LUGAR.indexOf(lugar);
        const e = ordem < feitas ? 'feita' : ordem === feitas && atual !== false ? 'atual' : 'vazia';
        return (
          <g key={lugar}>
            <path className="molde" d={p.d} data-e={e} />
            <path className="pedra" d={p.d} data-e={e} data-nova={ordem === feitas - 1 ? '' : undefined} style={{ '--l': lugar, '--dx': `${p.dx.toFixed(0)}px`, '--dy': `${p.dy.toFixed(0)}px`, '--i': ordem } as React.CSSProperties} />
          </g>
        );
      })}
    </svg>
  );
}
// A mesma ponte em linha, para cabeçalhos pequenos.
export const PonteMini = ({ feitas }: { feitas: number }) => <span className="m-mini" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} data-on={i < feitas ? '' : undefined} data-at={i === feitas ? '' : undefined} />)}</span>;

/* ---------- selo ---------- */
// Carimbo do nome, como no Japão: aparece quando alguém dá a palavra.
export function Selo({ on, s = 84 }: { on: boolean; s?: number }) {
  return <span className="m-selo" data-on={on ? '' : undefined} style={{ width: s, height: s, fontSize: s * 0.34 }} aria-hidden="true"><b>石<br />橋</b></span>;
}
export const Sigla = ({ s = 40 }: { s?: number }) => <i className="m-sigla" style={{ width: s, height: s, fontSize: s * 0.42 }} aria-hidden="true">JI</i>;

/* ---------- número que troca ---------- */
// Só os algarismos que mudaram deslizam.
export function Numero({ v, className }: { v: string; className?: string }) {
  return <span className={`m-num${className ? ' ' + className : ''}`}><span className="d-sr">{v}</span><span aria-hidden="true">{[...v].map((c, i) => <span key={`${v.length - i}-${c}`} style={{ '--k': i } as React.CSSProperties}>{c === ' ' ? '\u00a0' : c}</span>)}</span></span>;
}

/* ---------- troca de estado ---------- */
// O que estava na tela sai antes de o novo entrar; no meio, com a tela vazia, aoTrocar arruma a rolagem.
export function Troca({ k, className, children, aoTrocar }: { k: string; className?: string; children: React.ReactNode; aoTrocar?: () => void }) {
  const [v, setV] = useState(k);
  const [vez, setVez] = useState(0);
  const ultimo = useRef(children);
  const sai = k !== v;
  useEffect(() => {
    if (!sai) { ultimo.current = children; return; }
    const i = window.setTimeout(() => { setV(k); setVez(1); aoTrocar?.(); }, tempo(150));
    return () => window.clearTimeout(i);
  });
  return <div key={v} className={`m-troca${className ? ' ' + className : ''}`} data-vez={vez} data-sai={sai ? '' : undefined} inert={sai} aria-live="polite">{sai ? ultimo.current : children}</div>;
}
// Duração em milissegundos, já contando o movimento reduzido e a câmera lenta (?lento=20).
export const tempo = (ms: number) => (document.documentElement.hasAttribute('data-calmo') ? 0 : ms * ((window as unknown as { __lento?: number }).__lento ?? 1));

/* ---------- abre e fecha sem medir ---------- */
export function Abre({ on, children, id }: { on: boolean; children: React.ReactNode; id?: string }) {
  return <div className="m-abre" id={id} data-on={on ? '' : undefined} inert={!on}><div>{children}</div></div>;
}
