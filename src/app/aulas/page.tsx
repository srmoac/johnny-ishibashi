'use client';

import React from 'react';
import Link from 'next/link';
import Mask from '@/components/motion/Mask';
import Pic from '@/components/motion/Pic';
import { Arrow } from '@/components/Flags';
import { rs } from '@/demo/store';
import { Botao, useEstado, useT } from '@/demo/ui';
import { Tiras } from '@/demo/Pecas';
import { Blocos, Icone, NomeBloco } from '@/marca/Marca';

export default function Aulas() {
  const { t } = useT();
  const e = useEstado();
  const agendar = t('Agendar diagnóstico', 'Book an assessment', '診断を予約');
  return (
    <>
      <section className="s-hero">
        <div>
          <div className="tag" data-r>{t('Aulas sob medida', 'Tailored lessons', 'オーダーメイドレッスン')}</div>
          <Mask as="h1" className="s-h1" text={t('Uma aula feita para uma pessoa só.', 'A lesson made for one person only.', 'たった一人のためのレッスン。')} />
          <p className="lead" data-r>{t('Não existe turma nem pacote pronto. O plano nasce de uma conversa de diagnóstico, e o valor nasce do plano.', 'There are no classes or ready-made packages. The plan comes from an assessment, and the price comes from the plan.', 'クラスや既製のプランはありません。診断の面談から計画を立て、料金はその計画で決まります。')}</p>
          <div className="ctas" data-r><Botao href="/aulas/marcar">{agendar}</Botao><a className="ghost" href="#como"><span>{t('Como funciona', 'How it works', '流れを見る')}</span></a></div>
        </div>
        <div className="s-foto"><i /><div><Tiras /><Pic src="/assets/foto38.jpeg" alt={t('Johnny no programa Perfil, IPC TV', 'Johnny on the show Perfil, IPC TV', 'IPC TV「Perfil」に出演するジョニー')} sizes="(max-width: 900px) 100vw, 45vw" priority /></div></div>
      </section>

      <section className="s-sec s-off" id="como">
        <div className="tag" data-r>{t('Como funciona', 'How it works', '流れ')}</div>
        <Mask text={t('Primeiro ele tira as medidas.', 'First, he takes the measurements.', 'まず、採寸から。')} />
        <ol className="s-passos">
          {[[t('Diagnóstico', 'Assessment', '診断'), t('Uma conversa para entender onde você está, para onde vai e em quanto tempo.', 'A conversation to understand where you are, where you are going and by when.', '現在のレベル、目標、期間を確認する面談です。')], [t('Plano', 'Plan', '計画'), t('Ritmo, material e formato pensados para o seu caso, já com o valor.', 'Pace, material and format designed for you, with the price.', 'ペース、教材、形式をあなたに合わせ、料金とともにご提案します。')], [t('Aulas', 'Lessons', 'レッスン'), t('Individuais, ajustadas a cada etapa. O plano muda quando você muda.', 'One-to-one, adjusted at every stage. The plan changes when you change.', '個人レッスン。段階ごとに計画を調整します。')]].map(([a, b], i) => <li key={a} data-r><b>{i + 1}</b><h3>{a}</h3><p>{b}</p></li>)}
        </ol>
      </section>

      <section className="s-sec">
        <div className="tag" data-r>{t('Para quem é', 'Who it is for', '対象')}</div>
        <Mask text={t('Quem precisa do idioma em cena.', 'For those who need the language on the job.', '現場で言語が必要な方へ。')} />
        <div className="s-tres">
          {[['show', t('Artistas e equipes', 'Artists and crews', 'アーティスト・スタッフ'), t('Quem vai ensaiar, gravar ou viajar em turnê com gente de fora.', 'Those who will rehearse, record or tour with people from abroad.', '海外の方と稽古、収録、ツアーを行う方。')], ['esporte', t('Atletas e comissões', 'Athletes and staff', '選手・スタッフ'), t('Quem muda de clube, de país ou de técnico.', 'Those changing club, country or coach.', 'クラブ、国、監督が変わる方。')], ['outro', t('Vida nova em outro país', 'A new life abroad', '海外での新生活'), t('Quem quer entender e ser entendido, e não só a gramática.', 'Those who want to understand and be understood, not just grammar.', '文法だけでなく、本当に通じ合いたい方。')]].map(([n, a, b]) => <div key={a} className="s-cartao" data-r><Blocos n={n as NomeBloco} s={64} /><h3>{a}</h3><p>{b}</p></div>)}
        </div>
      </section>

      <section className="s-sec s-off">
        <div className="tag" data-r>{t('Formação', 'Qualifications', '資格')}</div>
        <Mask text={t('Certificado de quem ensina.', 'Certified to teach.', '指導者としての資格。')} />
        <div className="s-cert">{[['TESOL', t('Certificado de ensino de inglês', 'English teaching certificate', '英語教授法の資格')], ['TEYL', t('Ensino de inglês para crianças', 'Teaching English to young learners', '児童英語教授法')], ['JLPT N1', t('Proficiência em japonês, nível mais alto', 'Japanese proficiency, highest level', '日本語能力試験 最上級')], ['EIKEN', t('Proficiência prática em inglês', 'Practical English proficiency', '実用英語技能検定')]].map(([a, b]) => <div key={a} data-r><strong>{a}</strong><p>{b}</p></div>)}</div>
        <Link className="lnk" href="/galeria#certificados"><span>{t('Ver os certificados', 'See the certificates', '資格を見る')}</span><Arrow /></Link>
      </section>

      <section className="s-sec">
        <div className="s-dois">
          <div className="s-cartao s-verde" data-r><Blocos n="aula" s={64} /><div className="tag">{t('Conversa de diagnóstico', 'Assessment', '診断の面談')}</div><strong className="s-preco">{rs(e?.conversa ?? 250)}</strong><p>{t('Valor de exemplo, definido pelo Johnny. Pode ser abatido do plano se você fechar.', 'Sample price, set by Johnny. It can be deducted from the plan if you go ahead.', '見本の金額です（ジョニーが設定）。お申し込みの場合、計画の料金から差し引けます。')}</p><Botao tipo="claro" href="/aulas/marcar">{agendar}</Botao></div>
          <div className="s-cartao" data-r><Blocos n="data" s={64} /><h3>{t('O que você leva', 'What you take away', '得られるもの')}</h3><ul className="s-leva">{[t('Uma leitura honesta do seu nível', 'An honest view of your level', '現在のレベルの正直な評価'), t('Um plano com etapas e prazo', 'A plan with stages and a timeline', '段階と期間のある計画'), t('O valor das aulas, sem surpresa', 'The price of the lessons, no surprises', '明確なレッスン料金')].map((x) => <li key={x}><Icone n="ok" s={20} />{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="s-sec s-escuro s-fim"><Mask text={t('Pronto para a primeira prova?', 'Ready for the first fitting?', '最初の一歩を踏み出しませんか？')} /><Botao tipo="claro" href="/aulas/marcar">{agendar}</Botao></section>
    </>
  );
}
