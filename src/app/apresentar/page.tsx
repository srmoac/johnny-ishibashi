'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { recomecar } from '@/demo/store';

// Dois celulares lado a lado, para apresentar no computador. O pedido feito em um aparece no outro.
export default function Apresentar() {
  const [n, setN] = useState(0);
  return (
    <div className="d-palco">
      <header><span><b>Versão de teste, dados inventados</b>Faça o pedido à esquerda e veja o aviso chegar à direita.</span><nav><button type="button" onClick={() => { recomecar(); setN((x) => x + 1); }}>Recomeçar</button><Link href="/teste">Roteiro</Link></nav></header>
      <div key={n}>
        <figure><figcaption>Celular do cliente</figcaption><iframe title="Celular do cliente" src="/pedir" /></figure>
        <figure><figcaption>Celular do Johnny</figcaption><iframe title="Celular do Johnny" src="/painel#/bloqueado" /></figure>
      </div>
    </div>
  );
}
