// Recebe o aviso e abre o pedido. Sem valor e sem nome de cliente na tela bloqueada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch { /* aviso sem corpo */ }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Pedido novo', {
    body: d.texto || 'Já está pronto. Só falta o seu sim.',
    icon: '/icone-180.png', badge: '/icone-180.png', tag: d.id || 'pedido', data: { id: d.id || '' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id;
  const url = '/painel' + (id ? '#/p/' + encodeURIComponent(id) : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (list) => {
    for (const c of list) {
      if (new URL(c.url).pathname === '/painel') { await c.focus(); c.postMessage({ abrir: id || '' }); return; }
    }
    return self.clients.openWindow(url);
  }));
});
