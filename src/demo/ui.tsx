'use client';

// Componentes próprios da versão de teste. Nenhum controle padrão do navegador.
import React, { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { assinar, estado, Estado, Op, Txt, tx, Lang } from '@/demo/store';
import { nomeDe, onde, rotulo, simples, Lugar } from '@/demo/lugar';
import { Abre, Icone, Numero, Sigla, tempo } from '@/marca/Marca';
import type { NomeIcone } from '@/marca/icones';
import { motion } from '@/lib/motion';

const nada = () => null;
export const useEstado = (): Estado | null => useSyncExternalStore<Estado | null>(assinar, estado, nada);
export function useT() {
  const { language: escolhida } = useLanguage();
  // O lado do Johnny fica sempre em português, mesmo com o site em outro idioma.
  const fixo = /^\/(painel|teste|apresentar)/.test(usePathname());
  const language = fixo ? 'PT' : escolhida;
  return { l: language as typeof escolhida, t: (pt: string, en: string, jp: string) => tx([pt, en, jp], language), x: (v: Txt) => tx(v, language) };
}
export type T3 = (pt: string, en: string, jp: string) => string;

// Endereço depois do # (serve para o botão voltar do celular funcionar).
const ouvirHash = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); };
export const useHash = () => useSyncExternalStore(ouvirHash, () => window.location.hash.slice(1) || '/', () => '');
export const ir = (h: string) => { window.location.hash = h; aoTopo(); };
export const aoTopo = () => { if (motion.lenis) motion.lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0); };
export const calmo = () => document.documentElement.hasAttribute('data-calmo');
export function rolarAte(el: HTMLElement | null, folga = 88) {
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - folga;
  if (motion.lenis) motion.lenis.scrollTo(y, { duration: 0.7, force: true });
  else window.scrollTo({ top: y, behavior: calmo() ? 'auto' : 'smooth' });
}
// Leva um bloco até o topo enquanto outros abrem e fecham: a cada quadro corrige a rolagem, então nada pula.
export function acompanhar(el: HTMLElement | null, topo = 84, ms = 380) {
  if (!el) return;
  const t = tempo(ms) || 1, ini = performance.now(), de = el.getBoundingClientRect().top;
  let vivo = true;
  const larga = () => { vivo = false; };
  const op = { passive: true, once: true } as const;
  window.addEventListener('wheel', larga, op); window.addEventListener('touchstart', larga, op);
  const quadro = (agora: number) => {
    if (!vivo) return;
    const p = Math.min(1, Math.max(0, (agora - ini) / t)), e = 1 - Math.pow(1 - p, 4);
    const y = window.scrollY + el.getBoundingClientRect().top - (de + (topo - de) * e);
    // A página cresce durante o movimento, então o limite da rolagem é medido de novo.
    if (motion.lenis) { motion.lenis.resize(); motion.lenis.scrollTo(y, { immediate: true, force: true }); } else window.scrollTo(0, y);
    if (p < 1) requestAnimationFrame(quadro); else { window.removeEventListener('wheel', larga); window.removeEventListener('touchstart', larga); }
  };
  requestAnimationFrame(quadro);
}
const ouvirLargo = (q: string) => (f: () => void) => { const m = window.matchMedia(q); m.addEventListener('change', f); return () => m.removeEventListener('change', f); };
const LARGO = '(min-width: 1080px)';
export const useLargo = () => useSyncExternalStore(ouvirLargo(LARGO), () => window.matchMedia(LARGO).matches, () => false);

/* ---------- botões ---------- */
export function Botao({ children, onClick, tipo = 'cheio', ic = 'seta', href, ocupado }: { children: React.ReactNode; onClick?: () => void; tipo?: 'cheio' | 'linha' | 'texto' | 'claro'; ic?: NomeIcone | null; href?: string; ocupado?: boolean }) {
  const d = <><span>{children}</span>{ic && <i><Icone n={ic} s={20} /></i>}</>;
  const c = `b-${tipo}`;
  return href ? <Link className={c} href={href} onClick={onClick}>{d}</Link> : <button type="button" className={c} onClick={ocupado ? undefined : onClick} aria-busy={ocupado || undefined}>{d}</button>;
}
export function Acao({ ic, children, onClick, on, controla }: { ic: NomeIcone; children: React.ReactNode; onClick: () => void; on?: boolean; controla?: string }) {
  return <button type="button" className="b-acao" aria-expanded={on} aria-controls={controla} onClick={onClick}><Icone n={ic} s={20} /><span>{children}</span></button>;
}
export function Mais({ on, set, children }: { on: boolean; set: (b: boolean) => void; children: React.ReactNode }) {
  return <button type="button" className="b-mais" aria-expanded={on} onClick={() => set(!on)}><i><Icone n="mais" s={18} /></i><span>{children}</span></button>;
}

/* ---------- campos ---------- */
export function Erro({ m }: { m?: string }) {
  const [texto, setTexto] = useState(m);
  // A frase continua na tela enquanto o espaço fecha.
  if (m && m !== texto) setTexto(m);
  return <Abre on={!!m}><p className="c-erro" role={m ? 'alert' : undefined}><Icone n="alerta" s={18} />{texto}</p></Abre>;
}
export function Campo({ nome, v, set, erro, dica, modo, longo, auto = 'off', k }: { k?: string; nome: string; v: string; set: (v: string) => void; erro?: string; dica?: string; modo?: 'email' | 'tel' | 'numeric' | 'text'; longo?: boolean; auto?: string }) {
  const id = useId();
  const area = useRef<HTMLTextAreaElement>(null);
  // A caixa de texto cresce com o texto, sem alça e sem barra de rolagem.
  useLayoutEffect(() => { const a = area.current; if (a) { a.style.height = '0'; a.style.height = `${a.scrollHeight}px`; } }, [v]);
  const p = { id, value: v, 'aria-invalid': erro ? true : undefined, 'aria-describedby': dica ? id + 'd' : undefined, autoComplete: auto, spellCheck: modo === 'email' ? false : undefined } as const;
  return (
    <div className="c-campo" data-k={k} data-erro={erro ? '' : undefined}>
      <label htmlFor={id}>{nome}</label>
      {dica && <small id={id + 'd'}>{dica}</small>}
      <div className="c-caixa">{longo ? <textarea ref={area} rows={2} {...p} onChange={(x) => set(x.target.value)} /> : <input type="text" inputMode={modo} {...p} onChange={(x) => set(x.target.value)} />}</div>
      <Erro m={erro} />
    </div>
  );
}
export function Grupo({ nome, dica, erro, children, k }: { k?: string; nome: string; dica?: string; erro?: string; children: React.ReactNode }) {
  const id = useId();
  return <div className="c-campo" data-k={k} role="group" aria-labelledby={id} data-erro={erro ? '' : undefined}><span className="c-nome" id={id}>{nome}</span>{dica && <small>{dica}</small>}{children}<Erro m={erro} /></div>;
}

const L3 = (pt: string, en: string, jp: string, r: string, c: string): Lugar => ({ n: [pt, en, jp], r, c });
const INICIO = [L3('São Paulo', 'São Paulo', 'サンパウロ', 'SP', 'BR'), L3('Rio de Janeiro', 'Rio de Janeiro', 'リオデジャネイロ', 'RJ', 'BR'), L3('Brasília', 'Brasília', 'ブラジリア', 'DF', 'BR'), L3('Tóquio', 'Tokyo', '東京', 'Tokyo', 'JP')];
const achadas = new Map<string, Lugar[]>();
// Qualquer cidade, distrito ou país. O que não estiver na lista pode ser escrito e aceito do mesmo jeito.
export function Cidade({ nome, v, lugar, set, erro, k: chave }: { k?: string; nome: string; v: string; lugar?: Lugar; set: (v: string, lugar?: Lugar) => void; erro?: string }) {
  const id = useId();
  const { l, t } = useT();
  const [foco, setFoco] = useState(false);
  const [i, setI] = useState(-1);
  const [r, setR] = useState<{ q: string; l: Lugar[] }>({ q: '', l: INICIO });
  const q = simples(v);
  const caixa = useRef<HTMLDivElement>(null);
  // No celular o teclado cobre metade da tela: o campo sobe para a lista caber.
  const focar = () => { setFoco(true); const b = caixa.current!.getBoundingClientRect().bottom; if (b > window.innerHeight * 0.45) acompanhar(caixa.current, 84, 320); };
  useEffect(() => { fetch('/api/cidades?q=').catch(nada); }, []);
  useEffect(() => {
    if (lugar) return;
    const pronta = q ? achadas.get(l + q) : INICIO;
    const c = new AbortController();
    const i = window.setTimeout(async () => {
      if (pronta) { setR({ q, l: pronta }); return; }
      try {
        const x: Lugar[] = await (await fetch(`/api/cidades?q=${encodeURIComponent(q)}&l=${l}`, { signal: c.signal })).json();
        achadas.set(l + q, x);
        setR({ q, l: x });
      } catch { if (!c.signal.aborted) setR({ q, l: [] }); }
    }, pronta ? 0 : 110);
    return () => { window.clearTimeout(i); c.abort(); };
  }, [q, l, lugar]);
  const busca = r.q !== q && !lugar;
  const livre = !busca && q.length > 1 && r.l.length === 0;
  const n = r.l.length + (livre ? 1 : 0);
  const on = foco && !lugar && n > 0;
  const pegar = (c?: Lugar) => { if (c) set(rotulo(c, l), c); setFoco(false); setI(-1); };
  const tecla = (k: React.KeyboardEvent) => {
    if (k.key === 'ArrowDown') { k.preventDefault(); setFoco(true); setI((a) => Math.min(n - 1, a + 1)); }
    if (k.key === 'ArrowUp') { k.preventDefault(); setI((a) => Math.max(-1, a - 1)); }
    if (k.key === 'Enter' && on) { k.preventDefault(); pegar(r.l[Math.max(0, i)]); }
    if (k.key === 'Escape') setFoco(false);
  };
  // Saiu do campo com o nome certo escrito: completa com o estado e o país.
  const sair = () => { setFoco(false); const c = r.l[0]; if (!lugar && c && !busca && q && [...c.n, rotulo(c, l)].some((x) => simples(x) === q)) pegar(c); };
  return (
    <div className="c-campo c-cidade" data-k={chave} ref={caixa} data-erro={erro ? '' : undefined}>
      <label htmlFor={id}>{nome}</label>
      <div className="c-caixa" data-busca={busca && foco ? '' : undefined}><Icone n="lugar" s={20} /><input id={id} type="text" value={v} placeholder={t('Cidade, distrito ou país', 'City, district or country', '都市・地区・国')} autoComplete="off" autoCorrect="off" spellCheck={false} role="combobox" aria-expanded={on} aria-controls={id + 'l'} aria-autocomplete="list" aria-activedescendant={on && i >= 0 ? `${id}-${i}` : undefined} aria-invalid={erro ? true : undefined}
        onFocus={focar} onBlur={sair} onKeyDown={tecla} onChange={(x) => { set(x.target.value); setFoco(true); setI(-1); }} />
        {lugar && <i className="c-achou"><Icone n="ok" s={18} /></i>}</div>
      <ul id={id + 'l'} role="listbox" aria-label={nome} data-on={on ? '' : undefined}>
        {r.l.map((c, k) => <li key={rotulo(c, 'PT') + c.r} id={`${id}-${k}`} role="option" aria-selected={k === i} onPointerDown={(x) => x.preventDefault()} onClick={() => pegar(c)}><b>{nomeDe(c, l)}</b><small>{onde(c, l)}</small></li>)}
        {livre && <li id={`${id}-0`} role="option" aria-selected={i === 0} onPointerDown={(x) => x.preventDefault()} onClick={() => setFoco(false)}><b>{t(`Usar “${v.trim()}”`, `Use “${v.trim()}”`, `「${v.trim()}」を使う`)}</b><small>{t('Não está na lista. O Johnny confirma.', 'Not on the list. Johnny will confirm.', '一覧にありません。ジョニーが確認します。')}</small></li>}
      </ul>
      <Erro m={erro} />
    </div>
  );
}

/* ---------- escolhas ---------- */
export function Marcas({ ops, v, set, varios }: { ops: Op[]; v: string[]; set: (v: string[]) => void; varios?: boolean }) {
  const { x } = useT();
  return (
    <div className="c-marcas">
      {ops.map((o) => {
        const on = v.includes(o.k);
        return <button key={o.k} type="button" aria-pressed={on} onClick={() => set(varios ? (on ? v.filter((k) => k !== o.k) : [...v, o.k]) : [o.k])}><i><Icone n="ok" s={16} /></i><span>{x(o.l)}</span></button>;
      })}
    </div>
  );
}
// Poucas opções, uma só resposta: o bloco verde desliza até a escolhida.
export function Trilho({ ops, v, set }: { ops: Op[]; v: string; set: (k: string) => void }) {
  const { x } = useT();
  const achou = ops.findIndex((o) => o.k === v), i = Math.max(0, achou);
  // Sem resposta ainda, o bloco verde não existe: ele nasce já no lugar tocado.
  const [nasce] = useState(achou < 0);
  // Textos longos viram uma pilha no celular.
  const alto = Math.max(...ops.map((o) => x(o.l).length)) * ops.length > 38;
  const mover = (k: React.KeyboardEvent<HTMLDivElement>) => {
    const d = k.key === 'ArrowRight' || k.key === 'ArrowDown' ? 1 : k.key === 'ArrowLeft' || k.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    k.preventDefault();
    const n = (i + d + ops.length) % ops.length;
    set(ops[n].k);
    k.currentTarget.querySelectorAll<HTMLElement>('button')[n]?.focus();
  };
  return (
    <div className="c-trilho" data-alto={alto ? '' : undefined} role="radiogroup" style={{ '--n': ops.length, '--i': i } as React.CSSProperties} onKeyDown={mover}>
      {achou >= 0 && <i aria-hidden="true" data-nasce={nasce ? '' : undefined} />}
      {ops.map((o, n) => <button key={o.k} type="button" role="radio" aria-checked={o.k === v} tabIndex={n === i ? 0 : -1} onClick={() => set(o.k)}>{x(o.l)}</button>)}
    </div>
  );
}
export function Contador({ v, set, min = 1, max = 60, unidade, passo = 1, formato = String, nome }: { v: number; set: (n: number) => void; min?: number; max?: number; unidade?: string; passo?: number; formato?: (n: number) => string; nome: string }) {
  return (
    <div className="c-conta" role="group" aria-label={nome}>
      <button type="button" aria-label="–" disabled={v <= min} onClick={() => set(Math.max(min, v - passo))}><Icone n="menos" s={20} /></button>
      <output aria-live="polite"><Numero v={formato(v)} />{unidade && <small>{unidade}</small>}</output>
      <button type="button" aria-label="+" disabled={v >= max} onClick={() => set(Math.min(max, v + passo))}><Icone n="mais" s={20} /></button>
    </div>
  );
}
export function Chave({ on, set, children, texto }: { on: boolean; set: (b: boolean) => void; children: React.ReactNode; texto?: string }) {
  return <button type="button" className="c-chave" role="switch" aria-checked={on} onClick={() => set(!on)}><span><b>{children}</b>{texto && <small>{texto}</small>}</span><i><em /></i></button>;
}
export function Aceite({ on, set, children }: { on: boolean; set: (b: boolean) => void; children: React.ReactNode }) {
  return <button type="button" className="c-aceite" role="checkbox" aria-checked={on} onClick={() => set(!on)}><i><Icone n="ok" s={22} /></i><span>{children}</span></button>;
}

/* ---------- calendário ---------- */
const MESES: Record<Lang, string[]> = {
  PT: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  EN: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  JP: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
};
const SEMANA: Record<Lang, string[]> = { PT: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], EN: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], JP: ['日', '月', '火', '水', '木', '金', '土'] };
const isoDe = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const deIso = (s: string) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
export const tituloMes = (d: Date, l: Lang) => (l === 'JP' ? `${d.getFullYear()}年${MESES.JP[d.getMonth()]}` : l === 'EN' ? `${MESES.EN[d.getMonth()]} ${d.getFullYear()}` : `${MESES.PT[d.getMonth()]} de ${d.getFullYear()}`);
export const diaLongo = (s: string, l: Lang) => { const d = deIso(s); return l === 'JP' ? `${d.getMonth() + 1}月${d.getDate()}日` : l === 'EN' ? `${d.getDate()} ${MESES.EN[d.getMonth()]}` : `${d.getDate()} de ${MESES.PT[d.getMonth()]}`; };

export function Calendario({ ini, fim, set, um, livre }: { ini: string; fim: string; set: (ini: string, fim: string) => void; um?: boolean; livre?: (iso: string) => boolean }) {
  const { l, t } = useT();
  const hoje = isoDe(new Date());
  const [mes, setMes] = useState(() => { const d = ini ? deIso(ini) : new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [lado, setLado] = useState(0);
  const [sobre, setSobre] = useState('');
  const [foco, setFoco] = useState(ini || hoje);
  const caixa = useRef<HTMLDivElement>(null);
  const focar = useRef(false);
  // Datas vindas de fora (o exemplo) levam o calendário até elas.
  const [antes, setAntes] = useState(ini);
  if (ini !== antes) { setAntes(ini); if (ini) { const d = deIso(ini); const dif = (d.getFullYear() - mes.getFullYear()) * 12 + d.getMonth() - mes.getMonth(); if (dif < 0 || dif > 1) { setLado(Math.sign(dif)); setMes(new Date(d.getFullYear(), d.getMonth(), 1)); } } }
  const anda = (n: number) => { setLado(n); setMes((m) => new Date(m.getFullYear(), m.getMonth() + n, 1)); };
  const pode = (s: string) => s >= hoje && (!livre || livre(s));
  const tocar = (s: string) => {
    setFoco(s);
    if (um) { set(s, s); return; }
    if (!ini || fim || s < ini) set(s, ''); else set(ini, s);
    setSobre('');
  };
  const ate = fim || (!um && ini && sobre > ini ? sobre : '');
  const tecla = (k: React.KeyboardEvent) => {
    const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[k.key];
    if (!n) return;
    k.preventDefault();
    const d = deIso(foco); d.setDate(d.getDate() + n);
    const s = isoDe(d);
    if (s < hoje) return;
    setFoco(s); if (!um && ini && !fim) setSobre(s);
    focar.current = true;
    const dif = (d.getFullYear() - mes.getFullYear()) * 12 + d.getMonth() - mes.getMonth();
    if (dif < 0) anda(-1); else if (dif > 0) anda(1);
  };
  useEffect(() => { if (focar.current) { focar.current = false; caixa.current?.querySelector<HTMLElement>(`[data-dia="${foco}"]`)?.focus(); } }, [foco, mes]);
  const primeiro = mes.getFullYear() === new Date().getFullYear() && mes.getMonth() === new Date().getMonth();

  // O mês que saiu, desenhado por trás, termina de sair enquanto o novo entra.
  const Saiu = (m: Date) => { const x = new Date(m.getFullYear(), m.getMonth() - lado, 1); return <div className="k-dias k-sai" key={'s' + isoDe(x)} data-lado={lado} aria-hidden="true">{Array.from({ length: new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate() }, (_, i) => <span key={i} style={i === 0 ? { gridColumnStart: x.getDay() + 1 } : undefined}>{i + 1}</span>)}</div>; };
  const Mes = (m: Date, segundo?: boolean) => {
    const vazios = m.getDay(), total = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    const focoAqui = foco.startsWith(isoDe(m).slice(0, 7)) ? foco : '';
    return (
      <div className="k-mes" data-2={segundo ? '' : undefined}>
        <b aria-live={segundo ? undefined : 'polite'}><span key={isoDe(m)} data-lado={lado}>{tituloMes(m, l)}</span></b>
        <div className="k-sem" aria-hidden="true">{SEMANA[l].map((s, i) => <span key={i}>{s}</span>)}</div>
        <div className="k-folha">{lado !== 0 && Saiu(m)}<div className="k-dias" key={isoDe(m)} data-lado={lado}>
          {Array.from({ length: total }, (_, i) => {
            const s = isoDe(new Date(m.getFullYear(), m.getMonth(), i + 1)), off = !pode(s);
            const a = s === ini, b = s === ate && ate !== ini, meio = !!ini && !!ate && s > ini && s < ate;
            return (
              <button key={s} type="button" data-dia={s} disabled={off} tabIndex={s === focoAqui || (!focoAqui && !off && (i === 0 || s === hoje)) ? 0 : -1} style={{ gridColumnStart: i === 0 ? vazios + 1 : undefined, '--d': ini && s > ini ? Math.min(24, Math.round((Date.parse(s) - Date.parse(ini)) / 864e5)) : 0 } as React.CSSProperties}
                data-a={a ? '' : undefined} data-b={b ? '' : undefined} data-faixa={meio || (a && !!ate && ate !== ini) || b ? '' : undefined} data-hoje={s === hoje ? '' : undefined} data-livre={livre && !off ? '' : undefined}
                aria-label={`${diaLongo(s, l)}${a ? t(', início', ', start', '、開始') : b && fim ? t(', fim', ', end', '、終了') : ''}`} aria-pressed={a || (b && !!fim)}
                onClick={() => tocar(s)} onPointerEnter={(x) => { if (x.pointerType === 'mouse' && ini && !fim) setSobre(s); }}><span>{i + 1}</span></button>
            );
          })}
        </div></div>
      </div>
    );
  };
  return (
    <div className="k-cal" ref={caixa} data-certo={fim ? '' : undefined} onKeyDown={tecla} onPointerLeave={() => setSobre('')} role="group" aria-label={t('Calendário', 'Calendar', 'カレンダー')}>
      <div className="k-nav">
        <button type="button" disabled={primeiro} onClick={() => anda(-1)} aria-label={t('Mês anterior', 'Previous month', '前の月')}><Icone n="volta" s={20} /></button>
        <button type="button" onClick={() => anda(1)} aria-label={t('Próximo mês', 'Next month', '次の月')}><Icone n="seta" s={20} /></button>
      </div>
      {Mes(mes)}
      {!um && Mes(new Date(mes.getFullYear(), mes.getMonth() + 1, 1), true)}
    </div>
  );
}

/* ---------- régua de valor ---------- */
export function Regua({ v, set, faixa, min, max }: { v: number; set: (n: number) => void; faixa: [number, number]; min: number; max: number }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [arrasta, setArrasta] = useState(false);
  const pc = (n: number) => `${Math.min(100, Math.max(0, ((n - min) / (max - min)) * 100))}%`;
  const mover = (x: number) => { const r = trilho.current!.getBoundingClientRect(); set(Math.round((min + Math.min(1, Math.max(0, (x - r.left) / r.width)) * (max - min)) / 100) * 100); };
  return (
    <div className="g-regua" ref={trilho} data-arrasta={arrasta ? '' : undefined} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); mover(e.clientX); }} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) { setArrasta(true); mover(e.clientX); } }} onLostPointerCapture={() => setArrasta(false)}>
      <i className="g-faixa" style={{ left: pc(faixa[0]), right: `calc(100% - ${pc(faixa[1])})` }} />
      <div className="g-pino" role="slider" tabIndex={0} aria-label="Valor da proposta" aria-valuemin={min} aria-valuemax={max} aria-valuenow={v} style={{ '--p': parseFloat(pc(v)) } as React.CSSProperties}
        onKeyDown={(k) => { const d = { ArrowRight: 100, ArrowUp: 100, ArrowLeft: -100, ArrowDown: -100, PageUp: 1000, PageDown: -1000 }[k.key]; if (d) { k.preventDefault(); set(Math.min(max, Math.max(min, v + d))); } }} />
    </div>
  );
}

/* ---------- blocos de conteúdo ---------- */
export const Linhas = ({ l }: { l: [string, React.ReactNode][] }) => <dl className="d-linhas">{l.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
export const Recado = ({ t, children, de }: { t?: string; children: React.ReactNode; de?: boolean }) => <div className={`d-recado${de ? ' d-fala' : ''}`}>{de && <Sigla s={40} />}<div>{t && <b>{t}</b>}<div>{children}</div></div></div>;
// Atalho entre os dois lados: só existe na versão de teste.
export const Outro = ({ texto, href, botao = 'Ver o lado do Johnny' }: { texto: string; href: string; botao?: string }) => <div className="d-troca"><small>Só na versão de teste</small><p>{texto}</p><Botao tipo="linha" href={href}>{botao}</Botao></div>;
export const Carregando = () => <div className="d-espera" aria-busy="true" />;

export function Topo({ titulo, sair, onSair, href, nome }: { titulo: string; sair?: string; onSair?: () => void; href?: string; nome?: React.ReactNode }) {
  return (
    <div className="d-top">
      <span className="d-logo"><Sigla s={38} /><b>{titulo}</b></span>
      {nome}
      {sair && (href ? <Link className="d-sair" href={href} aria-label={sair}><Icone n="fecha" s={22} /></Link> : <button type="button" className="d-sair" onClick={onSair} aria-label={sair}><Icone n="volta" s={22} /></button>)}
    </div>
  );
}

// Pagamento de mentira: nenhum campo de cartão, nenhum valor cobrado.
export function Pagar({ valor, onPago }: { valor: string; onPago: () => void }) {
  const { t } = useT();
  const [m, setM] = useState('pix');
  return (
    <div className="d-pagar">
      <Trilho v={m} set={setM} ops={[{ k: 'pix', l: ['Pix', 'Pix', 'Pix'] }, { k: 'cartao', l: ['Cartão', 'Card', 'カード'] }]} />
      <div className="d-pix">
        <div className="d-qr" key={m} data-m={m} aria-hidden="true">{m === 'pix' ? Array.from({ length: 121 }, (_, i) => <i key={i} data-on={(i * i * 31 + i * 17 + 5) % 97 < 46 ? '' : undefined} style={{ '--i': (i % 11) + Math.floor(i / 11) } as React.CSSProperties} />) : <span><Icone n="cartao" s={54} /></span>}<b>{t('TESTE', 'TEST', 'テスト')}</b></div>
        <div><strong>{valor}</strong><p>{m === 'pix' ? t('Aqui aparece o código Pix de verdade. Nesta versão ele é só um desenho.', 'The real Pix code appears here. In this version it is only a drawing.', 'ここに本物のPixコードが表示されます。このテスト版では見本の画像です。') : t('Aqui abre a página segura do banco. Nesta versão não há nada para digitar.', 'The bank’s secure page opens here. In this version there is nothing to type.', 'ここで銀行の安全なページが開きます。このテスト版では入力は不要です。')}</p></div>
      </div>
      <Botao ic="ok" onClick={onPago}>{t('Simular o pagamento', 'Simulate the payment', '支払いを試す')}</Botao>
    </div>
  );
}
