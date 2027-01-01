'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { assinar, estado, Estado, Op, Txt, tx } from '@/demo/store';

const nada = () => null;
export const useEstado = (): Estado | null => useSyncExternalStore<Estado | null>(assinar, estado, nada);
export function useT() {
  const { language: escolhida } = useLanguage();
  // O lado do Johnny fica sempre em português, mesmo com o site em outro idioma.
  const fixo = /^\/(painel|teste|apresentar)/.test(usePathname());
  const language = fixo ? 'PT' : escolhida;
  return { l: language as typeof escolhida, t: (pt: string, en: string, jp: string) => tx([pt, en, jp], language), x: (v: Txt) => tx(v, language) };
}

// Endereço depois do # (serve para o botão voltar do celular funcionar).
const ouvirHash = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); };
export const useHash = () => useSyncExternalStore(ouvirHash, () => window.location.hash.slice(1) || '/', () => '');
export const ir = (h: string) => { window.location.hash = h; window.scrollTo(0, 0); };

export const Check = ({ s = 22 }: { s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

export function Topo({ titulo, acao, onAcao, href }: { titulo: string; acao?: string; onAcao?: () => void; href?: string }) {
  return (
    <div className="d-top">
      <span className="logo"><i><em>JI</em></i><b>{titulo}</b></span>
      {acao && (href ? <Link className="d-sair" href={href}>{acao}</Link> : <button type="button" className="d-sair" onClick={onAcao}>{acao}</button>)}
    </div>
  );
}
export function Tela({ tag, titulo, texto, children, pe }: { tag?: string; titulo: string; texto?: string; children?: React.ReactNode; pe?: React.ReactNode }) {
  return (
    <div className="d-tela">
      {tag && <div className="tag">{tag}</div>}
      <h1 className="d-h1">{titulo}</h1>
      {texto && <p className="d-sub">{texto}</p>}
      {children}
      {pe && <div className="d-pe">{pe}</div>}
    </div>
  );
}
export const Passos = ({ n, de }: { n: number; de: number }) => <div className="d-passos" role="progressbar" aria-valuenow={n} aria-valuemin={1} aria-valuemax={de}>{Array.from({ length: de }, (_, i) => <i key={i} data-on={i < n ? '' : undefined} />)}</div>;

export function Bt({ children, onClick, fraco, off, href }: { children: React.ReactNode; onClick?: () => void; fraco?: boolean; off?: boolean; href?: string }) {
  const c = `d-bt${fraco ? ' d-fraco' : ''}`;
  return href ? <Link className={c} href={href}>{children}</Link> : <button type="button" className={c} onClick={onClick} disabled={off}>{children}</button>;
}
export function Campo({ nome, children, dica }: { nome: string; children: React.ReactNode; dica?: string }) {
  return <label className="d-campo"><span>{nome}</span>{children}{dica && <small>{dica}</small>}</label>;
}
export function Grupo({ nome, children }: { nome: string; children: React.ReactNode }) {
  return <fieldset className="d-campo"><legend>{nome}</legend>{children}</fieldset>;
}
export function Chips({ ops, v, set, varios }: { ops: Op[]; v: string[]; set: (v: string[]) => void; varios?: boolean }) {
  const { x } = useT();
  return (
    <div className="d-chips">
      {ops.map((o) => {
        const on = v.includes(o.k);
        return <button key={o.k} type="button" aria-pressed={on} onClick={() => set(varios ? (on ? v.filter((k) => k !== o.k) : [...v, o.k]) : [o.k])}>{x(o.l)}</button>;
      })}
    </div>
  );
}
export function Cartoes({ ops, v, set }: { ops: Op[]; v: string; set: (k: string) => void }) {
  const { x } = useT();
  return (
    <div className="d-cartoes">
      {ops.map((o) => (
        <button key={o.k} type="button" aria-pressed={v === o.k} onClick={() => set(o.k)}><i /><span><b>{x(o.l)}</b>{o.s && <small>{x(o.s)}</small>}</span></button>
      ))}
    </div>
  );
}
export const Linhas = ({ l }: { l: [string, React.ReactNode][] }) => <dl className="d-linhas">{l.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
export const Caixa = ({ t, children, verde }: { t?: string; children: React.ReactNode; verde?: boolean }) => <div className={`d-caixa${verde ? ' d-verde' : ''}`}>{t && <b>{t}</b>}<div>{children}</div></div>;
export const Feito = () => <div className="d-feito"><Check s={28} /></div>;

// Pagamento de mentira: nenhum campo de cartão, nenhum valor cobrado.
export function Pagar({ valor, rotulo, onPago, extra }: { valor: string; rotulo: string; onPago: () => void; extra?: React.ReactNode }) {
  const { t } = useT();
  const [m, setM] = React.useState('pix');
  const [aberto, setAberto] = React.useState(false);
  if (!aberto) return (
    <>
      <Cartoes v={m} set={setM} ops={[
        { k: 'pix', l: ['Pix', 'Pix', 'Pix'], s: ['Confirma na hora', 'Confirmed instantly', 'すぐに確認されます'] },
        { k: 'cartao', l: ['Cartão', 'Card', 'カード'], s: ['Parcelas conforme o banco', 'Instalments depend on the bank', '分割払いは銀行によります'] },
      ]} />
      {extra}
      <div className="d-pe"><Bt onClick={() => setAberto(true)}>{rotulo}</Bt></div>
    </>
  );
  return (
    <>
      <div className="d-pix">
        {m === 'pix' ? <div className="d-qr" aria-hidden="true">{Array.from({ length: 121 }, (_, i) => <i key={i} data-on={(i * i * 31 + i * 17 + 5) % 97 < 46 ? '' : undefined} />)}<b>{t('TESTE', 'TEST', 'テスト')}</b></div> : null}
        <strong>{valor}</strong>
        <p>{m === 'pix' ? t('Aqui aparece o código Pix de verdade. Nesta versão ele é só um desenho.', 'The real Pix code appears here. In this version it is only a drawing.', 'ここに本物のPixコードが表示されます。このテスト版では見本の画像です。') : t('Aqui abre a página segura do banco para digitar o cartão. Nesta versão não há nada para digitar.', 'The bank’s secure page opens here for the card details. In this version there is nothing to type.', 'ここで銀行の安全なページが開き、カード情報を入力します。このテスト版では入力は不要です。')}</p>
      </div>
      <div className="d-pe"><Bt onClick={onPago}>{t('Simular pagamento', 'Simulate payment', '支払いを試す')}</Bt><Bt fraco onClick={() => setAberto(false)}>{t('Voltar', 'Back', '戻る')}</Bt></div>
    </>
  );
}

export const Carregando = () => <div className="d-tela" aria-busy="true" style={{ minHeight: '60vh' }} />;
