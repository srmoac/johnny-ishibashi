import type { Language } from '@/context/LanguageContext';

export const FlagBR = () => (
  <svg className="flag" viewBox="0 0 720 504" aria-hidden="true">
    <rect width="720" height="504" fill="#009b3a" />
    <polygon points="360,86.4 633.6,252 360,417.6 86.4,252" fill="#fedf00" />
    <circle cx="360" cy="252" r="100.8" fill="#002776" />
  </svg>
);

export const FlagUS = () => (
  <svg className="flag" viewBox="0 0 7410 3900" aria-hidden="true">
    <rect width="7410" height="3900" fill="#b22234" />
    <path d="M0,300H7410V600H0ZM0,900H7410V1200H0ZM0,1500H7410V1800H0ZM0,2100H7410V2400H0ZM0,2700H7410V3000H0ZM0,3300H7410V3600H0Z" fill="#fff" />
    <rect width="2964" height="2100" fill="#3c3b6e" />
  </svg>
);

export const FlagJP = () => (
  <svg className="flag" viewBox="0 0 900 600" aria-hidden="true">
    <rect width="900" height="600" fill="#fff" />
    <circle cx="450" cy="300" r="180" fill="#bc002d" />
  </svg>
);

export const Flag = ({ lang }: { lang: Language }) => (lang === 'PT' ? <FlagBR /> : lang === 'EN' ? <FlagUS /> : <FlagJP />);

export const Arrow = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export const ArrowLeft = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

export const External = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const WHATSAPP = 'https://wa.me/5511994313912';
