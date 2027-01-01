'use client';

import React, { useState } from 'react';
import { MES_EN, mudar, Op, rs, tx, Txt } from '@/demo/store';
import { Bt, Caixa, Campo, Carregando, Chips, Feito, Grupo, Linhas, Pagar, Passos, Tela, Topo, useEstado, useT } from '@/demo/ui';

const PARA: Op[] = [{ k: 'turne', l: ['Trabalho em turnê', 'Work on tour', 'ツアーでの仕事'] }, { k: 'clube', l: ['Clube ou seleção', 'Club or national team', 'クラブ・代表チーム'] }, { k: 'pais', l: ['Mudança de país', 'Moving abroad', '海外移住'] }, { k: 'outro', l: ['Outro', 'Other', 'その他'] }];
const NIVEL: Op[] = [{ k: 'zero', l: ['Zero', 'Beginner', '初心者'] }, { k: 'viro', l: ['Me viro', 'I get by', '少し話せる'] }, { k: 'bem', l: ['Falo bem', 'I speak well', 'よく話せる'] }];
const IDI: Op[] = [{ k: 'def', l: ['A definir com o Johnny', 'To be decided with Johnny', 'ジョニーと相談して決める'] }];
const HORA: Op[] = ['9h', '11h', '16h', '18h'].map((h) => ({ k: h, l: [h, h.replace('h', ':00'), h.replace('h', '時')] }));
const SEM: Txt[] = [['dom', 'Sun', '日'], ['seg', 'Mon', '月'], ['ter', 'Tue', '火'], ['qua', 'Wed', '水'], ['qui', 'Thu', '木'], ['sex', 'Fri', '金'], ['sáb', 'Sat', '土']];
// Próximos três dias úteis a partir de depois de amanhã.
const dias = (): Op[] => {
  const r: Op[] = [];
  for (let i = 2; r.length < 3; i++) {
    const d = new Date(Date.now() + i * 864e5), s = d.getDay();
    if (s === 0 || s === 6) continue;
    const n = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    r.push({ k: `${SEM[s][0]}, ${n}`, l: [`${SEM[s][0]}, ${n}`, `${SEM[s][1]}, ${d.getDate()} ${MES_EN[d.getMonth()]}`, `${d.getMonth() + 1}月${d.getDate()}日（${SEM[s][2]}）`] });
  }
  return r;
};

export default function Marcar() {
  const e = useEstado();
  const { t, l } = useT();
  const [n, setN] = useState(1);
  const [ops] = useState(dias);
  const [f, setF] = useState({ idioma: 'def', para: 'turne', nivel: 'viro', quando: '', nome: '', indicacao: '', dia: '', hora: '16h' });
  const set = (x: Partial<typeof f>) => setF((a) => ({ ...a, ...x }));
  const passo = (m: number) => { setN(m); window.scrollTo(0, 0); };
  if (!e) return <div className="d-app"><Topo titulo="Johnny Ishibashi" /><Carregando /></div>;
  const dia = f.dia || ops[1].k;
  const quando = `${tx(ops.find((o) => o.k === dia)!.l, l)}, ${tx(HORA.find((h) => h.k === f.hora)!.l, l)}`;
  const pago = () => {
    const a = { ...f, dia, id: 'a' + Date.now().toString(36), criado: Date.now(), valor: e.conversa, para: PARA.find((o) => o.k === f.para)!.l[0], nivel: NIVEL.find((o) => o.k === f.nivel)!.l[0], nome: f.nome || 'Aluno de teste' };
    mudar((s) => ({ ...s, aulas: [a, ...s.aulas] }));
    passo(4);
  };
  return (
    <div className="d-app">
      <Topo titulo="Johnny Ishibashi" acao={t('Fechar', 'Close', '閉じる')} href="/aulas" />
      {n < 4 && <Passos n={n} de={3} />}
      {n === 1 && (
        <Tela tag={t('Aulas', 'Lessons', 'レッスン')} titulo={t('Conte o seu caso.', 'Tell us your case.', 'ご状況をお聞かせください')} pe={<Bt onClick={() => passo(2)}>{t('Continuar', 'Continue', '次へ')}</Bt>}>
          <Grupo nome={t('Idioma', 'Language', '言語')}><Chips ops={IDI} v={[f.idioma]} set={(v) => set({ idioma: v[0] })} /></Grupo>
          <Grupo nome={t('Para quê?', 'What for?', '目的')}><Chips ops={PARA} v={[f.para]} set={(v) => set({ para: v[0] })} /></Grupo>
          <Grupo nome={t('Seu nível hoje', 'Your level today', '現在のレベル')}><Chips ops={NIVEL} v={[f.nivel]} set={(v) => set({ nivel: v[0] })} /></Grupo>
          <Campo nome={t('Tem data para usar o idioma?', 'Do you have a date to use it?', '使う時期は決まっていますか')}><input value={f.quando} onChange={(x) => set({ quando: x.target.value })} placeholder={t('Ex.: turnê em agosto', 'E.g. tour in August', '例：8月のツアー')} /></Campo>
          <Campo nome={t('Seu nome (pode ser inventado)', 'Your name (can be made up)', 'お名前（架空で可）')}><input autoComplete="off" value={f.nome} onChange={(x) => set({ nome: x.target.value })} /></Campo>
          <Campo nome={t('Quem indicou?', 'Who recommended him?', 'ご紹介者')}><input autoComplete="off" value={f.indicacao} onChange={(x) => set({ indicacao: x.target.value })} /></Campo>
        </Tela>
      )}
      {n === 2 && (
        <Tela tag={t('Diagnóstico', 'Assessment', '診断')} titulo={t('Escolha um horário.', 'Choose a time.', '日時を選んでください')} texto={t('Só aparecem os horários que o Johnny liberou.', 'Only the times Johnny has opened are shown.', 'ジョニーが対応可能な日時のみ表示されます。')} pe={<><Bt onClick={() => passo(3)}>{t('Continuar', 'Continue', '次へ')}</Bt><Bt fraco onClick={() => passo(1)}>{t('Voltar', 'Back', '戻る')}</Bt></>}>
          <Grupo nome={t('Dia', 'Day', '日')}><Chips ops={ops} v={[dia]} set={(v) => set({ dia: v[0] })} /></Grupo>
          <Grupo nome={t('Hora', 'Time', '時間')}><Chips ops={HORA} v={[f.hora]} set={(v) => set({ hora: v[0] })} /></Grupo>
          <Caixa t={t('Conversa individual, por vídeo', 'One-to-one, by video', 'ビデオによる個別面談')}>{t('Duração definida pelo Johnny.', 'Johnny sets the duration.', '時間はジョニーが決めます。')}</Caixa>
        </Tela>
      )}
      {n === 3 && (
        <Tela tag={t('Diagnóstico', 'Assessment', '診断')} titulo={t('Confirme e pague.', 'Confirm and pay.', '確認とお支払い')}>
          <Linhas l={[[t('Quando', 'When', '日時'), quando], [t('Formato', 'Format', '形式'), t('Por vídeo', 'By video', 'ビデオ')], [t('Valor', 'Price', '料金'), rs(e.conversa)]]} />
          <Pagar valor={rs(e.conversa)} rotulo={t('Pagar diagnóstico', 'Pay for the assessment', '診断料を支払う')} onPago={pago} extra={<p className="d-nota">{t('Você pode desistir em até 7 dias depois da compra e receber de volta, conforme a lei. Valor de exemplo.', 'You can cancel within 7 days of purchase and get a refund, as the law provides. Sample price.', '購入後7日以内であれば、法律に基づきキャンセル・返金が可能です。金額は見本です。')}</p>} />
        </Tela>
      )}
      {n === 4 && (
        <Tela tag={t('Confirmado', 'Confirmed', '確定')} titulo={`${t('Até', 'See you', 'ご予約')}: ${quando}.`} texto={t('Na versão final, o link da conversa e um lembrete chegam por e-mail e WhatsApp.', 'In the final version, the call link and a reminder arrive by email and WhatsApp.', '正式版では、通話リンクとリマインダーがメールとWhatsAppで届きます。')}>
          <Feito />
          <Caixa t={t('Para aproveitar melhor', 'To get the most out of it', 'より有意義にするために')}>{t('Traga um exemplo real do que você precisa falar ou entender.', 'Bring a real example of what you need to say or understand.', '実際に話したい、または理解したい内容の例をご用意ください。')}</Caixa>
          <div className="d-troca"><span>O Johnny já vê esta conversa na agenda dele.</span><Bt href="/painel#/aulas">Ver o lado do Johnny</Bt></div>
        </Tela>
      )}
    </div>
  );
}
