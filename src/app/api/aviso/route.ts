import { createECDH } from 'node:crypto';
import { NextResponse } from 'next/server';
import { encrypt, vapid } from '@/demo/webpush';
import { AVISO_PUB } from '@/demo/chave';

export const maxDuration = 30;
export const dynamic = 'force-dynamic';

// Só os serviços de aviso da Apple, do Google, da Mozilla e da Microsoft.
const HOSTS = [/(^|\.)push\.apple\.com$/, /^fcm\.googleapis\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)notify\.windows\.com$/];

// Confere se as duas metades da chave combinam (não mostra nenhuma).
export async function GET() {
  const priv = process.env.AVISO_CHAVE_PRIVADA;
  let pronto = false;
  try { const e = createECDH('prime256v1'); e.setPrivateKey(Buffer.from(priv ?? '', 'base64url')); pronto = e.getPublicKey().toString('base64url') === AVISO_PUB; } catch { /* sem chave */ }
  return NextResponse.json({ pronto });
}

// Manda o aviso de volta para o próprio aparelho que pediu. Nada é guardado no servidor.
export async function POST(req: Request) {
  const priv = process.env.AVISO_CHAVE_PRIVADA;
  if (!priv) return NextResponse.json({ ok: false, erro: 'sem-chave' }, { status: 503 });
  let endpoint: URL, p256dh: string, auth: string, id: string, espera: number;
  try {
    const b = await req.json();
    endpoint = new URL(b.sub.endpoint);
    p256dh = String(b.sub.keys.p256dh);
    auth = String(b.sub.keys.auth);
    id = String(b.id ?? '').slice(0, 40);
    espera = Math.min(10, Math.max(0, Number(b.espera) || 0));
  } catch { return NextResponse.json({ ok: false, erro: 'pedido-invalido' }, { status: 400 }); }
  if (endpoint.protocol !== 'https:' || !HOSTS.some((h) => h.test(endpoint.hostname))) {
    return NextResponse.json({ ok: false, erro: 'servico-desconhecido' }, { status: 400 });
  }
  try {
    const corpo = encrypt(Buffer.from(JSON.stringify({ titulo: 'Pedido novo', texto: 'Já está pronto. Só falta o seu sim.', id })), p256dh, auth);
    await new Promise((r) => setTimeout(r, espera * 1000));
    const r = await fetch(endpoint, {
      method: 'POST',
      redirect: 'error',
      headers: {
        TTL: '600', Urgency: 'high', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream',
        Authorization: vapid(endpoint.href, AVISO_PUB, priv, 'https://mrsaoc.vercel.app'),
      },
      body: new Uint8Array(corpo),
    });
    return NextResponse.json({ ok: r.ok, status: r.status }, { status: r.ok ? 200 : 502 });
  } catch { return NextResponse.json({ ok: false, erro: 'falha' }, { status: 502 }); }
}
