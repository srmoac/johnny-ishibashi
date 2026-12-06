'use client';

import Mask from '@/components/motion/Mask';

// Abertura das páginas internas: título que sobe palavra por palavra + número gigante ao fundo.
export default function PageHero({ tag, title, description, index }: { tag: string; title: string; description: string; index: string }) {
  return (
    <section className="pg-hero">
      <span className="pg-idx" aria-hidden="true">{index}</span>
      <div>
        <div className="tag" data-r>{tag}</div>
        <Mask as="h1" className="pg-title" text={title} />
      </div>
      <p className="pg-desc" data-r>{description}</p>
    </section>
  );
}
