'use client';

import Link from 'next/link';
import { Arrow } from '@/components/Flags';
import { useT } from '@/demo/ui';

// Dois caminhos na página inicial: evento ou aulas.
export default function Caminhos() {
  const { t } = useT();
  return (
    <section className="s-sec s-off">
      <div className="tag" data-r>{t('Como posso ajudar', 'How can I help', 'ご用件')}</div>
      <div className="s-dois" data-r>
        <div className="s-cartao s-verde"><i /><h2>{t('Tenho um evento', 'I have an event', 'イベントの依頼')}</h2><p>{t('Esportes, shows, concertos e musicais. Conte o projeto e receba uma faixa antes da proposta.', 'Sports, concerts and musicals. Describe the project and get a price range before the quote.', 'スポーツ、コンサート、ミュージカル。内容をお知らせいただければ、お見積もり前に目安をご案内します。')}</p><Link className="s-claro" href="/pedir">{t('Pedir proposta', 'Request a quote', 'お見積もり依頼')}<Arrow /></Link></div>
        <div className="s-cartao"><i /><h2>{t('Quero ter aulas', 'I want lessons', 'レッスンを受けたい')}</h2><p>{t('Aulas individuais, com plano feito para você. Começa por uma conversa de diagnóstico.', 'One-to-one lessons with a plan made for you. It starts with an assessment.', 'あなたに合わせた個人レッスン。最初に診断の面談を行います。')}</p><Link className="btn" href="/aulas/marcar"><span>{t('Agendar diagnóstico', 'Book an assessment', '診断を予約')}</span><Arrow /></Link></div>
      </div>
    </section>
  );
}
