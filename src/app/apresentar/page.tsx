'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { recomecar } from '@/demo/store';
import { Blocos, Sigla } from '@/marca/Marca';

// Dois celulares lado a lado, para apresentar no computador. O pedido feito em um aparece no outro.
export default function Apresentar() {
  const [n, setN] = useState(0);
  return (
    <div className="d-palco">
      <header><span><b>Versão de teste, dados inventados</b>Faça o pedido à esquerda. O celular da direita só toca quando o cliente aceita o valor.</span><nav><button type="button" className="b-texto" onClick={() => { recomecar(); setN((x) => x + 1); }}><span>Recomeçar</span></button><Link className="b-texto" href="/teste"><span>Roteiro</span></Link></nav></header>
      <div key={n}>
        <figure><figcaption><Blocos n="cliente" s={24} />Celular do cliente</figcaption><iframe title="Celular do cliente" src="/pedir" /></figure>
        <figure><figcaption><Sigla s={26} />Celular do Johnny</figcaption><iframe title="Celular do Johnny" src="/painel#/bloqueado" /></figure>
      </div>
    </div>
  );
}
