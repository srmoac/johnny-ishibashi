'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { criar, exemplo, maisDias, DECIDE, FASES, FLEX, FORMATO, HORAS, IDIOMAS, MATERIAL, QUEM, TIPOS, VERBA, Tipo, Horas, Verba, Op, tx } from '@/demo/store';
import { Bt, Caixa, Campo, Cartoes, Chips, Grupo, Passos, Tela, Topo, useEstado, useT } from '@/demo/ui';

const vazio = () => ({ tipo: 'musical' as Tipo, nome: '', empresa: '', fases: [] as string[], material: [] as string[], ini: '', fim: '', dias: 1, cidade: '', horas: 'h6' as Horas, flex: 'alguns', idiomas: ['pt'] as string[], formato: [] as string[], quem: [] as string[], verba: 'b' as Verba, decide: 'mes', contato: '', email: '', whats: '', indicacao: '' });
const ENTRADA: Op[] = [
  ...TIPOS,
  { k: 'aulas', l: ['Aulas sob medida', 'Tailored lessons', 'オーダーメイドレッスン'], s: ['Começa por um diagnóstico', 'Starts with an assessment', '最初に診断を行います'] },
  { k: 'cliente', l: ['Já sou cliente', 'I am already a client', '以前依頼したことがある'], s: ['Falar direto com o Johnny', 'Talk to Johnny directly', 'ジョニーに直接連絡'] },
];

export default function Pedir() {
  const { t, l } = useT();
  const rota = useRouter();
  const e = useEstado();
  const areas = TIPOS.filter((o) => o.k !== 'outro' && (!e || e.aceita[o.k])).map((o) => tx(o.l, l).toLowerCase()).join(', ');
  const [n, setN] = useState(0);
  const [k, setK] = useState('musical');
  const [f, setF] = useState(vazio);
  const [erro, setErro] = useState('');
  const set = (x: Partial<ReturnType<typeof vazio>>) => { setF((a) => ({ ...a, ...x })); setErro(''); };
  const passo = (m: number) => { setN(m); setErro(''); window.scrollTo(0, 0); };
  const tipo = TIPOS.find((o) => o.k === f.tipo)!;
  const preencher = () => { set(exemplo(f.tipo === 'outro' ? 'musical' : f.tipo)); };

  const comecar = () => {
    if (k === 'aulas') { rota.push('/aulas/marcar'); return; }
    if (k === 'cliente') { passo(9); return; }
    set({ tipo: k as Tipo, fases: [] });
    passo(e && !e.aceita[k as Tipo] ? 8 : 1);
  };
  const falta = t('Falta preencher: ', 'Still missing: ', '未入力：');
  const continuar = () => {
    const e: string[] = [];
    if (n === 1 && !f.nome.trim()) e.push(t('nome do projeto', 'project name', 'プロジェクト名'));
    if (n === 2) {
      if (!f.ini) e.push(t('quando começa', 'start date', '開始日'));
      if (!f.cidade.trim()) e.push(t('cidade', 'city', '都市'));
      if (f.ini && f.fim && f.fim < f.ini) { setErro(t('A data final vem antes da data inicial.', 'The end date is before the start date.', '終了日が開始日より前になっています。')); return; }
    }
    if (n === 3 && f.idiomas.length < 2) { setErro(t('Escolha pelo menos dois idiomas.', 'Choose at least two languages.', '言語を2つ以上選んでください。')); return; }
    if (n === 5 && !f.contato.trim()) e.push(t('seu nome', 'your name', 'お名前'));
    if (e.length) { setErro(falta + e.join(', ') + '.'); return; }
    if (n < 5) { passo(n + 1); return; }
    const fim = f.fim || f.ini;
    const id = criar({ ...f, fim, lang: l });
    rota.push(`/pedido?id=${id}`);
  };
  const mudarData = (x: { ini?: string; fim?: string }) => {
    const a = { ...f, ...x };
    const d = a.ini && a.fim ? Math.round((Date.parse(a.fim) - Date.parse(a.ini)) / 864e5) + 1 : 1;
    set({ ...x, dias: Math.min(60, Math.max(1, d)) });
  };
  const botoes = (
    <>
      {erro && <p className="d-erro" role="alert">{erro}</p>}
      <Bt onClick={continuar}>{n === 5 ? t('Enviar pedido', 'Send request', '送信する') : t('Continuar', 'Continue', '次へ')}</Bt>
      <Bt fraco onClick={() => passo(n - 1)}>{t('Voltar', 'Back', '戻る')}</Bt>
    </>
  );
  const dica = <button type="button" className="d-exemplo" onClick={preencher}>{t('Preencher tudo com um exemplo', 'Fill everything with an example', '例をすべて入力する')}</button>;

  return (
    <div className="d-app">
      <Topo titulo="Johnny Ishibashi" acao={t('Fechar', 'Close', '閉じる')} href="/" />
      {n > 0 && n < 6 && <Passos n={n} de={5} />}

      {n === 0 && (
        <Tela tag={t('Pedir proposta', 'Request a quote', 'お見積もり依頼')} titulo={t('O que você precisa?', 'What do you need?', 'ご用件をお選びください')} texto={t('Leva dois minutos. Você recebe uma faixa de valor antes da proposta.', 'It takes two minutes. You get a price range before the quote.', '所要時間は2分です。お見積もりの前に、料金の目安をお伝えします。')}
          pe={<Bt onClick={comecar}>{t('Continuar', 'Continue', '次へ')}</Bt>}>
          <Cartoes ops={ENTRADA} v={k} set={setK} />
        </Tela>
      )}
      {n === 1 && (
        <Tela tag={tx(tipo.l, l)} titulo={t('Conte sobre o projeto.', 'Tell us about the project.', 'プロジェクトについて')} pe={botoes}>
          {dica}
          <Campo nome={t('Nome do projeto', 'Project name', 'プロジェクト名')}><input value={f.nome} onChange={(e) => set({ nome: e.target.value })} placeholder={t('Ex.: Noite de Estreia', 'E.g. Opening Night', '例：オープニングナイト')} /></Campo>
          <Campo nome={t('Quem está produzindo', 'Who is producing it', '主催・制作')}><input value={f.empresa} onChange={(e) => set({ empresa: e.target.value })} /></Campo>
          {FASES[f.tipo].length > 0 && <Grupo nome={t('O que vai acontecer?', 'What will happen?', '内容')}><Chips varios ops={FASES[f.tipo]} v={f.fases} set={(v) => set({ fases: v })} /></Grupo>}
          <Grupo nome={t('O que já existe para estudar?', 'What material is ready to study?', '事前に確認できる資料')}><Chips varios ops={MATERIAL} v={f.material} set={(v) => set({ material: v[v.length - 1] === 'nada' ? ['nada'] : v.filter((i) => i !== 'nada') })} /></Grupo>
        </Tela>
      )}
      {n === 2 && (
        <Tela tag={t('Quando e onde', 'When and where', '日程と場所')} titulo={t('Quais são as datas?', 'What are the dates?', '日程を教えてください')} pe={botoes}>
          <div className="d-dois">
            <Campo nome={t('Começa', 'Starts', '開始')}><input type="date" min={maisDias(0)} value={f.ini} onChange={(e) => mudarData({ ini: e.target.value })} /></Campo>
            <Campo nome={t('Termina', 'Ends', '終了')}><input type="date" min={f.ini || maisDias(0)} value={f.fim} onChange={(e) => mudarData({ fim: e.target.value })} /></Campo>
          </div>
          <Grupo nome={t('Dias de trabalho', 'Working days', '稼働日数')}>
            <div className="d-conta"><button type="button" aria-label={t('Menos', 'Less', '減らす')} onClick={() => set({ dias: Math.max(1, f.dias - 1) })}>–</button><b>{f.dias}</b><button type="button" aria-label={t('Mais', 'More', '増やす')} onClick={() => set({ dias: Math.min(60, f.dias + 1) })}>+</button></div>
          </Grupo>
          <Campo nome={t('Cidade', 'City', '都市')}><input value={f.cidade} onChange={(e) => set({ cidade: e.target.value })} placeholder="São Paulo, SP" /></Campo>
          <Grupo nome={t('Horas por dia', 'Hours per day', '1日の時間')}><Chips ops={HORAS} v={[f.horas]} set={(v) => set({ horas: v[0] as Horas })} /></Grupo>
          <Grupo nome={t('As datas podem mudar?', 'Can the dates change?', '日程の変更は可能ですか')}><Chips ops={FLEX} v={[f.flex]} set={(v) => set({ flex: v[0] })} /></Grupo>
        </Tela>
      )}
      {n === 3 && (
        <Tela tag={t('Idiomas', 'Languages', '言語')} titulo={t('Entre quais idiomas?', 'Between which languages?', '対応言語を選んでください')} pe={botoes}>
          <Grupo nome={t('Idiomas', 'Languages', '言語')}><Chips varios ops={IDIOMAS} v={f.idiomas} set={(v) => set({ idiomas: v })} /></Grupo>
          <Grupo nome={t('Formato', 'Format', '通訳形式')}><Chips varios ops={FORMATO} v={f.formato} set={(v) => set({ formato: v[v.length - 1] === 'ns' ? ['ns'] : v.filter((i) => i !== 'ns') })} /></Grupo>
          <Caixa t={t('Qual a diferença?', 'What is the difference?', '違いは？')}>{t('Na simultânea, o intérprete fala junto. Na consecutiva, fala depois, em trechos.', 'In simultaneous, the interpreter speaks at the same time. In consecutive, after each passage.', '同時通訳は話者と同時に、逐次通訳は区切りごとに後から訳します。')}</Caixa>
          <Grupo nome={t('Quem vai falar?', 'Who will speak?', '話す人')}><Chips varios ops={QUEM} v={f.quem} set={(v) => set({ quem: v })} /></Grupo>
        </Tela>
      )}
      {n === 4 && (
        <Tela tag={t('Investimento', 'Budget', 'ご予算')} titulo={t('Qual faixa cabe no projeto?', 'Which range fits the project?', 'ご予算の範囲を選んでください')} texto={t('Ajuda o Johnny a dizer logo se dá para fazer. Não é compromisso.', 'It helps Johnny tell you quickly if it is possible. No commitment.', '対応可能かどうかを早くお答えするためです。確約ではありません。')} pe={botoes}>
          <Cartoes ops={VERBA} v={f.verba} set={(v) => set({ verba: v as Verba })} />
          <Grupo nome={t('Quando vocês decidem?', 'When will you decide?', 'いつ決定しますか')}><Chips ops={DECIDE} v={[f.decide]} set={(v) => set({ decide: v[0] })} /></Grupo>
        </Tela>
      )}
      {n === 5 && (
        <Tela tag={t('Contato', 'Contact', '連絡先')} titulo={t('Para quem ele responde?', 'Who should he reply to?', 'ご連絡先')} pe={botoes}>
          <Caixa>{t('Versão de teste: use um nome inventado. Nada sai deste aparelho.', 'Test version: use a made-up name. Nothing leaves this device.', 'テスト版です。架空の名前をお使いください。情報はこの端末から送信されません。')}</Caixa>
          <Campo nome={t('Seu nome', 'Your name', 'お名前')}><input autoComplete="off" value={f.contato} onChange={(e) => set({ contato: e.target.value })} placeholder="Carla Menezes" /></Campo>
          <Campo nome="E-mail"><input autoComplete="off" inputMode="email" value={f.email} onChange={(e) => set({ email: e.target.value })} placeholder="carla@exemplo.com" /></Campo>
          <Campo nome="WhatsApp"><input autoComplete="off" inputMode="tel" value={f.whats} onChange={(e) => set({ whats: e.target.value })} placeholder="(11) 90000-0000" /></Campo>
          <Campo nome={t('Quem indicou o Johnny?', 'Who recommended Johnny?', 'ご紹介者')}><input autoComplete="off" value={f.indicacao} onChange={(e) => set({ indicacao: e.target.value })} /></Campo>
        </Tela>
      )}
      {n === 8 && (
        <Tela tag={tx(tipo.l, l)} titulo={t('Este não é o foco do Johnny hoje.', 'This is not Johnny’s focus today.', '現在、対応分野外となっております')} texto={t(`Obrigado por lembrar dele. Hoje ele atende: ${areas}. Se o seu evento for de uma dessas áreas, é só voltar e escolher.`, `Thank you for thinking of him. Today he covers: ${areas}. If your event is in one of these areas, just go back and choose it.`, `お問い合わせありがとうございます。現在の対応分野：${areas}。該当する場合は、戻ってお選びください。`)}
          pe={<><Bt onClick={() => passo(0)}>{t('Voltar e escolher', 'Go back and choose', '戻って選ぶ')}</Bt><Bt fraco href="/inventario">{t('Ver trabalhos', 'See his work', '実績を見る')}</Bt></>}>
          <Caixa verde t={t('O que aconteceu aqui', 'What happened here', 'ここで起きたこと')}>{t('O site recusou com educação, sem incomodar o Johnny. Ele escolhe quais áreas aceita.', 'The site politely declined without bothering Johnny. He chooses which areas he accepts.', 'サイトが丁寧にお断りし、ジョニーの手間を省きました。受け付ける分野は本人が選べます。')}</Caixa>
        </Tela>
      )}
      {n === 9 && (
        <Tela tag={t('Já sou cliente', 'Existing client', '既存のお客様')} titulo={t('Fale direto com ele.', 'Talk to him directly.', '直接ご連絡ください')} texto={t('Cliente antigo não preenche formulário. O WhatsApp do Johnny abre com esta mensagem:', 'Existing clients skip the form. Johnny’s WhatsApp opens with this message:', '既存のお客様はフォーム不要です。次のメッセージでWhatsAppが開きます：')}
          pe={<Bt fraco onClick={() => passo(0)}>{t('Voltar', 'Back', '戻る')}</Bt>}>
          <Caixa>{t('“Olá, Johnny. Já trabalhamos juntos e tenho um novo projeto. Podemos conversar?”', '“Hi Johnny. We have worked together before and I have a new project. Can we talk?”', '「ジョニーさん、こんにちは。以前お世話になりました。新しい案件のご相談があります。」')}</Caixa>
          <p className="d-nota">{t('Na versão de teste o WhatsApp não abre.', 'WhatsApp does not open in the test version.', 'テスト版ではWhatsAppは開きません。')}</p>
        </Tela>
      )}
    </div>
  );
}
