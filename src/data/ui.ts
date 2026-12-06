// Textos novos do rebranding 2026 (os textos originais continuam no LanguageContext).
type Language = 'PT' | 'EN' | 'JP';

export interface UIStrings {
  topline: string;
  eyebrow: string;
  rolesLabel: string;
  liveLabel: string;
  heroCaption: string;
  institutions: string[];
  stats: string[];
  specialtiesTag: string;
  specialtiesTitle: string;
  specialtiesText: string;
  scrollHint: string;
  galleryTag: string;
  galleryTitle: string;
  galleryAll: string;
  testimonialsTag: string;
  testimonialsTitle: string;
  testimonialsAll: string;
  ctaTag: string;
  ctaTitle: string;
  drag: string;
  view: string;
  previous: string;
  next: string;
  close: string;
  categories: string;
  entries: string;
  inventoryHint: string;
  openLink: string;
  languages: Record<Language, string>;
}

export const uiStrings: Record<Language, UIStrings> = {
  PT: {
    topline: 'Interpretação simultânea e consecutiva · Português · Español · English · 日本語',
    eyebrow: 'Intérprete internacional · mais de 30 anos',
    rolesLabel: 'Atuação',
    liveLabel: 'Interpretação ao vivo',
    heroCaption: 'Com Pelé · Programa de patrocínio da Copa do Mundo FIFA 2002',
    institutions: ['MOFA', 'JICA', 'JETRO', 'Agência de Serviços de Imigração de Tóquio', 'Segunda Ordem dos Advogados de Tóquio'],
    stats: ['anos de carreira internacional', 'idiomas: português, espanhol, inglês e japonês', 'setores: governamental, corporativo, artístico e esportivo', 'modalidades: simultânea e consecutiva'],
    specialtiesTag: 'Especialidades',
    specialtiesTitle: 'Uma ponte entre idiomas, culturas e instituições.',
    specialtiesText: 'Oito frentes de atuação construídas em mais de três décadas.',
    scrollHint: 'Role para atravessar',
    galleryTag: 'Galeria & Links',
    galleryTitle: 'Três décadas em registros.',
    galleryAll: 'Ver galeria completa',
    testimonialsTag: 'Depoimentos',
    testimonialsTitle: 'Quem trabalhou ao lado dele.',
    testimonialsAll: 'Ler todos os depoimentos',
    ctaTag: 'Contato profissional',
    ctaTitle: 'Tem um evento internacional pela frente?',
    drag: 'Arraste',
    view: 'Ampliar',
    previous: 'Anterior',
    next: 'Próximo',
    close: 'Fechar',
    categories: 'Categorias',
    entries: 'registros',
    inventoryHint: 'Escolha uma área para ver a trajetória.',
    openLink: 'Abrir',
    languages: { PT: 'Português', EN: 'English', JP: '日本語' },
  },
  EN: {
    topline: 'Simultaneous and consecutive interpretation · Português · Español · English · 日本語',
    eyebrow: 'International interpreter · 30+ years',
    rolesLabel: 'Roles',
    liveLabel: 'Live interpretation',
    heroCaption: 'With Pelé · 2002 FIFA World Cup Sponsorship Program',
    institutions: ['MOFA', 'JICA', 'JETRO', 'Tokyo Immigration Bureau', 'Daini Tokyo Bar Association'],
    stats: ['years of international career', 'languages: Portuguese, Spanish, English and Japanese', 'sectors: government, corporate, arts and sports', 'modes: simultaneous and consecutive'],
    specialtiesTag: 'Expertise',
    specialtiesTitle: 'A bridge between languages, cultures and institutions.',
    specialtiesText: 'Eight areas of work built over more than three decades.',
    scrollHint: 'Scroll to explore',
    galleryTag: 'Gallery & Links',
    galleryTitle: 'Three decades on record.',
    galleryAll: 'View full gallery',
    testimonialsTag: 'Testimonials',
    testimonialsTitle: 'In the words of those who worked with him.',
    testimonialsAll: 'Read all testimonials',
    ctaTag: 'Professional contact',
    ctaTitle: 'Planning an international event?',
    drag: 'Drag',
    view: 'Enlarge',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    categories: 'Categories',
    entries: 'entries',
    inventoryHint: 'Choose an area to see the track record.',
    openLink: 'Open',
    languages: { PT: 'Português', EN: 'English', JP: '日本語' },
  },
  JP: {
    topline: '同時通訳・逐次通訳 · Português · Español · English · 日本語',
    eyebrow: '国際通訳者 · 30年以上の実績',
    rolesLabel: '専門分野',
    liveLabel: 'ライブ通訳',
    heroCaption: 'ペレと · 2002 FIFAワールドカップ スポンサープログラム',
    institutions: ['外務省', 'JICA', 'JETRO', '東京入国管理局', '東京第二弁護士会'],
    stats: ['年以上の国際キャリア', 'か国語：日本語・ポルトガル語・スペイン語・英語', '分野：政府・企業・芸術・スポーツ', '通訳形式：同時通訳・逐次通訳'],
    specialtiesTag: '専門分野',
    specialtiesTitle: '言語、文化、そして組織をつなぐ架け橋。',
    specialtiesText: '30年以上にわたり築いてきた8つの専門分野。',
    scrollHint: 'スクロール',
    galleryTag: 'ギャラリー＆リンク',
    galleryTitle: '30年の記録。',
    galleryAll: 'ギャラリーを見る',
    testimonialsTag: '推薦者の声',
    testimonialsTitle: '共に仕事をした人々の声。',
    testimonialsAll: 'すべて読む',
    ctaTag: 'お問い合わせ',
    ctaTitle: '国際的なイベントのご予定はありますか？',
    drag: 'ドラッグ',
    view: '拡大',
    previous: '前へ',
    next: '次へ',
    close: '閉じる',
    categories: 'カテゴリー',
    entries: '件',
    inventoryHint: '分野を選んで経歴をご覧ください。',
    openLink: '開く',
    languages: { PT: 'Português', EN: 'English', JP: '日本語' },
  },
};

// Destaques da home: fotos reais do acervo com legendas nos três idiomas.
export const homeFilm: { src: string; name: string; caption: Record<Language, string>; ratio: number }[] = [
  { src: '/assets/foto13.jpeg', name: 'Ronaldinho', caption: { PT: 'Copa do Mundo FIFA 2002', EN: '2002 FIFA World Cup', JP: '2002 FIFAワールドカップ' }, ratio: 4 / 3 },
  { src: '/assets/foto2.jpeg', name: 'Nelsinho Baptista & Shigeo Nagashima', caption: { PT: 'Verdy Kawasaki · Tokyo Giants', EN: 'Verdy Kawasaki · Tokyo Giants', JP: 'ヴェルディ川崎 · 読売ジャイアンツ' }, ratio: 3 / 4 },
  { src: '/assets/foto16.jpeg', name: 'Sammy Sosa & Masato Yoshii', caption: { PT: 'Beisebol', EN: 'Baseball', JP: '野球' }, ratio: 4 / 3 },
  { src: '/assets/foto6.jpeg', name: 'Naomi Grace', caption: { PT: '3º Concerto Conjunto', EN: '3rd Joint Concert', JP: '第3回ジョイントコンサート' }, ratio: 3 / 4 },
  { src: '/assets/foto12.jpeg', name: 'Satoru Nakajima', caption: { PT: 'IPC no Ar', EN: 'IPC no Ar', JP: 'IPC no Ar' }, ratio: 4 / 3 },
  { src: '/assets/foto19.jpeg', name: 'Argel', caption: { PT: 'Verdy Kawasaki', EN: 'Verdy Kawasaki', JP: 'ヴェルディ川崎' }, ratio: 3 / 4 },
  { src: '/assets/foto1.jpeg', name: 'Tokyo Motor Show', caption: { PT: 'Volkswagen 4Motion', EN: 'Volkswagen 4Motion', JP: 'フォルクスワーゲン 4Motion' }, ratio: 16 / 9 },
  { src: '/assets/foto7.jpeg', name: 'IPC TV', caption: { PT: 'Reportagem de campo', EN: 'Field report', JP: '現地リポート' }, ratio: 4 / 3 },
];

export const trustNames = ['Pelé', 'Lionel Messi', 'Neymar Jr.', 'Zico', 'FIFA', 'J-League', 'Ronaldinho', 'Gerard Piqué', 'Arda Turan'];

// Trechos curtos dos depoimentos completos (a página Depoimentos mostra o texto integral).
export const testimonialExcerpts: Record<string, Record<Language, string>> = {
  'ruy-ramos': {
    PT: '“Uma das pessoas mais confiáveis que conheci. Ele é muito fiel, íntegro e consciente do seu papel. Para qualquer situação é o elemento mais confiável para que as pessoas se entendam. Assino embaixo.”',
    EN: '“One of the most trustworthy people I have ever met. He is loyal, high-integrity, and deeply aware of his role. For any situation, he is the most reliable element to ensure people understand each other. I fully endorse him.”',
    JP: '「これまでに私が出会った中で、最も信頼できる人物の一人です。非常に忠実で誠実、そして自分の役割を深く自覚しています。どんな状況においても、人々が相互理解を深めるための最も信頼できる存在です。私が太鼓判を押します。」',
  },
  'hiroto-kusama': {
    PT: '“Movido por um forte espírito de hospitalidade, Johnny demonstrou suas habilidades poliglotas, realizando a façanha sobre-humana de fazer uma interpretação multilíngue sozinho. Os jornalistas declararam: ‘A melhor parte desta inspeção foi o Johnny.’”',
    EN: '“Driven by a strong spirit of hospitality, Johnny showcased his polyglot skills, performing a superhuman feat of interpretation into multiple languages all by himself. The journalists stated: ‘The best part of this inspection was Johnny.’”',
    JP: '「サービス精神旺盛なジョニーは、Polyglotを発揮して一人多言語通訳という超人的なテクニックを披露した。記者たちからは「今回の視察で最も良かったのはジョニー」と最大級の賛辞が贈られた。」',
  },
  'kazu-fukushima': {
    PT: '“Johnny Ishibashi é um intérprete extremamente confiável, com conhecimento avançado e vasta experiência prática nas áreas de esportes e medicina.”',
    EN: '“Johnny Ishibashi is an extremely reliable interpreter with advanced expertise and extensive practical experience in the fields of sports and medicine.”',
    JP: '「ジョニー石橋君は、スポーツおよび医療分野における高度な専門知識と豊富な実務経験を兼ね備えた、極めて信頼性の高い通訳者です。」',
  },
};

export const shortRoles: Record<string, Record<Language, string>> = {
  'ruy-ramos': { PT: 'Lenda e pioneiro do futebol no Japão', EN: 'Legend and pioneer of football in Japan', JP: '日本サッカー界のレジェンド、先駆者' },
  'hiroto-kusama': { PT: 'Executivo do The Yomiuri Shimbun e do Yomiuri Giants', EN: 'Executive, The Yomiuri Shimbun & Yomiuri Giants', JP: '読売新聞社・読売巨人軍 幹部' },
  'kazu-fukushima': { PT: 'Médico Esportivo & Pesquisador', EN: 'Sports Doctor & Researcher', JP: 'スポーツドクター・研究者' },
};
