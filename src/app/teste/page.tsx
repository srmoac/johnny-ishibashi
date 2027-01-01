'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { recomecar, mudar } from '@/demo/store';

const PASSOS = [
  ['Faça um pedido como cliente', 'Toque em “Preencher tudo com um exemplo” e vá até o fim. Leva um minuto.', '/pedir', 'Ser o cliente'],
  ['Responda como Johnny', 'Veja o aviso na tela bloqueada, abra o pedido e mande a faixa de preço.', '/painel#/aviso/ultimo', 'Ser o Johnny'],
  ['Receba um aviso de verdade', 'Coloque o ícone no seu celular e simule um pedido com a tela bloqueada.', '/painel#/avisos', 'Ligar o aviso'],
  ['Passeie pelo site', 'Tudo o que já existia continua lá. São novas: Esportes e palcos, e Aulas.', '/', 'Abrir o site'],
];

export default function Teste() {
  const rota = useRouter();
  return (
    <div className="d-app d-guia">
      <div className="d-tela">
        <div className="d-icone">JI</div>
        <h1 className="d-h1">O seu site novo, para testar.</h1>
        <p className="d-sub">Mexa à vontade. Nada aqui é de verdade: nomes, valores e pagamentos são inventados, e nenhuma mensagem é enviada.</p>
        <ol className="d-roteiro">
          {PASSOS.map(([a, b, h, c], i) => <li key={h}><b>{i + 1}</b><div><h2>{a}</h2><p>{b}</p><Link className="d-bt" href={h} onClick={() => { if (h.includes('avisos')) mudar((e) => ({ ...e, conta: e.conta || 'johnny' })); }}>{c}</Link></div></li>)}
        </ol>
        <p className="d-nota">O que você fizer fica guardado só neste aparelho.</p>
        <button type="button" className="d-exemplo" onClick={() => { recomecar(); rota.push('/teste'); window.scrollTo(0, 0); }}>Recomeçar do zero</button>
      </div>
    </div>
  );
}
