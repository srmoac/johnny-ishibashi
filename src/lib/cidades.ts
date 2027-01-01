// Busca de cidades no servidor: mundo (GeoNames, CC BY 4.0) e municípios e distritos do Brasil (IBGE).
import { readFileSync, existsSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { simples, Lugar } from '@/demo/lugar';

interface Item { n: string; r: string; c: string; p: number; h: boolean; pt: string; en: string; jp: string; m: string }
interface Base { itens: Item[]; chave: string[]; dono: Int32Array; nome: Uint8Array; pais: Map<string, string> }
let base: Base | null = null;

function montar(): Base {
  const itens: Item[] = [], chave: string[] = [], dono: number[] = [], nome: number[] = [];
  const por = (k: string, i: number, principal: number) => { if (k) { chave.push(k); dono.push(i); nome.push(principal); } };
  const arq = join(process.cwd(), 'data', 'brasil.tsv');
  const ibge = existsSync(arq) ? readFileSync(arq, 'utf8').split('\n') : [];
  const br = new Map<string, Item>();
  const extras = new Map<string, string>();
  for (const l of gunzipSync(readFileSync(join(process.cwd(), 'data', 'mundo.tsv.gz'))).toString('utf8').split('\n')) {
    const [n, r, c, p, h, pt, en, jp, al] = l.split('\t');
    const it: Item = { n, r, c, p: Number(p), h: h === '1', pt, en, jp, m: '' };
    if (c === 'BR' && ibge.length) { const k = `${simples(n)}|${r}`; if (!br.has(k)) { br.set(k, it); extras.set(k, al); } continue; }
    const i = itens.push(it) - 1;
    const ks = new Set([n, pt, en, jp].filter(Boolean).map(simples));
    ks.forEach((k) => por(k, i, 1));
    if (al) al.split('|').forEach((a) => { const k = simples(a); if (!ks.has(k)) por(k, i, it.p > 3e5 ? 2 : 0); });
  }
  for (const l of ibge) {
    const [n, m, r] = l.split('\t');
    const k = `${simples(n)}|${r}`, g = m ? undefined : br.get(k);
    const i = itens.push({ n, r, c: 'BR', p: g?.p ?? (m ? 900 : 4000), h: false, pt: '', en: '', jp: g?.jp ?? '', m }) - 1;
    const ks = new Set([n, g?.jp ?? ''].filter(Boolean).map(simples));
    ks.forEach((x) => por(x, i, 1));
    if (g) (extras.get(k) ?? '').split('|').forEach((a) => { const x = simples(a); if (x && !ks.has(x)) por(x, i, g.p > 3e5 ? 2 : 0); });
  }
  const pais = new Map<string, string>();
  const dn = ['pt-BR', 'en', 'ja'].map((l) => new Intl.DisplayNames([l], { type: 'region' }));
  const mais: Record<string, string> = { US: 'eua usa', GB: 'inglaterra england uk escocia', KR: 'coreia do sul', NL: 'holanda', CZ: 'republica tcheca' };
  for (const c of new Set(itens.map((i) => i.c))) pais.set(c, ` ${dn.map((d) => simples(d.of(c) ?? '')).join(' ')} ${mais[c] ?? ''} ${c.toLowerCase()}`);
  return { itens, chave, dono: Int32Array.from(dono), nome: Uint8Array.from(nome), pais };
}

// Menor número de trocas para q virar o começo de k (para achar com erro de digitação, mesmo no meio da palavra).
const ant = new Uint8Array(64), cur = new Uint8Array(64), ant2 = new Uint8Array(64);
function erros(q: string, k: string, lim: number): number {
  const m = q.length, n = Math.min(k.length, m + lim);
  if (n < m - lim || m > 60) return 99;
  for (let j = 0; j <= n; j++) ant[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    let menor = i;
    const a = q.charCodeAt(i - 1);
    for (let j = 1; j <= n; j++) {
      const b = k.charCodeAt(j - 1);
      let v = Math.min(ant[j] + 1, cur[j - 1] + 1, ant[j - 1] + (a === b ? 0 : 1));
      if (i > 1 && j > 1 && a === k.charCodeAt(j - 2) && q.charCodeAt(i - 2) === b) v = Math.min(v, ant2[j - 2] + 1);
      cur[j] = v;
      if (v < menor) menor = v;
    }
    if (menor > lim) return 99;
    ant2.set(ant); ant.set(cur);
  }
  let r = 99;
  for (let j = Math.max(0, m - lim); j <= n; j++) if (ant[j] < r) r = ant[j];
  return r;
}

export function buscar(texto: string, lang: string): Lugar[] {
  base ??= montar(); // a primeira chamada, vazia, só deixa a lista pronta
  const { itens, chave, dono, nome, pais } = base;
  const q = simples(texto);
  if (!q) return [];
  const nota = new Map<number, number>();
  const casa = lang === 'JP' ? 'JP' : 'BR';
  const por = (k: number, pontos: number) => {
    const i = dono[k], it = itens[i];
    const v = pontos + (nome[k] === 1 ? 0.6 : 0) + Math.log10(it.p + 100) * 0.9 + (it.c === casa ? 2 : 0) - (chave[k].length - q.length) * 0.02;
    if (v > (nota.get(i) ?? -1)) nota.set(i, v);
  };
  const curta = q.length < 2;
  for (let k = 0; k < chave.length; k++) {
    const c = chave[k];
    if (c.startsWith(q)) por(k, c.length === q.length ? Math.min(nome[k] === 1 ? 6 : 4.5, 2 + q.length * 0.8) : nome[k] === 1 ? 3 : 1);
    else if (!curta && q.length > 2 && c.includes(` ${q}`)) por(k, 1.2);
  }
  // "Paris Texas", "Osaka, Japão", "Santo André SP": o fim do texto diz o estado ou o país.
  const ps = q.split(' ');
  for (let f = ps.length - 1; f > 0; f--) {
    const a = ps.slice(0, f).join(' '), b = ` ${ps.slice(f).join(' ')}`;
    for (let k = 0; k < chave.length; k++) {
      if (nome[k] !== 1 || chave[k] !== a) continue;
      const it = itens[dono[k]];
      if (` ${simples(it.m)} ${simples(it.r)}${pais.get(it.c)}`.includes(b)) por(k, 8);
    }
  }
  if (!nota.size && q.length >= 4) {
    const lim = q.length < 7 ? 1 : 2;
    for (let k = 0; k < chave.length; k++) {
      if (!nome[k]) continue;
      const e = erros(q, chave[k], lim);
      if (e <= lim) por(k, 2.2 - e * 1.3 - Math.abs(chave[k].length - q.length) * 0.12);
    }
  }
  return [...nota].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([i]) => {
    const { n, r, c, h, pt, en, jp, m } = itens[i];
    return { n: [pt || n, en || n, jp || n], r, c, m: m || undefined, h: h || undefined };
  });
}
