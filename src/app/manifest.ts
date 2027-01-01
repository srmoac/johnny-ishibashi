import type { MetadataRoute } from 'next';

// Faz o site virar ícone no celular do Johnny, abrindo direto nos pedidos.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pedidos do Johnny (teste)',
    short_name: 'Pedidos',
    start_url: '/painel',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#004B23',
    icons: [
      { src: '/icone-180.png', sizes: '180x180', type: 'image/png' },
      { src: '/icone-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
