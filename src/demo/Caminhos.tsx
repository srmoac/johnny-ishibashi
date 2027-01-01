'use client';

import { Botao, useT } from '@/demo/ui';
import { Blocos } from '@/marca/Marca';

// Dois caminhos na página inicial: evento ou aulas.
export default function Caminhos() {
  const { t } = useT();
  return (
    <section className="s-sec s-off">
      <div className="tag" data-r>{t('Como posso ajudar', 'How can I help', 'ご用件')}</div>
      <div className="s-dois">
        <div className="s-cartao s-verde" data-r><Blocos n="musical" s={64} /><h2>{t('Tenho um evento', 'I have an event', 'イベントの依頼')}</h2><p>{t('Esportes, shows, concertos e musicais. Conte o projeto e veja na hora uma estimativa de valor.', 'Sports, concerts and musicals. Describe the project and see an estimated price right away.', 'スポーツ、コンサート、ミュージカル。内容を入力すると、すぐに料金の目安がわかります。')}</p><Botao tipo="claro" href="/pedir">{t('Ver o valor', 'See the price', '料金の目安を見る')}</Botao></div>
        <div className="s-cartao" data-r><Blocos n="aula" s={64} /><h2>{t('Quero ter aulas', 'I want lessons', 'レッスンを受けたい')}</h2><p>{t('Aulas individuais, com plano feito para você. Começa por uma conversa de diagnóstico.', 'One-to-one lessons with a plan made for you. It starts with an assessment.', 'あなたに合わせた個人レッスン。最初に診断の面談を行います。')}</p><Botao href="/aulas/marcar">{t('Agendar diagnóstico', 'Book an assessment', '診断を予約')}</Botao></div>
      </div>
    </section>
  );
}
