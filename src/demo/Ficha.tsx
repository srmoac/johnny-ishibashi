'use client';

// O painel verde que acompanha o pedido do começo ao fim: a ponte, a etapa e o resumo.
import React from 'react';
import { Pedido } from '@/demo/store';
import { T3 } from '@/demo/ui';
import { Ponte } from '@/marca/Marca';

// O que falta fazer em cada uma das cinco pedras.
export const ETAPAS = (t: T3) => [
  t('Conte o projeto', 'Describe the project', '内容の入力'), t('Confira o valor', 'Check the price', '金額の確認'), t('Esperando o Johnny', 'Waiting for Johnny', 'ジョニーの承認待ち'),
  t('Contrato', 'Contract', '契約'), t('Sinal', 'Deposit', '手付金'),
];
export const pedras = (p: Pedido) => ({ novo: p.faixa ? 2 : 1, falta: p.faixa ? 2 : 1, recusado: 0, desistiu: 0, proposta: p.aceite ? 4 : 3, reservado: 5, encerrado: 5 })[p.status];

export default function Ficha({ passo, feitas, atual, titulo, linhas, t, children }: { passo?: string; feitas: number; atual?: boolean; titulo: string; linhas: [string, React.ReactNode][]; t: T3; children?: React.ReactNode }) {
  const e = ETAPAS(t);
  const agora = passo ?? (feitas >= 5 ? t('Data reservada', 'Date reserved', '日程が確定しました') : atual === false ? t('Pedido encerrado', 'Request closed', '依頼終了') : `${feitas + 1} ${t('de', 'of', '/')} 5: ${e[feitas]}`);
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
