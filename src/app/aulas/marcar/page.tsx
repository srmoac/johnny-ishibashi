'use client';

// Marcar a conversa de diagnóstico: dia, caso e pagamento na mesma página.
import React, { useRef, useState } from 'react';
import { MES_EN, mudar, Op, rs, tx } from '@/demo/store';
import { Botao, Calendario, Campo, Carregando, diaLongo, Erro, Grupo, Linhas, Marcas, Outro, Pagar, Recado, rolarAte, Topo, Trilho, useEstado, useT } from '@/demo/ui';
import { Abre, Blocos, Numero } from '@/marca/Marca';

const PARA: Op[] = [{ k: 'turne', l: ['Trabalho em turnê', 'Work on tour', 'ツアーでの仕事'] }, { k: 'clube', l: ['Clube ou seleção', 'Club or national team', 'クラブ・代表チーム'] }, { k: 'pais', l: ['Mudança de país', 'Moving abroad', '海外移住'] }, { k: 'outro', l: ['Outro', 'Other', 'その他'] }];
const NIVEL: Op[] = [{ k: 'zero', l: ['Zero', 'Beginner', '初心者'] }, { k: 'viro', l: ['Me viro', 'I get by', '少し話せる'] }, { k: 'bem', l: ['Falo bem', 'I speak well', 'よく話せる'] }];
const HORA: Op[] = ['9h', '11h', '16h', '18h'].map((h) => ({ k: h, l: [h, h.replace('h', ':00'), h.replace('h', '時')] }));
const SEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'], SEM_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// Dias que o Johnny liberou: terças e quintas dos próximos dois meses.
const livre = (s: string) => { const d = new Date(s + 'T12:00'), n = (d.getTime() - Date.now()) / 864e5; return (d.getDay() === 2 || d.getDay() === 4) && n > 1 && n < 60; };
const curto = (s: string) => { const d = new Date(s + 'T12:00'); return `${SEM[d.getDay()]}, ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`; };

export default function Marcar() {
  const e = useEstado();
  const { t, l } = useT();
  const [f, setF] = useState({ para: 'turne', nivel: 'viro', quando: '', nome: '', indicacao: '', hora: '16h' });
  const [dia, setDia] = useState('');
  const [er, setEr] = useState<{ dia?: string; nome?: string }>({});
  const [pagar, setPagar] = useState(false);
  const [feito, setFeito] = useState(false);
  const fim = useRef<HTMLDivElement>(null), cal = useRef<HTMLDivElement>(null);
  const set = (x: Partial<typeof f>) => { setF((a) => ({ ...a, ...x })); setEr({}); };
  if (!e) return <div className="p-app"><Topo titulo="Johnny Ishibashi" /><Carregando /></div>;
  const d = dia ? new Date(dia + 'T12:00') : null;
  const quando = d ? `${l === 'PT' ? curto(dia) : l === 'EN' ? `${SEM_EN[d.getDay()]}, ${d.getDate()} ${MES_EN[d.getMonth()]}` : diaLongo(dia, 'JP')}, ${tx(HORA.find((h) => h.k === f.hora)!.l, l)}` : '';
  const seguir = () => {
    const r = { dia: dia ? undefined : t('Escolha um dos dias em verde.', 'Choose one of the green days.', '緑色の日から選んでください。'), nome: f.nome.trim() ? undefined : t('Escreva o seu nome.', 'Write your name.', 'お名前を入力してください。') };
    setEr(r);
    if (r.dia) { rolarAte(cal.current); return; }
    if (r.nome) return;
    setPagar(true);
    window.setTimeout(() => rolarAte(fim.current, 120), 280);
  };
  const pago = () => {
    const a = { ...f, idioma: 'def', dia: curto(dia), id: 'a' + Date.now().toString(36), criado: Date.now(), valor: e.conversa, para: PARA.find((o) => o.k === f.para)!.l[0], nivel: NIVEL.find((o) => o.k === f.nivel)!.l[0] };
    mudar((s) => ({ ...s, aulas: [a, ...s.aulas] }));
    setFeito(true);
    window.setTimeout(() => rolarAte(fim.current, 120), 60);
  };
  return (
    <div className="p-app">
      <Topo titulo="Johnny Ishibashi" sair={t('Fechar', 'Close', '閉じる')} href="/aulas" />
      <div className="p-dupla p-fixa" data-valor="">
        <div className="p-form" inert={feito}>
          <h1 className="d-h1">{t('Marque a primeira conversa.', 'Book the first conversation.', '最初の面談を予約する')}</h1>
          <p className="d-sub">{t('É por vídeo, só você e o Johnny. Dela saem o seu plano e o valor das aulas.', 'By video, just you and Johnny. Your plan and the price of the lessons come out of it.', 'ビデオによる個別面談です。その後、計画と料金をご提案します。')}</p>
          <div className="c-campo" ref={cal} data-erro={er.dia ? '' : undefined}>
            <div className="p-quando"><span className="c-nome">{t('Dia', 'Day', '日')}</span><b key={dia}>{dia && diaLongo(dia, l)}</b></div>
            <small>{t('Os dias em verde estão livres.', 'The green days are free.', '緑色の日が予約可能です。')}</small>
            <Calendario um livre={livre} ini={dia} fim={dia} set={(s) => { setDia(s); setEr({}); }} />
            <Erro m={er.dia} />
          </div>
          <Grupo nome={t('Hora', 'Time', '時間')}><Trilho ops={HORA} v={f.hora} set={(v) => set({ hora: v })} /></Grupo>
          <Grupo nome={t('Para que você precisa do idioma?', 'What do you need the language for?', '言語が必要な目的')}><Marcas ops={PARA} v={[f.para]} set={(v) => set({ para: v[0] })} /></Grupo>
          <Grupo nome={t('Seu nível hoje', 'Your level today', '現在のレベル')}><Trilho ops={NIVEL} v={f.nivel} set={(v) => set({ nivel: v })} /></Grupo>
          <Campo nome={t('Seu nome', 'Your name', 'お名前')} dica={t('Pode ser inventado.', 'It can be made up.', '架空のお名前で構いません。')} v={f.nome} set={(v) => set({ nome: v })} erro={er.nome} />
          <Campo nome={t('Tem data para usar o idioma? (opcional)', 'Do you have a date to use it? (optional)', '使う時期は決まっていますか（任意）')} v={f.quando} set={(v) => set({ quando: v })} />
        </div>
        <div className="p-lado" ref={fim}>
          <aside className="p-ficha">
            <Blocos n="aula" s={56} />
            <p className="p-agora" key={String(feito)}>{feito ? t('Conversa marcada', 'Conversation booked', '予約が確定しました') : t('Conversa de diagnóstico', 'Assessment', '診断の面談')}</p>
            <h2><Numero v={rs(e.conversa)} /></h2>
            <dl><div data-cheia={quando ? '' : undefined}><dt>{t('Quando', 'When', '日時')}</dt><dd><span key={quando}>{quando || '–'}</span></dd></div><div data-cheia=""><dt>{t('Formato', 'Format', '形式')}</dt><dd>{t('Por vídeo', 'By video', 'ビデオ')}</dd></div></dl>
          </aside>
          {!feito ? (
            <div className="p-valor">
              <p>{t('Você pode desistir em até 7 dias depois da compra e receber de volta, como manda a lei. Valor de exemplo.', 'You can cancel within 7 days of purchase and get a refund, as the law provides. Sample price.', '購入後7日以内であれば、法律に基づきキャンセル・返金が可能です。金額は見本です。')}</p>
              <Abre on={!pagar}><div className="p-pe"><Botao onClick={seguir}>{t('Seguir para o pagamento', 'Go to payment', 'お支払いへ進む')}</Botao></div></Abre>
              <Abre on={pagar}><Pagar valor={rs(e.conversa)} onPago={pago} /></Abre>
            </div>
          ) : (
            <div className="p-estado">
              <Linhas l={[[t('Até', 'See you', '日時'), quando], [t('Pago', 'Paid', '支払済'), rs(e.conversa)]]} />
              <Recado t={t('Para aproveitar melhor', 'To get the most out of it', 'より有意義にするために')}>{t('Traga um exemplo real do que você precisa falar ou entender.', 'Bring a real example of what you need to say or understand.', '実際に話したい、または理解したい内容の例をご用意ください。')}</Recado>
              <Outro texto="O Johnny já vê esta conversa na agenda dele." href="/painel#/aulas" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
