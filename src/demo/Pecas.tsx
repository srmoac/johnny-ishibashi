'use client';

// Peças das páginas novas do site.
import React, { useEffect, useRef, useState } from 'react';
import { onFrame, clamp, motion } from '@/lib/motion';
import { Abre, Icone, Ponte } from '@/marca/Marca';

// Foto que se revela em cinco tiras, como na página inicial.
export const Tiras = () => <span className="s-tiras" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ '--i': i } as React.CSSProperties} />)}</span>;

// A ponte se monta conforme a pessoa rola as etapas.
export function Obra({ cabeca, passos, rotulo }: { cabeca: React.ReactNode; passos: [string, string][]; rotulo: string }) {
  const lista = useRef<HTMLOListElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => onFrame(({ h }) => {
    const l = lista.current;
    if (!l) return;
    if (motion.reduced) { setN(passos.length); return; }
    const r = l.getBoundingClientRect();
    setN(Math.round(clamp((h * 0.72 - r.top) / r.height) * passos.length));
  }), [passos.length]);
  return (
    <div className="s-obra">
      <div>{cabeca}<Ponte escuro feitas={n} rotulo={rotulo} /></div>
      <ol ref={lista}>{passos.map(([a, b], i) => <li key={a} data-on={i < n ? '' : undefined}><b>{i + 1}</b><h3>{a}</h3><p>{b}</p></li>)}</ol>
    </div>
  );
}

export function Perguntas({ l }: { l: [string, string][] }) {
  const [on, setOn] = useState(0);
  return <div className="s-faq">{l.map(([a, b], i) => <div key={a}><button type="button" aria-expanded={on === i} onClick={() => setOn(on === i ? -1 : i)}><span>{a}</span><i><Icone n="mais" s={20} /></i></button><Abre on={on === i}><p>{b}</p></Abre></div>)}</div>;
}
