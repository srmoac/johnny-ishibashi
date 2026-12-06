import Image from 'next/image';

// Foto que preenche o bloco (usada em todos os quadros animados).
export default function Pic({ src, alt, sizes = '100vw', priority = false, quality }: { src: string; alt: string; sizes?: string; priority?: boolean; quality?: number }) {
  return (
    <div className="pimg">
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className="cover" />
    </div>
  );
}
