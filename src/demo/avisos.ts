// Liga o aviso de verdade neste aparelho e pede ao servidor que o mande de volta.
import { AVISO_PUB } from '@/demo/chave';

export type SituacaoAviso = 'ligado' | 'desligado' | 'instalar' | 'bloqueado' | 'sem';
const bytes = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
export const ehIphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const instalado = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true;

export async function situacao(): Promise<SituacaoAviso> {
  if (ehIphone() && !instalado()) return 'instalar';
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return 'sem';
  if (Notification.permission === 'denied') return 'bloqueado';
  const r = await navigator.serviceWorker.getRegistration('/');
  return Notification.permission === 'granted' && (await r?.pushManager.getSubscription()) ? 'ligado' : 'desligado';
}
export async function ligar(): Promise<SituacaoAviso> {
  // O iPhone só aceita a pergunta logo depois do toque: pergunta primeiro, o resto vem depois.
  if ((await Notification.requestPermission()) !== 'granted') return situacao();
  await navigator.serviceWorker.register('/sw.js', { scope: '/' });
  const r = await navigator.serviceWorker.ready;
  await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(AVISO_PUB) });
  return 'ligado';
}
export async function mandar(id: string, espera: number): Promise<boolean> {
  try {
    const r = await navigator.serviceWorker.getRegistration('/');
    const sub = await r?.pushManager.getSubscription();
    if (!sub) return false;
    const x = await fetch('/api/aviso', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sub: sub.toJSON(), id, espera }), keepalive: true });
    return x.ok;
  } catch { return false; }
}
