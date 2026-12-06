'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

// Título que sobe palavra por palavra (em japonês, a frase inteira sobe como um bloco).
export function maskWords(text: string, isJP: boolean, extraClass = '', offset = 0) {
  const parts = isJP ? [text] : text.split(' ');
  return parts.map((w, i) => (
    <React.Fragment key={`${w}-${i}`}>
      <span className={`w ${extraClass}`}>
        <span style={{ transitionDelay: `${(i + offset) * 60}ms` }}>{w}</span>
      </span>
      {!isJP && i < parts.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
}

export default function Mask({ text, as: Tag = 'h2', className = 'h2' }: { text: string; as?: 'h1' | 'h2' | 'h3' | 'p'; className?: string }) {
  const { language } = useLanguage();
  return (
    <Tag className={`${className} mask`} data-reveal aria-label={text}>
      <span aria-hidden="true">{maskWords(text, language === 'JP')}</span>
    </Tag>
  );
}
