'use client';

import React, { useEffect, useState } from 'react';
import { recomecar, mudar } from '@/demo/store';
import { useLanguage } from '@/context/LanguageContext';
import { Botao, aoTopo } from '@/demo/ui';
import { Blocos, NomeBloco, Ponte } from '@/marca/Marca';

const PASSOS: [NomeBloco, string, string, string, string][] = [
  ['cliente', 'Peça como cliente', 'Toque em “Preencher com um exemplo” e veja o valor aparecer na hora.', '/pedir', 'Ser o cliente'],
  ['ponte', 'Aprove como Johnny', 'O pedido chega com o valor já aceito e a proposta pronta. É um toque.', '/painel#/aviso/ultimo', 'Ser o Johnny'],
  ['aviso', 'Receba um aviso de verdade', 'Coloque o ícone no seu celular e simule um pedido com a tela bloqueada.', '/painel#/avisos', 'Ligar o aviso'],
  ['site', 'Passeie pelo site', 'Tudo o que já existia continua lá. São novas: Esportes e palcos, e Aulas.', '/', 'Abrir o site'],
];

export default function Teste() {
  const [n, setN] = useState(0);
  const [v, setV] = useState(0);
  const { setLanguage } = useLanguage();
  // A ponte se monta uma vez, pedra por pedra, quando a página abre.
  useEffect(() => { const i = window.setTimeout(() => setN(5), 250); return () => window.clearTimeout(i); }, [v]);
  return (
    <div className="g-guia">
      <section className="g-capa">
        <div><h1 className="d-h1">O seu site novo, para testar.</h1><p className="d-sub">Mexa à vontade. Nomes, valores e pagamentos são inventados, e nenhuma mensagem sai daqui.</p></div>
        <Ponte escuro feitas={n} atual={false} rotulo="Ponte de pedra, o significado de Ishibashi" />
      </section>
      <ol className="g-lista">{PASSOS.map(([b, a, c, h, bt]) => <li key={h}><Blocos n={b} s={46} /><div><h2>{a}</h2><p>{c}</p></div><Botao tipo="linha" href={h} onClick={() => { if (h.includes('avisos')) mudar((e) => ({ ...e, conta: e.conta || 'johnny' })); }}>{bt}</Botao></li>)}</ol>
      <div className="g-pe"><p className="d-nota">O que você fizer fica guardado só neste aparelho. Lista de cidades: IBGE e <a href="https://www.geonames.org" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>GeoNames</a> (CC BY 4.0).</p><button type="button" className="b-texto" onClick={() => { recomecar(); setLanguage('PT'); setN(0); setV((x) => x + 1); aoTopo(); }}><span>Recomeçar do zero</span></button></div>
    </div>
  );
}
