import { Suspense } from 'react';
import Pedido from '@/demo/PedidoCliente';
import { Carregando } from '@/demo/ui';

export default function Pagina() {
  return <Suspense fallback={<div className="d-app"><Carregando /></div>}><Pedido /></Suspense>;
}
