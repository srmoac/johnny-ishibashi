'use client';

// A página única do pedido, do lado do cliente: muda no lugar quando o Johnny responde.
import React, { useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { cidadeL, dinheiro, estado, faixaTxt, HORAS, Horas, IDIOMAS, mudarPedido, nomes, Pedido, PERGUNTAS, periodoL, sugerir } from '@/demo/store';
import { distancia } from '@/demo/lugar';
import { Aceite, acompanhar, aoTopo, Botao, Campo, Carregando, Grupo, Linhas, Outro, Pagar, Recado, T3, Topo, Trilho, useEstado, useT } from '@/demo/ui';
import Ficha, { pedras } from '@/demo/Ficha';
import { Abre, Numero, Selo, Troca } from '@/marca/Marca';

export default function PedidoCliente() {
  const e = useEstado();
  const { t, l } = useT();
  const id = useSearchParams().get('id');
  const p = e?.pedidos.find((x) => x.id === id) ?? (id ? undefined : e?.pedidos[0]);
  const [aceite, setAceite] = useState(false);
  return (
    <div className="p-app">
      <Topo titulo="Johnny Ishibashi" sair={t('Fechar', 'Close', '閉じる')} href="/" />
      {!e ? <Carregando /> : !p ? (
        <div className="p-so"><h1 className="d-h1">{t('Pedido não encontrado.', 'Request not found.', '依頼が見つかりません')}</h1><p className="d-sub">{t('Os pedidos de teste ficam só no aparelho em que foram feitos.', 'Test requests stay only on the device where they were made.', 'テストの依頼は、作成した端末にのみ保存されます。')}</p><Botao href="/pedir">{t('Fazer um pedido', 'Make a request', '依頼する')}</Botao></div>
      ) : (
        <div className="p-dupla p-vivo">
          <div className="p-lado"><Ficha t={t} passo={p.status === 'falta' ? t('Falta a sua resposta', 'Waiting for your reply', 'ご返信をお待ちしています') : p.status === 'novo' && !p.faixa ? t('Esperando o Johnny', 'Waiting for Johnny', 'ジョニーの承認待ち') : undefined} feitas={pedras(p)} atual={p.status !== 'recusado' && p.status !== 'desistiu'} titulo={p.nome} linhas={[[t('Datas', 'Dates', '日程'), periodoL(p, l)], [t('Cidade', 'City', '都市'), cidadeL(p, l)], [t('Idiomas', 'Languages', '言語'), nomes(IDIOMAS, p.idiomas, l)], [t('Valor', 'Price', '金額'), p.total ? dinheiro(p.total, l) : p.faixa ? faixaTxt(p.faixa, l) : '']]} /></div>
          <Troca k={p.status} className="p-estado" aoTrocar={aoTopo}><Corpo p={p} t={t} l={l} aceite={aceite} setAceite={setAceite} /></Troca>
        </div>
      )}
    </div>
  );
}

function Corpo({ p, t, l, aceite, setAceite }: { p: Pedido; t: T3; l: 'PT' | 'EN' | 'JP'; aceite: boolean; setAceite: (b: boolean) => void }) {
  const [horas, setHoras] = useState('h6');
  const [resp, setResp] = useState('');
  const [anexo, setAnexo] = useState('nao');
  const pagar = useRef<HTMLDivElement>(null);
  const painel = `/painel#/p/${p.id}`;

  if (p.status === 'novo') return (
    <>
      <h1 className="d-h1">{t('Agora falta só o sim do Johnny.', 'Now it only needs Johnny’s yes.', 'あとはジョニーの承認だけです')}</h1>
      <p className="d-sub">{t('Quando ele aprovar, o contrato e o sinal aparecem aqui nesta página. Na versão final, você também recebe um e-mail e um WhatsApp.', 'When he approves, the contract and the deposit appear right here. In the final version, you also get an email and a WhatsApp message.', '承認されると、この画面に契約書と手付金のご案内が表示されます。正式版ではメールとWhatsAppでもお知らせします。')}</p>
      <Outro texto="O celular do Johnny acabou de avisar. Veja como fica para ele." href={`/painel#/aviso/${p.id}`} />
    </>
  );
  if (p.status === 'falta') {
    const outras = p.perguntas?.filter((k) => k !== 'horas' && k !== 'roteiro') ?? [];
    return (
      <>
        <h1 className="d-h1">{t('O Johnny tem uma pergunta.', 'Johnny has a question.', 'ジョニーから確認事項があります')}</h1>
        <Recado de t="Johnny">{p.msg}</Recado>
        {p.perguntas?.includes('horas') && <Grupo nome={t('Horas por dia', 'Hours per day', '1日の時間')}><Trilho ops={HORAS.slice(0, 3)} v={horas} set={setHoras} /></Grupo>}
        {p.perguntas?.includes('roteiro') && <Grupo nome={t('Roteiro', 'Script', '台本')}><Trilho ops={[{ k: 'sim', l: ['Anexar um de exemplo', 'Attach a sample', '見本を添付'] }, { k: 'nao', l: ['Ainda não tenho', 'Not ready yet', 'まだない'] }]} v={anexo} set={setAnexo} /></Grupo>}
        {outras.length > 0 && <Campo longo nome={nomes(PERGUNTAS, outras, l)} v={resp} set={setResp} />}
        <div className="p-pe"><Botao ic="envia" onClick={() => mudarPedido(p.id, { status: 'novo', respondeu: true, resposta: resp.trim() || undefined, lido: false, ...(p.perguntas?.includes('horas') ? { horas: horas as Horas, faixa: p.faixa && p.horas === 'ns' ? sugerir(estado(), { ...p, horas: horas as Horas }).faixa : p.faixa } : {}), material: !p.perguntas?.includes('roteiro') ? p.material : anexo === 'sim' ? [...p.material.filter((m) => m !== 'nada' && m !== 'roteiro'), 'roteiro'] : p.material })}>{t('Responder', 'Reply', '返信する')}</Botao></div>
      </>
    );
  }
  if (p.status === 'recusado') return (
    <>
      <h1 className="d-h1">{t('Desta vez não vai dar.', 'Not possible this time.', '今回はお受けできません')}</h1>
      <Recado de t="Johnny">{p.msg ?? t('Obrigado por lembrar de mim. Hoje eu me dedico a outras áreas, então este projeto pede outro profissional.', 'Thank you for thinking of me. Today I focus on other areas, so this project calls for another professional.', 'お声がけありがとうございます。現在は別の分野を専門としており、今回は他の通訳者の方が適しています。')}</Recado>
      <p className="d-sub">{t('Nada foi cobrado.', 'Nothing was charged.', '費用は発生していません。')}</p>
      <div className="p-pe">{p.motivo === 'agenda' ? <Botao tipo="linha" href="/pedir">{t('Pedir com outras datas', 'Ask with other dates', '別の日程で依頼する')}</Botao> : <Botao tipo="linha" href="/">{t('Voltar ao site', 'Back to the site', 'サイトに戻る')}</Botao>}</div>
    </>
  );
  if (p.status === 'proposta') {
    const sinal = p.sinal ?? 0, estudo = p.estudo ?? 0, total = p.total ?? 0;
    return (
      <>
        <div className="p-aprovou"><h1 className="d-h1">{t('O Johnny aprovou.', 'Johnny approved.', 'ジョニーが承認しました')}</h1><Selo on s={76} /></div>
        <Recado de t="Johnny">{p.msg}</Recado>
        <div className="p-conta">
          <div><small>{t('Valor do projeto', 'Project price', '料金')}</small><strong><Numero v={dinheiro(total, l)} /></strong></div>
          <div><small>{t('Agora, para reservar', 'Now, to reserve', '今回のお支払い')}</small><strong>{dinheiro(sinal, l)}</strong>{estudo > 0 && <em>{t(`inclui ${dinheiro(estudo, l)} do estudo`, `includes ${dinheiro(estudo, l)} for the study`, `準備費${dinheiro(estudo, l)}を含む`)}</em>}</div>
          <div><small>{t('Depois do trabalho', 'After the work', '終了後')}</small><strong>{dinheiro(total - sinal, l)}</strong></div>
        </div>
        <h2 className="d-h2">{t('Contrato', 'Contract', '契約書')} <small>{t('texto de exemplo', 'sample text', '見本')}</small></h2>
        <ol className="p-contrato">
          <li>{t('A data só fica reservada com este contrato aceito e o sinal pago.', 'The date is only reserved once this contract is accepted and the deposit paid.', '契約への同意と手付金の支払いをもって日程が確定します。')}</li>
          {estudo > 0 && <li>{t(`Estudo feito é estudo pago: ${dinheiro(estudo, l)} do sinal não voltam depois que ele estuda o material.`, `Study done is study paid: ${dinheiro(estudo, l)} of the deposit is not refunded once he has studied the material.`, `資料の準備後、手付金のうち準備費${dinheiro(estudo, l)}は返金されません。`)}</li>}
          {distancia(p) === 'exterior' && <li>{t('Trabalho fora do Brasil: passagem e hospedagem ficam por conta da produção.', 'Work outside Brazil: flights and accommodation are covered by the production.', 'ブラジル国外での仕事の場合、渡航費と宿泊費は制作側のご負担となります。')}</li>}
          <li>{t('Desistência: quanto mais perto do evento, maior a parte cobrada. O Johnny define os prazos.', 'Cancellation: the closer to the event, the larger the amount charged. Johnny sets the deadlines.', 'キャンセル料は開催日が近いほど高くなります。期限はジョニーが定めます。')}</li>
          <li>{t('Se o Johnny cancelar, o sinal é devolvido em dobro, como manda a lei.', 'If Johnny cancels, twice the deposit is returned, as the law requires.', 'ジョニーの都合でキャンセルする場合、法律に従い手付金の倍額を返金します。')}</li>
        </ol>
        <p className="d-nota">{t('O contrato de verdade passa por um advogado antes de valer.', 'The real contract will be reviewed by a lawyer first.', '実際の契約書は弁護士の確認後に使用します。')}</p>
        <Aceite on={aceite} set={(b) => { setAceite(b); if (b) { mudarPedido(p.id, { aceite: Date.now() }); acompanhar(pagar.current, 170); } }}>{t('Li e aceito o contrato (simulação, sem validade)', 'I have read and accept the contract (simulation, not binding)', '契約書を読み、同意します（テスト用・法的効力なし）')}</Aceite>
        <div ref={pagar}><Abre on={aceite}><Pagar valor={dinheiro(sinal, l)} onPago={() => mudarPedido(p.id, { status: 'reservado', lido: false })} /></Abre></div>
        <button type="button" className="b-texto" onClick={() => mudarPedido(p.id, { status: 'desistiu' })}><span>{t('Não quero seguir', 'I do not want to go ahead', '見送る')}</span></button>
      </>
    );
  }
  if (p.status === 'desistiu') return (
    <>
      <h1 className="d-h1">{t('Tudo bem.', 'No problem.', '承知しました')}</h1>
      <p className="d-sub">{t('O pedido foi encerrado sem custo. Quando quiser, é só fazer outro.', 'The request was closed at no cost. You can make another one any time.', '費用は発生せず、依頼は終了しました。またいつでもご依頼ください。')}</p>
      <div className="p-pe"><Botao tipo="linha" href="/">{t('Voltar ao site', 'Back to the site', 'サイトに戻る')}</Botao></div>
    </>
  );
  return (
    <>
      <h1 className="d-h1">{t('A data é sua.', 'The date is yours.', '日程が確定しました')}</h1>
      <p className="d-sub">{t('O Johnny já recebeu o aviso. A próxima conversa é a reunião de alinhamento, já para começar o trabalho.', 'Johnny has been notified. The next conversation is the alignment meeting, to start the work.', 'ジョニーに通知されました。次は、仕事を始めるための事前打ち合わせです。')}</p>
      <Linhas l={[[t('Datas', 'Dates', '日程'), periodoL(p, l)], [t('Sinal pago', 'Deposit paid', '手付金（支払済）'), dinheiro(p.sinal ?? 0, l)], [t('Falta pagar', 'Remaining', '残額'), dinheiro((p.total ?? 0) - (p.sinal ?? 0), l)]]} />
      <Outro texto="Veja como a data reservada aparece para o Johnny." href={painel} />
    </>
  );
}
