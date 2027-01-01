'use client';

// Pedido em uma página só: três blocos que se fecham em resumo, e o valor aparece no fim.
import React, { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cidadeL, criar, DECIDE, dinheiro, exemplo, faixaTxt, FASES, FLEX, FORMATO, HORAS, Horas, IDIOMAS, nomes, NSEI, Op, periodoL, QUEM, sugerir, temEstudo, Tipo, TIPOS, tx, VERBA, Verba, Pedido } from '@/demo/store';
import { distancia, Lugar } from '@/demo/lugar';
import { acompanhar, Botao, calmo, Calendario, Campo, Cidade, Contador, diaLongo, Erro, Grupo, Marcas, Topo, Trilho, useEstado, useT } from '@/demo/ui';
import Ficha from '@/demo/Ficha';
import { Abre, Blocos, Icone, NomeBloco, Numero } from '@/marca/Marca';

const vazio = () => ({ tipo: '' as Tipo, nome: '', empresa: '', fases: [] as string[], material: [] as string[], ini: '', fim: '', dias: 1, cidade: '', lugar: undefined as Lugar | undefined, horas: '' as Horas, flex: '', idiomas: ['pt'] as string[], formato: [] as string[], quem: [] as string[], verba: '' as Verba, decide: '', contato: '', email: '', whats: '', indicou: '', indicacao: '' });
type F = ReturnType<typeof vazio>;
type Erros = Record<string, string>;
// "Não sei" não convive com outra resposta.
const soNs = (v: string[]) => (v[v.length - 1] === 'ns' ? ['ns'] : v.filter((i) => i !== 'ns'));
const comNs = (o?: Op[]) => (o ? [...o, NSEI] : []);
const SN: Op[] = [{ k: 'sim', l: ['Sim', 'Yes', 'はい'] }, { k: 'nao', l: ['Não', 'No', 'いいえ'] }];
const SIMNAO: Op[] = [{ k: 'sim', l: ['Tem', 'Yes', 'ある'] }, { k: 'nao', l: ['Ainda não', 'Not yet', 'まだない'] }];

export default function Pedir() {
  const { t, l } = useT();
  const rota = useRouter();
  const e = useEstado();
  const [n, setN] = useState(0);
  const [f, setF] = useState<F>(vazio);
  const [er, setEr] = useState<Erros>({});
  const [nao, setNao] = useState(false);
  const [fim, setFim] = useState(false);
  const blocos = useRef<(HTMLElement | null)[]>([]);
  const anda = useRef(false);
  const set = (x: Partial<F>) => { setF((a) => ({ ...a, ...x })); setEr((a) => { const r = { ...a }; for (const c of Object.keys(x)) delete r[c === 'ini' ? 'datas' : c]; return r; }); };
  const abrir = (m: number) => { anda.current = true; setEr({}); setNao(false); setN(m); };
  // O bloco aberto desliza até o topo no mesmo movimento em que os outros fecham.
  useLayoutEffect(() => {
    if (!anda.current) return;
    anda.current = false;
    acompanhar(blocos.current[n], n === 3 ? 96 : 76);
  }, [n]);

  // Tudo é obrigatório: [campo, nome curto, respondido, o que falta].
  const uma = t('Escolha uma opção.', 'Choose an option.', '選択してください。');
  const mais1 = t('Escolha pelo menos uma.', 'Choose at least one.', '1つ以上選んでください。');
  const campos: [string, string, unknown, string][][] = [
    [
      ['tipo', t('tipo de evento', 'type of event', 'イベントの種類'), f.tipo, t('Escolha o tipo de evento.', 'Choose the type of event.', 'イベントの種類を選んでください。')],
      ['fases', t('o que vai acontecer', 'what will happen', '内容'), !f.tipo || f.fases.length, mais1],
      ['quem', t('quem vai falar', 'who will speak', '話す人'), f.quem.length, mais1],
      ['nome', t('nome do projeto', 'project name', 'プロジェクト名'), f.nome.trim(), t('Escreva o nome do projeto.', 'Write the project name.', 'プロジェクト名を入力してください。')],
      ['empresa', t('quem está produzindo', 'who is producing it', '主催・制作'), f.empresa.trim(), t('Escreva quem produz. Pode ser o seu nome.', 'Write who produces it. It can be your name.', '主催者名を入力してください。個人名でも構いません。')],
      ['material', t('roteiro ou letras', 'script or lyrics', '台本や歌詞'), f.material.length, uma],
    ],
    [
      ['datas', t('datas', 'dates', '日程'), f.ini, t('Toque no primeiro e no último dia.', 'Tap the first and the last day.', '最初の日と最後の日を選んでください。')],
      ['flex', t('se as datas podem mudar', 'whether the dates can change', '日程変更の可否'), f.flex, uma],
      ['cidade', t('cidade', 'city', '都市'), f.cidade.trim(), t('Diga em que cidade é.', 'Tell us the city.', '都市を入力してください。')],
      ['horas', t('horas por dia', 'hours per day', '1日の時間'), f.horas, uma],
    ],
    [
      ['idiomas', t('idiomas', 'languages', '言語'), f.idiomas.length > 1, t('Escolha pelo menos dois idiomas.', 'Choose at least two languages.', '言語を2つ以上選んでください。')],
      ['formato', t('formato', 'format', '通訳形式'), f.formato.length, mais1],
      ['verba', t('orçamento', 'budget', 'ご予算'), f.verba, uma],
      ['decide', t('quando vocês decidem', 'when you will decide', '決定時期'), f.decide, uma],
      ['indicou', t('indicação', 'recommendation', 'ご紹介'), f.indicou, uma],
      ['indicacao', t('quem indicou', 'who recommended him', 'ご紹介者'), f.indicou !== 'sim' || f.indicacao.trim(), t('Escreva quem indicou.', 'Write who recommended him.', 'ご紹介者を入力してください。')],
      ['contato', t('seu nome', 'your name', 'お名前'), f.contato.trim(), t('Escreva o seu nome.', 'Write your name.', 'お名前を入力してください。')],
      ['email', 'e-mail', /^\S+@\S+\.\S+$/.test(f.email.trim()), t('Confira o e-mail. Ex.: nome@exemplo.com', 'Check the email. E.g. name@example.com', 'メールアドレスをご確認ください。例：name@example.com')],
      ['whats', 'WhatsApp', f.whats.replace(/\D/g, '').length >= 8, t('Escreva o número com o DDD.', 'Write the number with the area code.', '市外局番から電話番号を入力してください。')],
    ],
  ];
  // Leva até o campo que falta e já deixa o dedo ou o teclado nele.
  const levar = (k: string) => {
    const c = blocos.current[n]?.querySelector<HTMLElement>(`[data-k="${k}"]`);
    acompanhar(c ?? null, 96);
    window.setTimeout(() => c?.querySelector<HTMLElement>('input, button:not(:disabled)')?.focus({ preventScroll: true }), calmo() ? 0 : 420);
  };
  const seguir = () => {
    const m = campos.slice(0, n + 1).findIndex((b) => b.some((c) => !c[2]));
    if (m >= 0) {
      const falta = campos[m].filter((c) => !c[2]);
      if (m !== n) abrir(m);
      setEr(Object.fromEntries(falta.map((c) => [c[0], c[3]])));
      if (m === n) levar(falta[0][0]);
      return;
    }
    if (n === 1 && !f.fim) setF((a) => ({ ...a, fim: a.ini }));
    abrir(n + 1);
  };
  const faltam = (campos[n] ?? []).filter((c) => er[c[0]]);
  const datas = (ini: string, ate: string) => set({ ini, fim: ate, dias: ini && ate ? Math.min(60, Math.round((Date.parse(ate) - Date.parse(ini)) / 864e5) + 1) : 1 });
  const preencher = () => { set({ ...exemplo(!f.tipo || f.tipo === 'outro' ? 'musical' : f.tipo), indicou: 'sim' }); abrir(2); };

  const aceita = !e || !f.tipo || e.aceita[f.tipo];
  const comValor = e?.faixaNaHora !== false;
  const total = f.ini && f.fim ? Math.round((Date.parse(f.fim) - Date.parse(f.ini)) / 864e5) + 1 : 1;
  const s = e && n === 3 ? sugerir(e, f) : null;
  const mostra = !!(e?.faixaNaHora && s?.certa);
  const estudo = temEstudo(f as unknown as Pedido) ? e?.estudo ?? 0 : 0;
  const pedido = { ...f, indicacao: f.indicou === 'nao' ? 'Ninguém' : f.indicacao };
  const mandar = () => { const id = criar({ ...pedido, fim: f.fim || f.ini, lang: l, faixa: mostra ? s!.faixa : undefined, estudo }); rota.push(`/pedido?id=${id}`); };
  const quando = f.ini ? (f.fim && f.fim !== f.ini ? `${diaLongo(f.ini, l)} – ${diaLongo(f.fim, l)}` : diaLongo(f.ini, l)) : '';
  const resumo = [
    [f.tipo && nomes(TIPOS, [f.tipo], l), f.nome].filter(Boolean).join(' · '),
    [f.ini && periodoL(f, l), cidadeL(f, l), f.horas && f.horas !== 'ns' && nomes(HORAS, [f.horas], l)].filter(Boolean).join(' · '),
    [nomes(IDIOMAS, f.idiomas, l), f.contato].filter(Boolean).join(' · '),
  ];
  const titulos = [t('O evento', 'The event', 'イベント'), t('Quando e onde', 'When and where', '日程と場所'), t('Idiomas e contato', 'Languages and contact', '言語と連絡先')];

  const Bloco = (i: number, corpo: React.ReactNode, botao: string) => (
    <section key={i} className="p-bloco" data-e={n === i ? 'aberto' : n > i ? 'feito' : 'depois'} ref={(el) => { blocos.current[i] = el; }}>
      <button type="button" className="p-cab" onClick={() => abrir(i)} disabled={n < i} aria-expanded={n === i}>
        <i className="p-pedra"><em>{i + 1}</em><Icone n="ok" s={20} /></i>
        <span><b>{titulos[i]}</b><small key={resumo[i]}>{n > i ? resumo[i] : ''}</small></span>
        {n > i && <span className="p-edita"><Icone n="edita" s={18} />{t('Mudar', 'Edit', '変更')}</span>}
      </button>
      <Abre on={n === i}><div className="p-corpo">{corpo}<Abre on={n === i && faltam.length > 0}><p className="p-falta" role="status"><b data-ok={faltam.length ? undefined : ''}>{!faltam.length ? t('Tudo respondido.', 'All answered.', 'すべて回答済みです。') : faltam.length === 1 ? t('Falta 1 resposta:', '1 answer missing:', '未回答が1件：') : t(`Faltam ${faltam.length} respostas:`, `${faltam.length} answers missing:`, `未回答が${faltam.length}件：`)}</b>{n === i && faltam.map((c) => <button key={c[0]} type="button" className="b-texto" onClick={() => levar(c[0])}><span>{c[1]}</span></button>)}</p></Abre><div className="p-pe"><Botao onClick={seguir}>{botao}</Botao></div></div></Abre>
    </section>
  );

  return (
    <div className="p-app">
      <Topo titulo="Johnny Ishibashi" sair={t('Fechar', 'Close', '閉じる')} href="/" />
      <div className="p-dupla" data-valor={n === 3 ? '' : undefined}>
        <div className="p-form">
          <h1 className="d-h1">{comValor ? t('Conte o projeto e veja o valor na hora.', 'Describe the project and see the price right away.', '内容を入力すると、すぐに料金の目安がわかります。') : t('Conte o projeto. O Johnny responde com o valor.', 'Describe the project. Johnny replies with the price.', '内容をお知らせください。ジョニーが料金をお伝えします。')}</h1>
          <button type="button" className="p-exemplo" onClick={preencher}><Icone n="edita" s={18} />{t('Preencher com um exemplo', 'Fill with an example', '例を入力する')}</button>
          <p className="d-nota p-todas">{comValor ? t('A estimativa usa as suas respostas, então todas são necessárias. Onde você não souber, marque “Não sei”.', 'The estimate uses your answers, so all of them are needed. Where you are not sure, choose “Not sure”.', '目安の算出に必要なため、すべての項目にお答えください。わからない場合は「未定」をお選びください。') : t('Todas as respostas são necessárias. Onde você não souber, marque “Não sei”.', 'All answers are needed. Where you are not sure, choose “Not sure”.', 'すべての項目にお答えください。わからない場合は「未定」をお選びください。')}</p>

          {Bloco(0, <>
            <div className="c-campo" data-k="tipo" data-erro={er.tipo ? '' : undefined}><div className="p-tipos" role="radiogroup" aria-label={t('Tipo de evento', 'Type of event', 'イベントの種類')}>
              {TIPOS.map((o) => <button key={o.k} type="button" role="radio" aria-checked={f.tipo === o.k} onClick={() => o.k !== f.tipo && set({ tipo: o.k, fases: [] })}><Blocos n={o.k as NomeBloco} /><b>{tx(o.l, l)}</b></button>)}
            </div><Erro m={er.tipo} /></div>
            <Abre on={!aceita}><div className="d-recado" role="status"><div><b>{t('Este tipo de evento o Johnny não faz hoje.', 'Johnny does not do this type of event today.', 'この種類のイベントは、現在お受けしていません。')}</b><div>{t('Ele se dedica a esportes, shows e musicais. Obrigado por lembrar dele.', 'He focuses on sports, concerts and musicals. Thank you for thinking of him.', '現在はスポーツ、コンサート、ミュージカルを専門としています。お声がけありがとうございます。')}</div></div></div></Abre>
            <Abre on={!!f.tipo}><Grupo nome={t('O que vai acontecer?', 'What will happen?', '内容')} erro={er.fases} k="fases"><Marcas varios ops={comNs(FASES[f.tipo])} v={f.fases} set={(v) => set({ fases: soNs(v) })} /></Grupo></Abre>
            <Grupo nome={t('Quem vai falar?', 'Who will speak?', '話す人')} erro={er.quem} k="quem"><Marcas varios ops={QUEM} v={f.quem} set={(v) => set({ quem: soNs(v) })} /></Grupo>
            <div className="p-lado2">
            <Campo nome={t('Nome do projeto', 'Project name', 'プロジェクト名')} v={f.nome} set={(v) => set({ nome: v })} erro={er.nome} k="nome" />
            <Campo nome={t('Quem está produzindo', 'Who is producing it', '主催・制作')} v={f.empresa} set={(v) => set({ empresa: v })} erro={er.empresa} k="empresa" />
            </div>
            <Grupo nome={t('Tem roteiro ou letras para ele estudar antes?', 'Is there a script or lyrics for him to study first?', '事前に確認できる台本や歌詞はありますか')} erro={er.material} k="material"><Trilho ops={SIMNAO} v={!f.material.length ? '' : f.material.includes('roteiro') || f.material.includes('letras') ? 'sim' : 'nao'} set={(v) => set({ material: [v === 'sim' ? 'roteiro' : 'nada'] })} /></Grupo>
            <p className="d-nota">{t('Procura aulas?', 'Looking for lessons?', 'レッスンをご希望ですか？')} <Link href="/aulas/marcar">{t('Marque a primeira conversa', 'Book the first conversation', '最初の面談を予約する')}</Link>{t('. ', '. ', '。')}{t('Já é cliente? Continue falando direto com o Johnny.', 'Already a client? Keep talking directly to Johnny.', '既存のお客様は、これまで通りジョニーに直接ご連絡ください。')}</p>
          </>, t('Seguir para as datas', 'Go to the dates', '日程へ進む'))}

          {Bloco(1, <>
            <div className="c-campo" data-k="datas" data-erro={er.datas ? '' : undefined}>
              <div className="p-quando"><span className="c-nome">{t('Primeiro e último dia', 'First and last day', '最初の日と最後の日')}</span><b key={quando}>{quando}</b></div>
              <Calendario ini={f.ini} fim={f.fim} set={datas} />
              <Erro m={er.datas} />
            </div>
            <Abre on={total > 1}><Grupo nome={t('Em quantos desses dias ele trabalha?', 'On how many of those days does he work?', 'そのうち稼働するのは何日ですか')}><Contador nome={t('Dias de trabalho', 'Working days', '稼働日数')} v={f.dias} max={Math.max(1, Math.min(60, total))} set={(v) => set({ dias: v })} unidade={f.dias === 1 ? t('dia', 'day', '日') : t('dias', 'days', '日')} /></Grupo></Abre>
            <Grupo nome={t('As datas podem mudar?', 'Can the dates change?', '日程の変更は可能ですか')} erro={er.flex} k="flex"><Trilho ops={FLEX} v={f.flex} set={(v) => set({ flex: v })} /></Grupo>
            <Cidade k="cidade" nome={t('Cidade', 'City', '都市')} v={f.lugar ? cidadeL(f, l) : f.cidade} lugar={f.lugar} set={(v, lugar) => set({ cidade: lugar ? cidadeL({ cidade: v, lugar }, 'PT') : v, lugar })} erro={er.cidade} />
            <Grupo nome={t('Horas por dia', 'Hours per day', '1日の時間')} erro={er.horas} k="horas"><Trilho ops={HORAS} v={f.horas} set={(v) => set({ horas: v as Horas })} /></Grupo>
          </>, t('Seguir para os idiomas', 'Go to the languages', '言語へ進む'))}

          {Bloco(2, <>
            <Grupo nome={t('Entre quais idiomas?', 'Between which languages?', '対応言語')} erro={er.idiomas} k="idiomas"><Marcas varios ops={IDIOMAS} v={f.idiomas} set={(v) => set({ idiomas: v })} /></Grupo>
            <Grupo nome={t('Formato', 'Format', '通訳形式')} dica={t('Na simultânea, ele fala junto. Na consecutiva, fala depois, em trechos.', 'In simultaneous, he speaks at the same time. In consecutive, after each passage.', '同時通訳は話者と同時に、逐次通訳は区切りごとに後から訳します。')} erro={er.formato} k="formato"><Marcas varios ops={FORMATO} v={f.formato} set={(v) => set({ formato: soNs(v) })} /></Grupo>
            <Grupo nome={t('Qual o orçamento previsto?', 'What is the planned budget?', 'ご予算')} erro={er.verba} k="verba"><Marcas ops={VERBA} v={[f.verba]} set={(v) => set({ verba: v[0] as Verba })} /></Grupo>
            <Grupo nome={t('Quando vocês decidem?', 'When will you decide?', 'いつ決定しますか')} erro={er.decide} k="decide"><Trilho ops={DECIDE} v={f.decide} set={(v) => set({ decide: v })} /></Grupo>
            <Grupo nome={t('Alguém indicou o Johnny?', 'Did someone recommend Johnny?', 'どなたかのご紹介ですか')} erro={er.indicou} k="indicou"><Trilho ops={SN} v={f.indicou} set={(v) => set({ indicou: v })} /></Grupo>
            <Abre on={f.indicou === 'sim'}><Campo nome={t('Quem indicou?', 'Who recommended him?', 'ご紹介者')} v={f.indicacao} set={(v) => set({ indicacao: v })} erro={er.indicacao} k="indicacao" /></Abre>
            <Campo nome={t('Seu nome', 'Your name', 'お名前')} dica={t('Versão de teste: pode ser inventado. Nada sai deste aparelho.', 'Test version: it can be made up. Nothing leaves this device.', 'テスト版です。架空のお名前で構いません。情報は送信されません。')} v={f.contato} set={(v) => set({ contato: v })} erro={er.contato} k="contato" />
            <div className="p-lado2">
              <Campo nome="E-mail" modo="email" v={f.email} set={(v) => set({ email: v })} erro={er.email} k="email" />
              <Campo nome="WhatsApp" modo="tel" v={f.whats} set={(v) => set({ whats: v })} erro={er.whats} k="whats" />
            </div>
          </>, comValor ? t('Ver o valor', 'See the price', '料金の目安を見る') : t('Conferir e enviar', 'Review and send', '確認して送信'))}
        </div>

        <div className="p-lado" ref={(el) => { blocos.current[3] = el; }}>
          <Ficha t={t} feitas={n === 3 ? 1 : 0} titulo={f.nome || t('Seu projeto', 'Your project', 'プロジェクト')} linhas={[[t('Datas', 'Dates', '日程'), f.ini && periodoL(f, l)], [t('Cidade', 'City', '都市'), f.cidade && cidadeL(f, l)], [t('Idiomas', 'Languages', '言語'), f.idiomas.length > 1 ? nomes(IDIOMAS, f.idiomas, l) : '']]} />
          <Abre on={n === 3}>
            <div className="p-valor" key={n === 3 ? 'v' : ''} aria-live="polite">
              {fim ? (
                <><h2>{t('Tudo bem.', 'No problem.', '承知しました')}</h2><p>{t('Nada foi cobrado, e o Johnny não recebeu aviso nenhum. Quando quiser, é só fazer outro pedido.', 'Nothing was charged and Johnny was not notified. You can make another request any time.', '費用は発生せず、ジョニーにも通知されていません。またいつでもご依頼ください。')}</p><Botao tipo="linha" href="/">{t('Voltar ao site', 'Back to the site', 'サイトに戻る')}</Botao></>
              ) : mostra ? (
                <>
                  <small className="p-selo">{t('Estimativa: o Johnny confirma', 'Estimate: Johnny confirms', '目安：ジョニーが確認します')}</small>
                  <strong><Numero v={faixaTxt(s!.faixa, l)} /></strong>
                  <p>{t('Pelo que você contou', 'Based on what you told us', '入力内容に基づく目安')}: {f.dias} {f.dias === 1 ? t('dia', 'day', '日') : t('dias', 'days', '日')}, {f.horas === 'ns' ? t('horas a confirmar', 'hours to be confirmed', '時間は未定') : nomes(HORAS, [f.horas], l).toLowerCase()}, {f.idiomas.length} {t('idiomas', 'languages', '言語')}{f.formato.includes('simul') ? t(', com simultânea', ', with simultaneous', '、同時通訳あり') : ''}{distancia(f) === 'brasil' ? t(', com viagem', ', with travel', '、移動あり') : ''}.</p>
                  {s!.duvida.length > 0 && <p>{t(`A faixa ficou mais larga porque falta confirmar ${s!.duvida.map((d) => (d === 'horas' ? 'as horas por dia' : 'o formato')).join(' e ')}.`, `The range is wider because ${s!.duvida.map((d) => (d === 'horas' ? 'the hours per day' : 'the format')).join(' and ')} still need to be confirmed.`, `${s!.duvida.map((d) => (d === 'horas' ? '1日の時間' : '通訳形式')).join('と')}が未定のため、幅を広めに表示しています。`)}</p>}
                  {distancia(f) === 'exterior' && <p>{t('Passagem e hospedagem ficam por conta da produção e não estão neste valor.', 'Flights and accommodation are covered by the production and are not included.', '渡航費と宿泊費は制作側のご負担となり、この金額には含まれません。')}</p>}
                  {estudo > 0 && <p>{t(`Já conta ${dinheiro(estudo, l)} de estudo do material, pagos junto com o sinal.`, `It already includes ${dinheiro(estudo, l)} for studying the material, paid with the deposit.`, `資料の事前準備費${dinheiro(estudo, l)}を含みます（手付金と一緒にお支払い）。`)}</p>}
                  <Botao ic="ok" onClick={mandar}>{t('Aceitar e enviar', 'Accept and send', '同意して送信する')}</Botao>
                  <p className="p-mini">{t('Você não paga nada agora. Só depois que o Johnny aprovar.', 'You pay nothing now. Only after Johnny approves.', '今はお支払い不要です。ジョニーの承認後にお支払いいただきます。')}</p>
                  <div className="p-dois"><button type="button" className="b-texto" onClick={() => abrir(1)}><span>{t('Mudar dias ou horas', 'Change days or hours', '日数や時間を変更')}</span></button><button type="button" className="b-texto" aria-expanded={nao} onClick={() => setNao(!nao)}><span>{t('Não cabe agora', 'Not for now', '今回は見送る')}</span></button></div>
                  <Abre on={nao}><div className="p-nao"><Grupo nome={t('Quanto caberia?', 'How much would fit?', 'ご予算はどのくらいですか')}><Marcas ops={VERBA} v={[f.verba]} set={(v) => set({ verba: v[0] as Verba })} /></Grupo><Botao tipo="linha" ic={null} onClick={() => { criar({ ...pedido, fim: f.fim || f.ini, lang: l, faixa: s!.faixa, lido: true }, 'desistiu'); setFim(true); }}>{t('Encerrar sem custo', 'Close at no cost', '無料で終了する')}</Botao></div></Abre>
                </>
              ) : (
                <>
                  <small className="p-selo">{t('Sem custo', 'No cost', '無料')}</small>
                  <strong>{t('O Johnny diz o valor.', 'Johnny sets the price.', '金額はジョニーがお伝えします。')}</strong>
                  <p>{e?.faixaNaHora === false ? t('Ele confere o projeto e responde já com a proposta.', 'He reviews the project and replies with the quote.', '内容を確認し、お見積もりをお送りします。') : t('Este projeto é diferente dos que ele já fez, então não dá para estimar sozinho. Ele responde já com a proposta.', 'This project is different from his previous ones, so it cannot be estimated automatically. He replies with the quote.', '過去の案件と条件が異なるため、自動では算出できません。ジョニーがお見積もりをお送りします。')}</p>
                  <Botao ic="envia" onClick={mandar}>{t('Enviar ao Johnny', 'Send to Johnny', 'ジョニーに送信する')}</Botao>
                  <div className="p-dois"><button type="button" className="b-texto" onClick={() => abrir(1)}><span>{t('Mudar o pedido', 'Edit the request', '内容を変更')}</span></button></div>
                </>
              )}
            </div>
          </Abre>
        </div>
      </div>
    </div>
  );
}
