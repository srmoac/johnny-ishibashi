import Hero from '@/components/home/Hero';
import { KineticLanguages, Marquee, Numbers, Specialties, Rakuten, Film, TestimonialsSlider, CtaGrow } from '@/components/home/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <KineticLanguages />
      <Marquee />
      <Numbers />
      <Specialties />
      <Rakuten />
      <Film />
      <TestimonialsSlider />
      <CtaGrow />
    </>
  );
}
