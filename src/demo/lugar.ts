// Um lugar escolhido na busca, e o que a distância muda no preço.
import type { Lang } from '@/demo/store';

// n: nome em português, inglês e japonês. r: estado ou região. c: país. m: município, quando é um distrito. h: existe outra maior com o mesmo nome no país.
export interface Lugar { n: [string, string, string]; r: string; c: string; m?: string; h?: boolean }

export const simples = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase()
  .replace(/[łøđßæœ]/g, (x) => ({ ł: 'l', ø: 'o', đ: 'd', ß: 'ss', æ: 'ae', œ: 'oe' })[x]!)
  .replace(/[\u3041-\u3096]/g, (x) => String.fromCharCode(x.charCodeAt(0) + 96))
  .replace(/[^a-z0-9\u30a1-\u30ff\u3400-\u9fff々]+/g, ' ').trim();

const LOC = { PT: 'pt-BR', EN: 'en', JP: 'ja' } as const;
export const pais = (c: string, l: Lang) => { try { return new Intl.DisplayNames([LOC[l]], { type: 'region' }).of(c) ?? c; } catch { return c; } };
const nomeL = (x: Lugar, l: Lang) => x.n[l === 'PT' ? 0 : l === 'EN' ? 1 : 2];
const junta = (p: (string | undefined | false)[], l: Lang) => p.filter(Boolean).join(l === 'JP' ? '、' : ', ');
// O que aparece embaixo do nome, na lista.
export const onde = (x: Lugar, l: Lang) => junta([x.m, x.r && simples(x.r) !== simples(x.n[1]) && x.r, pais(x.c, l)], l);
// Como o lugar fica escrito depois de escolhido.
export const rotulo = (x: Lugar, l: Lang) => junta(x.c === 'BR' ? [nomeL(x, l), x.m, x.r, l !== 'PT' && pais('BR', l)] : [nomeL(x, l), (x.h || /US|CA|AU/.test(x.c)) && x.r, pais(x.c, l)], l);
export const nomeDe = nomeL;

// Grande São Paulo: vai e volta no mesmo dia, sem custo de viagem.
const PERTO = new Set('aruja|barueri|biritiba mirim|caieiras|cajamar|carapicuiba|cotia|diadema|embu das artes|embu guacu|ferraz de vasconcelos|francisco morato|franco da rocha|guararema|guarulhos|itapecerica da serra|itapevi|itaquaquecetuba|jandira|juquitiba|mairipora|maua|mogi das cruzes|osasco|pirapora do bom jesus|poa|ribeirao pires|rio grande da serra|salesopolis|santa isabel|santana de parnaiba|santo andre|sao bernardo do campo|sao caetano do sul|sao lourenco da serra|sao paulo|suzano|taboao da serra|vargem grande paulista'.split('|'));
export type Distancia = 'perto' | 'brasil' | 'exterior';
export function distancia(p: { cidade: string; lugar?: Lugar }): Distancia {
  const x = p.lugar;
  if (x) return x.c !== 'BR' ? 'exterior' : x.r === 'SP' && PERTO.has(simples(x.m || x.n[0])) ? 'perto' : 'brasil';
  return PERTO.has(simples(p.cidade.split(',')[0])) ? 'perto' : 'brasil';
}
