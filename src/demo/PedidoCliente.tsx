'use client';

// O que o cliente vê depois de enviar: muda sozinho quando o Johnny responde.
import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { dinheiro, faixaTxt, FORMATO, HORAS, IDIOMAS, MATERIAL, Horas, mudarPedido, nomes, Pedido, PERGUNTAS, periodoL, temEstudo } from '@/demo/store';
import { Bt, Caixa, Campo, Carregando, Chips, Feito, Grupo, Linhas, Pagar, Tela, Topo, useEstado, useT } from '@/demo/ui';

export default function PedidoCliente() {
  const e = useEstado();
  const { t, l } = useT();
  const id = useSearchParams().get('id');
  const p = e?.pedidos.find((x) => x.id === id) ?? (id ? undefined : e?.pedidos[0]);
  return (
    <div className="d-app">
      <Topo titulo="Johnny Ishibashi" acao={t('Fechar', 'Close', '閉じる')} href="/" />
      {!e ? <Carregando /> : !p ? (
        <Tela titulo={t('Pedido não encontrado.', 'Request not found.', '依頼が見つかりません')} texto={t('Os pedidos de teste ficam só no aparelho em que foram feitos.', 'Test requests stay only on the device where they were made.', 'テストの依頼は、作成した端末にのみ保存されます。')} pe={<Bt href="/pedir">{t('Fazer um pedido', 'Make a request', '依頼する')}</Bt>} />
      ) : <Corpo key={`${p.id}-${p.status}`} p={p} estudo={p.estudo ?? e.estudo} t={t} l={l} />}
    </div>
  );
}

const Outro = ({ texto, href }: { texto: string; href: string }) => <div className="d-troca"><span>{texto}</span><Bt href={href}>Ver o lado do Johnny</Bt></div>;

function Corpo({ p, estudo, t, l }: { p: Pedido; estudo: number; t: (a: string, b: string, c: string) => string; l: 'PT' | 'EN' | 'JP' }) {
  const [aceite, setAceite] = useState(false);
  const [etapa, setEtapa] = useState<'' | 'estudo' | 'sinal'>('');
  const [horas, setHoras] = useState<string[]>(['h6']);
  const [resp, setResp] = useState('');
  const [anexo, setAnexo] = useState(false);
  const resumo: [string, React.ReactNode][] = [[t('Projeto', 'Project', 'プロジェクト'), p.nome], [t('Datas', 'Dates', '日程'), periodoL(p, l)], [t('Idiomas', 'Languages', '言語'), nomes(IDIOMAS, p.idiomas, l)]];
  const painel = `/painel#/p/${p.id}`;

  if (p.status === 'novo') return (
    <Tela tag={t('Pedido enviado', 'Request sent', '送信済み')} titulo={t('Agora é com o Johnny.', 'Now it is up to Johnny.', 'ジョニーからの返信をお待ちください')} texto={t('A resposta chega por e-mail e por WhatsApp. Nesta versão de teste, ela aparece aqui mesmo.', 'The reply arrives by email and WhatsApp. In this test version, it appears right here.', '返信はメールとWhatsAppで届きます。テスト版ではこの画面に表示されます。')}>
      <Feito />
      <Linhas l={resumo} />
      <Outro texto="O celular do Johnny acabou de avisar. Veja como fica para ele." href={`/painel#/aviso/${p.id}`} />
    </Tela>
  );
  if (p.status === 'falta') return (
    <Tela tag={t('Falta pouco', 'Almost there', 'あと少しです')} titulo={t('O Johnny precisa saber mais.', 'Johnny needs a little more.', '追加の確認事項があります')}
      pe={<Bt onClick={() => mudarPedido(p.id, { status: 'novo', respondeu: true, lido: false, horas: p.perguntas?.includes('horas') ? (horas[0] as Horas) : p.horas, material: anexo ? [...p.material.filter((m) => m !== 'nada' && m !== 'roteiro'), 'roteiro'] : p.material.filter((m) => m !== 'nada') })}>{t('Responder', 'Reply', '返信する')}</Bt>}>
      <Caixa t={t('Mensagem do Johnny', 'Message from Johnny', 'ジョニーからのメッセージ')}>{p.msg}</Caixa>
      {p.perguntas?.includes('horas') && <Grupo nome={t('Horas por dia', 'Hours per day', '1日の時間')}><Chips ops={HORAS.slice(0, 3)} v={horas} set={setHoras} /></Grupo>}
      {p.perguntas?.includes('roteiro') && <button type="button" className="d-anexo" aria-pressed={anexo} onClick={() => setAnexo(!anexo)}><b>{anexo ? t('Roteiro de exemplo anexado', 'Sample script attached', '台本の見本を添付しました') : t('Anexar roteiro de exemplo', 'Attach a sample script', '台本の見本を添付')}</b><small>PDF, Word</small></button>}
      {p.perguntas?.some((k) => k !== 'horas' && k !== 'roteiro') && <Campo nome={nomes(PERGUNTAS, p.perguntas.filter((k) => k !== 'horas' && k !== 'roteiro'), l)}><input value={resp} onChange={(e) => setResp(e.target.value)} /></Campo>}
    </Tela>
  );
  if (p.status === 'recusado') return (
    <Tela tag={t('Resposta do Johnny', 'Johnny’s reply', 'ジョニーからの返信')} titulo={t('Desta vez não vai dar.', 'Not possible this time.', '今回はお受けできません')}
      pe={p.motivo === 'agenda' ? <Bt fraco onClick={() => mudarPedido(p.id, { status: 'novo', lido: false })}>{t('As datas mudaram: pedir de novo', 'Dates changed: ask again', '日程変更：再度依頼する')}</Bt> : <Bt fraco href="/">{t('Voltar ao site', 'Back to the site', 'サイトに戻る')}</Bt>}>
      <Caixa>{p.msg ?? t('Obrigado por lembrar do Johnny. Hoje ele se dedica a outras áreas, então este projeto pede outro profissional.', 'Thank you for thinking of Johnny. Today he focuses on other areas, so this project calls for another professional.', 'お声がけありがとうございます。現在は別の分野を専門としており、今回は他の通訳者の方が適しています。')}</Caixa>
    </Tela>
  );
  if (p.status === 'faixa' && etapa === 'estudo') return (
    <Tela tag={t('Estudo do projeto', 'Project study', '事前準備')} titulo={t('Agora o Johnny estuda.', 'Now Johnny studies it.', '資料を事前に準備します')}>
      <Linhas l={[[t('Projeto', 'Project', 'プロジェクト'), p.nome], [t('Ele lê', 'He reads', '確認資料'), nomes(MATERIAL, p.material.filter((m) => m !== 'cronograma'), l)], [t('Você recebe', 'You receive', 'お渡しするもの'), t('Proposta detalhada', 'Detailed quote', '詳しいお見積もり')], [t('Valor fixo', 'Fixed price', '固定料金'), dinheiro(estudo, l)]]} />
      <Pagar valor={dinheiro(estudo, l)} rotulo={t('Pagar estudo', 'Pay for the study', '準備費を支払う')} onPago={() => mudarPedido(p.id, { status: 'estudo', estudo, lido: false })}
        extra={<p className="d-nota">{t('Se você fechar, este valor é descontado do total. Depois que a proposta é entregue, ele não é devolvido.', 'If you go ahead, this amount is deducted from the total. Once the quote is delivered, it is not refunded.', 'ご依頼が決まった場合、この金額は総額から差し引かれます。お見積もりの提出後は返金されません。')}</p>} />
    </Tela>
  );
  if (p.status === 'faixa' && p.faixa) return (
    <Tela tag={t('Resposta do Johnny', 'Johnny’s reply', 'ジョニーからの返信')} titulo={t('Dá para fazer.', 'It can be done.', 'お受けできます')}
      pe={<>
        <Bt onClick={() => (temEstudo(p) ? setEtapa('estudo') : mudarPedido(p.id, { status: 'estudo', estudo: 0, lido: false }))}>{temEstudo(p) ? t('A faixa serve, quero o estudo', 'The range works, I want the study', '了承して準備を依頼する') : t('A faixa serve, quero a proposta', 'The range works, I want the quote', '了承して見積もりを依頼する')}</Bt>
        <Bt fraco onClick={() => mudarPedido(p.id, { status: 'desistiu' })}>{t('Não cabe agora', 'Not for now', '今回は見送る')}</Bt>
      </>}>
      <div className="d-valor"><small>{t('Investimento estimado', 'Estimated cost', '料金の目安')}</small><strong>{faixaTxt(p.faixa, l)}</strong><small>{t(`Vale por ${p.validade} dias`, `Valid for ${p.validade} days`, `有効期間：${p.validade}日`)}</small></div>
      <Caixa t={t('Mensagem do Johnny', 'Message from Johnny', 'ジョニーからのメッセージ')}>{p.msg}</Caixa>
      <Linhas l={[...resumo.slice(0, 2), [t('Formato', 'Format', '形式'), nomes(FORMATO, p.formato, l)]]} />
      <p className="d-nota">{t('A faixa não custa nada.', 'The range is free.', '目安のご案内は無料です。')}</p>
    </Tela>
  );
  if (p.status === 'proposta') return (
    <Tela tag={t('Proposta detalhada', 'Detailed quote', 'お見積もり')} titulo={t('Reserve as datas.', 'Reserve the dates.', '日程を確保する')}>
      <Linhas l={[[t('Nome', 'Name', '案件名'), p.nome], [t('Dias', 'Days', '日数'), `${p.dias}, ${nomes(HORAS, [p.horas], l)}`], [t('Projeto', 'Project fee', '料金'), dinheiro((p.total ?? 0) + (p.estudo ?? 0), l)], ...(p.estudo ? [[t('Estudo já pago', 'Study already paid', '準備費（支払済）'), '– ' + dinheiro(p.estudo, l)] as [string, string]] : []), [t('A pagar', 'To pay', 'お支払い額'), dinheiro(p.total ?? 0, l)], [t('Sinal', 'Deposit', '手付金'), dinheiro(p.sinal ?? 0, l)]]} />
      {etapa !== 'sinal' ? (
        <>
          <div className="d-contrato" tabIndex={0}>
            <b>{t('Contrato (texto de exemplo)', 'Contract (sample text)', '契約書（見本）')}</b>
            <p>{t('1. Estudo feito é estudo pago: o valor do estudo não volta depois da entrega da proposta.', '1. Study done is study paid: the study fee is not refunded once the quote is delivered.', '1. 見積もり提出後、準備費は返金されません。')}</p>
            <p>{t('2. A data só fica reservada com este contrato aceito e o sinal pago.', '2. The date is only reserved once this contract is accepted and the deposit paid.', '2. 契約への同意と手付金の支払いをもって日程が確定します。')}</p>
            <p>{t('3. Desistência: quanto mais perto do evento, maior a parte cobrada. O Johnny define os prazos.', '3. Cancellation: the closer to the event, the larger the amount charged. Johnny sets the deadlines.', '3. キャンセル料は開催日が近いほど高くなります。期限はジョニーが定めます。')}</p>
            <p>{t('4. Se o Johnny cancelar, o sinal é devolvido em dobro, como manda a lei.', '4. If Johnny cancels, twice the deposit is returned, as the law requires.', '4. ジョニーの都合でキャンセルする場合、法律に従い手付金の倍額を返金します。')}</p>
            <small>{t('O contrato de verdade passa por um advogado antes de valer.', 'The real contract will be reviewed by a lawyer first.', '実際の契約書は弁護士の確認後に使用します。')}</small>
          </div>
          <label className="d-aceite"><input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} /><span>{t('Li e aceito (simulação, sem validade)', 'I have read and accept (simulation, not binding)', '読んで同意します（テスト用・法的効力なし）')}</span></label>
          <div className="d-pe"><Bt off={!aceite} onClick={() => { mudarPedido(p.id, { aceite: Date.now() }); setEtapa('sinal'); }}>{t('Continuar para o sinal', 'Continue to the deposit', '手付金の支払いへ')}</Bt></div>
        </>
      ) : <Pagar valor={dinheiro(p.sinal ?? 0, l)} rotulo={t('Pagar sinal', 'Pay deposit', '手付金を支払う')} onPago={() => mudarPedido(p.id, { status: 'reservado', lido: false })} />}
    </Tela>
  );
  if (p.status === 'reservado' || p.status === 'encerrado') return (
    <Tela tag={t('Reservado', 'Reserved', '確定')} titulo={t('A data é sua.', 'The date is yours.', '日程が確定しました')} texto={t('O Johnny já recebeu o aviso. Na versão final, o recibo vai para o seu e-mail.', 'Johnny has been notified. In the final version, the receipt goes to your email.', 'ジョニーに通知されました。正式版では領収書がメールで届きます。')}>
      <Feito />
      <Linhas l={[[t('Datas', 'Dates', '日程'), periodoL(p, l)], [t('Próximo passo', 'Next step', '次のステップ'), t('Reunião de alinhamento', 'Alignment meeting', '事前打ち合わせ')], [t('Sinal', 'Deposit', '手付金'), dinheiro(p.sinal ?? 0, l)]]} />
      <Outro texto="Veja como o pedido fica para o Johnny, até o valor final." href={painel} />
    </Tela>
  );
  if (p.status === 'desistiu') return (
    <Tela titulo={t('Tudo bem.', 'No problem.', '承知しました')} texto={t('O pedido foi encerrado sem custo. Quando quiser, é só fazer outro.', 'The request was closed at no cost. You can make another one any time.', '費用は発生せず、依頼は終了しました。またいつでもご依頼ください。')} pe={<Bt fraco href="/">{t('Voltar ao site', 'Back to the site', 'サイトに戻る')}</Bt>} />
  );
  return (
    <Tela tag={p.estudo ? t('Estudo pago', 'Study paid', '準備費支払済') : t('Faixa aceita', 'Range accepted', '目安に同意済み')} titulo={t('A proposta vem a seguir.', 'The quote comes next.', '次にお見積もりをお送りします')} texto={t('O Johnny prepara o valor final e o contrato. Você recebe um aviso.', 'Johnny prepares the final price and the contract. You will be notified.', 'ジョニーが最終金額と契約書を準備します。完了後にお知らせします。')}>
      <Feito />
      <Linhas l={resumo} />
      <Outro texto="Agora o Johnny manda a proposta." href={painel} />
    </Tela>
  );
}
