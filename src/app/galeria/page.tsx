'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { photoData, certificateData } from '@/data/gallery';
import { useLanguage } from '@/context/LanguageContext';
import ImageModal from '@/components/ImageModal';
import PageHero from '@/components/PageHero';
import { External } from '@/components/Flags';

type Tab = 'photos' | 'certificates' | 'links';

const linksData = [
  { title: 'Wikipedia Oficial', url: 'https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A7%E3%83%8B%E3%83%BC%E7%9F%B3%E6%A9%8B', description: 'Perfil biográfico e registro histórico de carreira (em japonês).' },
  { title: 'Acervo Documental (Google Share)', url: 'https://share.google/roeNOAHWWvKsRxzzB', description: 'Arquivos adicionais, recortes de revistas e registros impressos da trajetória.' },
  { title: 'FC Barcelona & Rakuten (2017)', url: 'https://youtube.com/watch?v=jmJKbeadac0&feature=youtu.be', description: 'Registro em vídeo da coletiva de imprensa oficial ao lado de Lionel Messi, Neymar e grandes estrelas.' },
  { title: 'Chelsea FC vs Kawasaki Frontale (2019)', url: 'https://www.chelseafc.com/en/video/highlights--kawasaki-frontale--a--19-20-h1m3g2ate61dnjlf0vfqgavgc7zspecr', description: 'J.League Super Challenge: Cobertura oficial e acompanhamento da visita da lenda Marcel Desailly.' },
  { title: 'Pai D\'égua Online', url: 'https://paideguaonline.com.br/johnny-ishibashi-o-interprete-dos-astros', description: 'Johnny Ishibashi: O intérprete dos astros (Entrevista e cobertura).' },
  { title: 'Vamos Magazine', url: 'https://his-brasil.com.br/jpn/wp-content/uploads/2025/07/HIS-Vamos-Vol35-Ebook.pdf', description: 'Vamos Magazine by H.I.S BRASIL TURISMO (Edição em PDF).' },
  { title: 'Registro em Vídeo (YouTube)', url: 'https://youtu.be/RMo_yAZR7iw?is=s7eGQk_fe8Z_hrcc', description: 'Cobertura oficial e registro de atuação profissional em vídeo.' },
];

export default function GaleriaPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('photos');
  const [selected, setSelected] = useState<number | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const ind = useRef<HTMLSpanElement>(null);

  const data = activeTab === 'photos' ? photoData : certificateData;
  const items = data.map((d) => ({ src: d.imageUrl, caption: d.caption && d.caption !== 'Caption pending.' ? d.caption : t.galleryPage.captionPlaceholder }));
  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'photos', label: t.galleryPage.tabPhotos, count: photoData.length },
    { id: 'certificates', label: t.galleryPage.tabCertificates, count: certificateData.length },
    { id: 'links', label: t.galleryPage.tabLinks, count: linksData.length },
  ];

  // Abre direto na aba pedida pelo menu (#certificados, #links).
  useEffect(() => {
    const f = () => { const h = window.location.hash; setActiveTab(h === '#certificados' ? 'certificates' : h === '#links' ? 'links' : 'photos'); };
    f();
    window.addEventListener('ji-aba', f);
    return () => window.removeEventListener('ji-aba', f);
  }, []);

  // Barra verde desliza até a aba ativa.
  useEffect(() => {
    const place = () => {
      const b = tabsRef.current?.querySelector<HTMLElement>('button[aria-selected=true]');
      if (b && ind.current) { ind.current.style.left = `${b.offsetLeft}px`; ind.current.style.width = `${b.offsetWidth}px`; }
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [activeTab, t]);

  return (
    <>
      <PageHero tag={t.header.gallery} title={t.galleryPage.title} description={t.galleryPage.description} index={String(photoData.length)} />

      <div className="tabs" role="tablist" ref={tabsRef}>
        {tabs.map((tb) => (
          <button key={tb.id} type="button" role="tab" aria-selected={activeTab === tb.id} onClick={() => setActiveTab(tb.id)}>
            {tb.label}<small>{tb.count}</small>
          </button>
        ))}
        <span className="ind" ref={ind} />
      </div>

      <section className="gal">
        {activeTab !== 'links' ? (
          <div className="gal-grid" key={activeTab}>
            {data.map((item, i) => {
              const n = String(item.displayNumber).padStart(2, '0');
              return (
                <button type="button" key={item.id} className={`gi${activeTab === 'certificates' ? ' cert' : ''}`} onClick={() => setSelected(i)}
                  data-cur={t.ui.view} style={{ transitionDelay: `${(i % 3) * 0.08}s` }} aria-label={`${t.galleryPage.photoAlt} ${n}`}>
                  <div className="gi-fr">
                    <Image src={item.imageUrl} alt={`${t.galleryPage.photoAlt} ${n}`} width={800} height={600}
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ width: '100%', height: 'auto' }} />
                  </div>
                  <div className="gi-cap"><b>{n}.</b><span>{items[i].caption}</span></div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="links">
            {linksData.map((link, i) => (
              <a key={link.url} className="lk" href={link.url} target="_blank" rel="noopener noreferrer" style={{ transitionDelay: `${i * 0.05}s` }}>
                <small>{String(i + 1).padStart(2, '0')}</small>
                <div><h3>{link.title}</h3><p>{link.description}</p></div>
                <span className="ar"><External size={20} /></span>
              </a>
            ))}
          </div>
        )}
      </section>

      {selected !== null && (
        <ImageModal items={items} index={selected} onIndex={setSelected} onClose={() => setSelected(null)}
          labels={{ close: t.ui.close, previous: t.ui.previous, next: t.ui.next }} />
      )}
    </>
  );
}
