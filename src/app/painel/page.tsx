import type { Metadata } from 'next';
import Painel from '@/demo/Painel';

export const metadata: Metadata = { title: 'Pedidos do Johnny (versão de teste)', appleWebApp: { capable: true, title: 'Pedidos', statusBarStyle: 'default' } };
export default function Pagina() { return <Painel />; }
