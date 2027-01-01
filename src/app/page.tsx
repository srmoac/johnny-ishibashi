import Hero from '@/components/home/Hero';
import { KineticLanguages, Marquee, Numbers, Specialties, Rakuten, Film, TestimonialsSlider, CtaGrow } from '@/components/home/Sections';
import Caminhos from '@/demo/Caminhos';

export default function Home() {
  return (
    <>
      <Hero />
      <KineticLanguages />
      <Marquee />
      <Caminhos />
      <Numbers />
      <Specialties />
      <Rakuten />
      <Film />
      <TestimonialsSlider />
      <CtaGrow />
    </>
  );
}
