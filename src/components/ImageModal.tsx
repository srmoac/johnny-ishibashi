'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { Arrow, ArrowLeft } from '@/components/Flags';
import { motion } from '@/lib/motion';

export interface ModalItem { src: string; caption: string; }

interface ImageModalProps {
  items: ModalItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  labels: { close: string; previous: string; next: string };
}

// Foto ampliada: fecha com ESC, clique fora ou botão; setas do teclado navegam.
export default function ImageModal({ items, index, onIndex, onClose, labels }: ImageModalProps) {
  const [loaded, setLoaded] = useState<string | null>(null);
  const item = items[index];
  const many = items.length > 1;
  const go = (d: number) => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (many && e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (many && e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [index, items.length, many, onClose, onIndex]);

  useEffect(() => {
    motion.lenis?.stop();
    document.body.style.overflow = 'hidden';
    return () => { motion.lenis?.start(); document.body.style.overflow = ''; };
  }, []);

  if (!item) return null;
  return createPortal(
    <div className="mod" role="dialog" aria-modal="true" aria-label={item.caption} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mod-top">
        <span>{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
        <button type="button" onClick={onClose} aria-label={labels.close}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <div className="mod-stage" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        {loaded !== item.src && <div className="mod-spin"><i /></div>}
        <div className="pimg" key={item.src}>
          <Image src={item.src} alt={item.caption} fill sizes="100vw" quality={90} className="cover" onLoad={() => setLoaded(item.src)}
            style={{ opacity: loaded === item.src ? 1 : 0, transition: 'opacity .4s' }} />
        </div>
      </div>
      <div className="mod-bot">
        <p>{item.caption}</p>
        {many && (
          <div className="mod-nav">
            <button type="button" onClick={() => go(-1)} aria-label={labels.previous}><ArrowLeft /></button>
            <button type="button" onClick={() => go(1)} aria-label={labels.next}><Arrow size={18} /></button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
