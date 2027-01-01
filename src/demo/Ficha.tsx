'use client';

// O painel verde que acompanha o pedido do começo ao fim: a ponte, a etapa e o resumo.
import React from 'react';
import { Pedido } from '@/demo/store';
import { T3 } from '@/demo/ui';
import { Ponte } from '@/marca/Marca';

export const ETAPAS = (t: T3) => [
  t('Pedido feito', 'Request made', '依頼内容'), t('Valor aceito', 'Price accepted', '金額に同意'), t('Johnny aprova', 'Johnny approves', 'ジョニーの承認'),
  t('Contrato e sinal', 'Contract and deposit', '契約と手付金'), t('Data reservada', 'Date reserved', '日程確定'),
];
export const pedras = (p: Pedido) => ({ novo: p.faixa ? 2 : 1, falta: p.faixa ? 2 : 1, recusado: 0, desistiu: 0, proposta: 3, reservado: 5, encerrado: 5 })[p.status];

export default function Ficha({ feitas, atual, titulo, linhas, t, children }: { feitas: number; atual?: boolean; titulo: string; linhas: [string, React.ReactNode][]; t: T3; children?: React.ReactNode }) {
  const e = ETAPAS(t);
  const agora = feitas >= 5 ? t('Ponte pronta', 'Bridge complete', '橋が完成しました') : atual === false ? t('Pedido encerrado', 'Request closed', '依頼終了') : `${feitas + 1}/5 · ${e[feitas]}`;
  return (
    <aside className="p-ficha">
      <Ponte escuro feitas={feitas} atual={atual} rotulo={agora} />
      <p className="p-agora" key={agora}>{agora}</p>
      <h2>{titulo}</h2>
      <dl>{linhas.map(([a, b]) => <div key={a} data-cheia={b ? '' : undefined}><dt>{a}</dt><dd><span key={String(b)}>{b || '–'}</span></dd></div>)}</dl>
      {children}
    </aside>
  );
}
