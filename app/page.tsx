import { Hero } from '@/components/sections/hero';
import { Stats } from '@/components/sections/stats';
import { About } from '@/components/sections/about';
import { Courses } from '@/components/sections/courses';
import { Services } from '@/components/sections/services';
import { Portfolio } from '@/components/sections/portfolio';
import { Testimonials } from '@/components/sections/testimonials';
import { FAQ } from '@/components/sections/faq';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Courses />
      <Services />
      <Portfolio />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
