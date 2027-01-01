'use client';

import React from 'react';
import Link from 'next/link';
import Mask from '@/components/motion/Mask';
import Pic from '@/components/motion/Pic';
import { Arrow } from '@/components/Flags';
import { inventoryData } from '@/data/inventory';
import { testimonialExcerpts, shortRoles } from '@/data/ui';
import { Botao, useT } from '@/demo/ui';
import { Obra, Perguntas, Tiras } from '@/demo/Pecas';
import { Blocos, NomeBloco } from '@/marca/Marca';

// Trabalhos que já estão no inventário do site atual.
const pegar = (cat: string, inicio: string[]) => inventoryData.find((c) => c.id === cat)!.items.filter((i) => inicio.some((s) => i.title.PT.startsWith(s)));
const ESPORTE = pegar('esportiva', ['J-League', 'Copa do Mundo de Clubes', 'Rugby World Cup', 'Jogos Olímpicos']);
const PALCO = pegar('artistica', ['Produções da Broadway', 'FUERZA', 'La Cage', 'Kinky Boots']);

export default function Esportes() {
  const { t, l } = useT();
  const ver = t('Ver o valor', 'See the price', '料金の目安を見る');
  return (
    <>
      <section className="s-hero">
        <div>
          <div className="tag" data-r>{t('Esportes e palcos', 'Sports and stage', 'スポーツ・舞台')}</div>
          <Mask as="h1" className="s-h1" text={t('No vestiário, na coxia e na coletiva.', 'In the locker room, backstage and at the press conference.', 'ロッカールームも、舞台裏も、記者会見も。')} />
          <p className="lead" data-r>{t('Eventos esportivos, shows, concertos e musicais. Cada projeto é estudado antes de o Johnny entrar em cena.', 'Sporting events, concerts and musicals. Every project is studied before Johnny steps in.', 'スポーツ、コンサート、ミュージカル。どの案件も、事前に準備してから臨みます。')}</p>
          <div className="ctas" data-r><Botao href="/pedir">{ver}</Botao><a className="ghost" href="#trabalhos"><span>{t('Ver trabalhos', 'See his work', '実績を見る')}</span></a></div>
        </div>
        <div className="s-foto"><i /><div><Tiras /><Pic src="/assets/foto75.jpeg" alt={t('Cadeira do intérprete no estádio', 'Interpreter’s seat at the stadium', 'スタジアムの通訳席')} sizes="(max-width: 900px) 100vw, 45vw" priority /></div></div>
      </section>

      <section className="s-sec s-off">
        <div className="tag" data-r>{t('Onde ele atua', 'Where he works', '活動の場')}</div>
        <Mask text={t('Três cenas, a mesma responsabilidade.', 'Three scenes, the same responsibility.', '三つの現場、同じ責任。')} />
        <div className="s-tres">
          {[['esporte', t('Esporte', 'Sports', 'スポーツ'), t('Delegações, comissão técnica, coletiva de imprensa e entrevista na beira do campo.', 'Delegations, coaching staff, press conferences and pitch-side interviews.', '選手団、コーチングスタッフ、記者会見、フィールドでのインタビュー。')],
            ['show', t('Shows e concertos', 'Concerts', 'コンサート'), t('Chegada do artista, passagem de som, camarim e conversa com a equipe técnica.', 'Artist arrival, sound check, backstage and talks with the technical crew.', 'アーティストの到着、サウンドチェック、楽屋、技術スタッフとの打ち合わせ。')],
            ['musical', t('Musicais', 'Musicals', 'ミュージカル'), t('Audição, ensaio com direção estrangeira, montagem e noite de estreia.', 'Auditions, rehearsals with foreign directors, staging and opening night.', 'オーディション、海外演出家との稽古、仕込み、初日。')]].map(([n, a, b]) => <div key={a} className="s-cartao" data-r><Blocos n={n as NomeBloco} s={64} /><h3>{a}</h3><p>{b}</p></div>)}
        </div>
      </section>

      <section className="s-sec" id="trabalhos">
        <div className="tag" data-r>{t('Trabalhos', 'Work', '実績')}</div>
        <Mask text={t('Quem já confiou.', 'Who has trusted him.', 'ご依頼いただいた実績。')} />
        <div className="s-dois s-trab">
          {[[t('Esporte', 'Sports', 'スポーツ'), ESPORTE], [t('Palcos', 'Stage', '舞台'), PALCO]].map(([h, li]) => (
            <div key={h as string} data-r><h3>{h as string}</h3><ul>{(li as typeof ESPORTE).map((i) => <li key={i.title.PT}><b>{typeof i.year === 'string' ? i.year : i.year[l]}</b><span>{i.title[l].split('\n')[0].replace(/:$/, '')}</span></li>)}</ul></div>
          ))}
        </div>
        <div className="s-fotos" data-r>
          {[['29', 'Kinky Boots'], ['65', 'Rugby World Cup 2019'], ['73', t('Entrevista após o jogo', 'After-match interview', '試合後のインタビュー')]].map(([n, c]) => <figure key={n}><div><Pic src={`/assets/foto${n}.jpeg`} alt={c} sizes="(max-width: 760px) 90vw, 33vw" /></div><figcaption>{c}</figcaption></figure>)}
        </div>
        <Link className="lnk" href="/inventario"><span>{t('Ver inventário completo', 'See the full inventory', '経歴をすべて見る')}</span><Arrow /></Link>
      </section>

      <section className="s-sec s-escuro">
        <Obra rotulo={t('A ponte do pedido', 'The request bridge', '依頼の橋')} cabeca={<><div className="tag">{t('Como pedir', 'How to request', 'ご依頼の流れ')}</div><Mask text={t('Cinco pedras até a data ser sua.', 'Five stones until the date is yours.', '日程確定まで、五つの石。')} /></>} passos={[
          [t('Conte o projeto', 'Describe the project', '内容を伝える'), t('Uma página só, pelo celular. Leva uns dois minutos.', 'A single page, on your phone. It takes about two minutes.', 'スマートフォンで1ページだけ。約2分です。')],
          [t('Veja o valor na hora', 'See the price right away', 'すぐに目安がわかる'), t('Uma estimativa aparece assim que você termina. Se couber, você aceita e envia.', 'An estimate appears as soon as you finish. If it fits, you accept and send.', '入力が終わると目安が表示されます。ご予算に合えば、同意して送信します。')],
          [t('O Johnny aprova', 'Johnny approves', 'ジョニーが承認'), t('Ele confere a agenda e o projeto e confirma o valor.', 'He checks his schedule and the project and confirms the price.', '日程と内容を確認し、金額を確定します。')],
          [t('Contrato e sinal', 'Contract and deposit', '契約と手付金'), t('Tudo na mesma página. Se houver roteiro ou letras, o estudo já vai dentro do sinal.', 'All on the same page. If there is a script or lyrics, the study is already part of the deposit.', '同じページで完了します。台本や歌詞がある場合、準備費は手付金に含まれます。')],
          [t('Data reservada', 'Date reserved', '日程確定'), t('O dia é seu, e a próxima conversa já é sobre o trabalho.', 'The day is yours, and the next conversation is about the work itself.', '日程が確定し、次のお話はもう仕事の内容です。')],
        ]} />
      </section>

      <section className="s-sec s-off">
        <blockquote className="s-cit" data-r>{testimonialExcerpts['ruy-ramos'][l]}</blockquote>
        <p className="s-quem"><i>RR</i><span><b>Ruy Ramos</b>{shortRoles['ruy-ramos'][l]}</span></p>
      </section>

      <section className="s-sec">
        <div className="tag" data-r>{t('Perguntas', 'Questions', 'よくある質問')}</div>
        <Mask text={t('Antes de você perguntar.', 'Before you ask.', 'ご質問の前に。')} />
        <Perguntas l={[[t('Quanto custa?', 'How much does it cost?', '料金は？'), t('Depende das datas, dos idiomas, das horas por dia, do formato e do estudo que o projeto pede. Você vê uma estimativa na hora, sem custo.', 'It depends on the dates, languages, hours per day, format and the study the project needs. You see an estimate right away, at no cost.', '日程、言語、1日の時間、通訳形式、必要な準備によって異なります。目安は無料ですぐに表示されます。')], [t('Preciso mandar roteiro ou letras?', 'Do I need to send a script or lyrics?', '台本や歌詞は必要ですか？'), t('Ajuda muito. Quanto antes o material chega, melhor o preparo.', 'It helps a lot. The earlier the material arrives, the better the preparation.', '大変助かります。早くいただくほど、十分に準備できます。')], [t('Posso chamar no WhatsApp?', 'Can I use WhatsApp?', 'WhatsAppで連絡できますか？'), t('Se você já é cliente, sim. Para um projeto novo, o formulário é o caminho mais rápido: o valor aparece na hora.', 'If you are already a client, yes. For a new project, the form is the fastest way: the price appears right away.', '既存のお客様は可能です。新しい案件はフォームが最も早く、料金の目安もすぐにわかります。')]]} />
      </section>

      <section className="s-sec s-escuro s-fim"><Mask text={t('Tem estreia ou jogo marcado?', 'Is there an opening or a match ahead?', '初日や試合のご予定はありますか？')} /><Botao tipo="claro" href="/pedir">{ver}</Botao></section>
    </>
  );
}
