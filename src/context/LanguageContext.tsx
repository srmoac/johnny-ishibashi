'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { uiStrings, UIStrings } from '@/data/ui';

export type Language = 'PT' | 'EN' | 'JP';

interface Dictionary {
  header: { home: string; inventory: string; gallery: string; testimonials: string; contact: string; };
  footer: { name: string; summary: string; navigation: string; contact: string; linkedIn: string; whatsapp: string; credits1: string; credits2: string; bottomLine: string; };
  home: { 
    title1: string; title2: string; subtitle: string; roles: string[]; 
    ctaInventory: string; ctaGallery: string; trust: string; 
    institutions: string;
    rakutenTag: string; rakutenTitle: string; rakutenP1_1: string; 
    rakutenP1_strong: string; rakutenP1_2: string; rakutenP2_1: string; 
    rakutenP2_strong: string; rakutenP2_2: string; rakutenPhotoHolder: string; 
    rakutenQuote: string; 
  };
  inventoryPage: { title: string; description: string; viewLink: string; areasOfExpertise: string; };
  galleryPage: { 
    title: string; description: string; photoAlt: string; captionPlaceholder: string; 
    tabPhotos: string; tabCertificates: string; tabLinks: string; 
  };
  testimonialsPage: { title: string; description: string; };
}

export const translations: Record<Language, Dictionary> = {
  PT: {
    header: { home: 'Início', inventory: 'Inventário', gallery: 'Galeria & Links', testimonials: 'Depoimentos', contact: 'Falar com Johnny' },
    footer: {
      name: 'JOHNNY ISHIBASHI',
      summary: 'A ponte precisa entre lendas internacionais, instituições globais e o mercado asiático. Excelência em interpretação simultânea e consecutiva.',
      navigation: 'Navegação', contact: 'Contacto Profissional', linkedIn: 'LinkedIn Oficial', whatsapp: 'Assessoria / WhatsApp',
      credits1: 'Todos os direitos reservados.', credits2: 'Desenvolvido por',
      bottomLine: 'Intérprete de alto nível com mais de 30 anos de experiência nos setores governamental, corporativo, artístico e esportivo.'
    },
    home: {
      title1: 'A voz por trás de', title2: 'grandes momentos internacionais.',
      subtitle: 'Fluente em quatro idiomas, Johnny Ishibashi atua como mentor e facilitador de conexões entre personalidades globais, empresas, governos e projetos culturais.\nPrecisão técnica, sensibilidade cultural e experiência ao lado de grandes nomes internacionais.',
      roles: ['Intérprete Internacional', 'Comunicador Institucional', 'Comunicação Multilíngue e Interpretação', 'Tradução, Revisão Linguística e Avaliação de Qualidade de Conteúdo', 'Facilitador Diplomático', 'Professor de Idiomas', 'Mentor', 'Consultor Cultural'],
      ctaInventory: 'Explorar Inventário', ctaGallery: 'Ver Galeria', trust: 'Excelência validada ao lado de',
      institutions: 'MOFA • JICA • JETRO • Agência de Serviços de Imigração de Tóquio • Segunda Ordem dos Advogados de Tóquio',
      rakutenTag: 'A Arte da Interpretação', rakutenTitle: 'Respeitando o protagonismo.',
      rakutenP1_1: 'Sua capacidade de transmitir não apenas as palavras, mas o ', rakutenP1_strong: 'tom e o humor fiel', rakutenP1_2: ' de cada personalidade o tornou um dos intérpretes mais confiáveis para as grandes marcas globais e turnês asiáticas.',
      rakutenP2_1: 'Um dos momentos que definem sua excelência estratégica ocorreu no evento da ', rakutenP2_strong: 'Rakuten em 2017', rakutenP2_2: ', atuando na coletiva de imprensa oficial garantindo uma comunicação fluida entre Lionel Messi, Neymar, Gerard Piqué e Arda Turan.',
      rakutenPhotoHolder: '[ Inserir Foto: Johnny no evento Rakuten ]',
      rakutenQuote: '"Não basta traduzir as palavras. É preciso reproduzir fielmente a personalidade de cada lenda."',
    },
    inventoryPage: {
      title: 'Inventário Profissional',
      description: 'Um registro histórico de mais de 30 anos de atuação como ponte cultural nas mais prestigiadas instituições governamentais, artísticas e esportivas do mundo.',
      viewLink: 'Ver Link',
      areasOfExpertise: 'Áreas de especialização:',
    },
    galleryPage: {
      title: 'Galeria de Mídia',
      description: 'Registros visuais e documentais de atuações ao lado de grandes personalidades, eventos institucionais e coberturas da grande mídia internacional.',
      photoAlt: 'Registro',
      captionPlaceholder: 'Legenda em elaboração.',
      tabPhotos: 'Galeria de Fotos',
      tabCertificates: 'Certificados',
      tabLinks: 'Mídia & Links'
    },
    testimonialsPage: {
      title: 'Depoimentos',
      description: 'O reconhecimento de líderes, atletas e executivos globais sobre a excelência e a integridade de um trabalho que vai muito além da tradução.',
    }
  },
  EN: {
    header: { home: 'Home', inventory: 'Inventory', gallery: 'Gallery & Links', testimonials: 'Testimonials', contact: 'Contact Johnny' },
    footer: {
      name: 'JOHNNY ISHIBASHI',
      summary: 'The precise bridge between international legends, global institutions, and the Asian market. Excellence in simultaneous and consecutive interpretation.',
      navigation: 'Navigation', contact: 'Professional Contact', linkedIn: 'Official LinkedIn', whatsapp: 'Inquiries / WhatsApp',
      credits1: 'All rights reserved.', credits2: 'Developed by',
      bottomLine: 'High-level interpreter with over 30 years of experience across governmental, corporate, artistic, and sporting sectors.'
    },
    home: {
      title1: 'The voice behind', title2: 'major international moments.',
      subtitle: 'Fluent in four languages, Johnny Ishibashi acts as a mentor and facilitator of connections between global personalities, corporations, governments, and cultural projects.\nTechnical precision, cultural sensitivity, and experience alongside major international names.',
      roles: ['International Interpreter', 'Institutional Communicator', 'Multilingual Communication & Interpretation', 'Translation, Linguistic Review & Content Quality Assessment', 'Diplomatic Facilitator', 'Language Teacher', 'Mentor', 'Cultural Consultant'],
      ctaInventory: 'Explore Inventory', ctaGallery: 'View Gallery', trust: 'Excellence validated alongside',
      institutions: 'MOFA • JICA • JETRO • Tokyo Immigration Bureau • Daini Tokyo Bar Association',
      rakutenTag: 'The Art of Interpretation', rakutenTitle: 'Respecting the spotlight.',
      rakutenP1_1: 'His ability to convey not just the words, but the ', rakutenP1_strong: 'faithful tone and humor', rakutenP1_2: ' of each personality has made him one of the most trusted interpreters for global brands and Asian tours.',
      rakutenP2_1: 'One of the defining moments of his strategic excellence occurred at the ', rakutenP2_strong: 'Rakuten event in 2017', rakutenP2_2: ', acting in the official press conference ensuring fluid communication between Lionel Messi, Neymar, Gerard Piqué, and Arda Turan.',
      rakutenPhotoHolder: '[ Insert Photo: Johnny at Rakuten event ]',
      rakutenQuote: '"It is not enough to translate words. One must faithfully reproduce the personality of each legend."',
    },
    inventoryPage: {
      title: 'Professional Inventory',
      description: 'A historical record of over 30 years of excellence serving as a cultural bridge across the world\'s most prestigious governmental, artistic, and sporting institutions.',
      viewLink: 'View Link',
      areasOfExpertise: 'Areas of Expertise:',
    },
    galleryPage: {
      title: 'Media Gallery',
      description: 'Visual and documentary records of performances alongside global personalities, institutional events, and major international media coverage.',
      photoAlt: 'Record',
      captionPlaceholder: 'Caption pending.',
      tabPhotos: 'Photo Gallery',
      tabCertificates: 'Certificates',
      tabLinks: 'Media & Links'
    },
    testimonialsPage: {
      title: 'Testimonials',
      description: 'Recognition from global leaders, athletes, and executives regarding the excellence and integrity of a service that goes far beyond translation.',
    }
  },
  JP: {
    header: { home: 'ホーム', inventory: '経歴・実績', gallery: 'ギャラリー＆リンク', testimonials: '推薦者の声', contact: 'お問い合わせ' },
    footer: {
      name: '石橋ジョニー',
      summary: '各方面における異文化間の懸け橋として、卓越した通訳者',
      navigation: 'ナビゲーション', contact: 'お問い合わせ', linkedIn: '公式LinkedIn', whatsapp: '広報 / WhatsApp',
      credits1: 'All rights reserved.', credits2: '開発：',
      bottomLine: '政府、企業、芸術、スポーツ等、各方面で30年以上の実績をもとに、高い能力を持つ通訳'
    },
    home: {
      title1: '国際舞台や異文化圏で', title2: 'あなたを支える声',
      subtitle: '4か国語（日本語、ポルトガル語、スペイン語、英語）に堪能な\n石橋ジョニーは、政府、企業、文化と各方面で、\n著名人を含む多くの方々の通訳者として活躍。\n30年以上に及ぶ仕事とキャリアによる知識と経験に基づき、\n議論の質を高め、目的達成のための結論を導く通訳。',
      roles: ['国際通訳者', '企業・団体向けコミュニケーション担当', '多言語コミュニケーション・通訳', '翻訳・言語校正・コンテンツ品質評価', '外交・国際交流ファシリテーター', '語学講師', 'メンター', '異文化コンサルタント'],
      ctaInventory: '経歴を見る', ctaGallery: 'ギャラリーを見る', trust: '共に検証された卓越性',
      institutions: '外務省 • JICA • JETRO • 東京入国管理局 • 東京第二弁護士会',
      rakutenTag: '依頼者に寄り添う',
      rakutenTitle: '',
      rakutenP1_1: '依頼者の側に立ち、双方の文化的背景を理解した上で\n適格な言葉で円滑なコミュニケーションで\n相互理解とともに結論を導きます。',
      rakutenP1_strong: '',
      rakutenP1_2: '',
      rakutenP2_1: '',
      rakutenP2_strong: '',
      rakutenP2_2: '',
      rakutenPhotoHolder: '[ 写真挿入: 楽天イベントでのジョニー ]',
      rakutenQuote: '「言葉の直訳だけでは不十分。\n依頼主の個性を損なう事のない通訳、翻訳が大事です。」',
    },
    inventoryPage: {
      title: '経歴・実績',
      description: '政府、芸能、スポーツ関係において\n文化の架け橋として３０年以上にわたり卓越した実績',
      viewLink: 'リンクを見る',
      areasOfExpertise: '専門分野：',
    },
    galleryPage: {
      title: 'ギャラリー＆リンク',
      description: '各機関イベント、主要な国際メディア報道等',
      photoAlt: '写真記録',
      captionPlaceholder: 'キャプション準備中。',
      tabPhotos: '写真ギャラリー',
      tabCertificates: '資格・認定証',
      tabLinks: 'メディア＆リンク'
    },
    testimonialsPage: {
      title: '推薦者の声',
      description: '単なる翻訳の枠を超えた、その卓越性と誠実さに対する、世界的なリーダー、アスリート、経営者からの評価。',
    }
  }
};

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Dictionary & { ui: UIStrings };
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

const STORAGE_KEY = 'ji-lang';
const HTML_LANG: Record<Language, string> = { PT: 'pt-BR', EN: 'en', JP: 'ja' };
const isLanguage = (v: unknown): v is Language => v === 'PT' || v === 'EN' || v === 'JP';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('PT');

  // Recupera o idioma escolhido na visita anterior (só no navegador).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (isLanguage(saved)) setLanguageState(saved);
    } catch { /* navegação privada: segue em PT */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language];
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignora */ }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: { ...translations[language], ui: uiStrings[language] } }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage deve ser utilizado dentro de um LanguageProvider');
  }
  return context;
}
