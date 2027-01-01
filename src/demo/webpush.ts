// Aviso no celular (Web Push), sem biblioteca: RFC 8291 (cifra) + RFC 8292 (VAPID).
import { createCipheriv, createECDH, createHmac, createPrivateKey, randomBytes, sign } from 'node:crypto';

const b64 = (b: Buffer) => b.toString('base64url');
const un = (s: string) => Buffer.from(s, 'base64url');
const hmac = (k: Buffer, d: Buffer) => createHmac('sha256', k).update(d).digest();

export function encrypt(body: Buffer, p256dh: string, auth: string, fixed?: { priv: Buffer; salt: Buffer }) {
  const ua = un(p256dh);
  const ecdh = createECDH('prime256v1');
  if (fixed) ecdh.setPrivateKey(fixed.priv); else ecdh.generateKeys();
  const as = ecdh.getPublicKey();
  const salt = fixed?.salt ?? randomBytes(16);
  const ikm = hmac(hmac(un(auth), ecdh.computeSecret(ua)), Buffer.concat([Buffer.from('WebPush: info\0'), ua, as, Buffer.from([1])]));
  const prk = hmac(salt, ikm);
  const cek = hmac(prk, Buffer.from('Content-Encoding: aes128gcm\0\x01')).subarray(0, 16);
  const nonce = hmac(prk, Buffer.from('Content-Encoding: nonce\0\x01')).subarray(0, 12);
  const c = createCipheriv('aes-128-gcm', cek, nonce);
  const data = Buffer.concat([c.update(Buffer.concat([body, Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const head = Buffer.alloc(21);
  salt.copy(head, 0);
  head.writeUInt32BE(4096, 16);
  head[20] = as.length;
  return Buffer.concat([head, as, data]);
}

export function vapid(endpoint: string, pub: string, priv: string, subject: string) {
  const P = un(pub);
  const key = createPrivateKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', x: b64(P.subarray(1, 33)), y: b64(P.subarray(33)), d: priv } });
  const part = (o: object) => b64(Buffer.from(JSON.stringify(o)));
  const t = `${part({ typ: 'JWT', alg: 'ES256' })}.${part({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 3600, sub: subject })}`;
  return `vapid t=${t}.${b64(sign('sha256', Buffer.from(t), { key, dsaEncoding: 'ieee-p1363' }))}, k=${pub}`;
}
