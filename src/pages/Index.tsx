import { useEffect } from 'react';
import AOS from 'aos';
import Header from '@/components/fintech/Header';
import Footer from '@/components/fintech/Footer';
import Hero from '@/components/fintech/Hero';
import Cta from '@/components/fintech/Cta';
import Faqs from '@/components/fintech/Faqs';
import { Section01, Section02 } from '@/components/fintech/sections';
import { Section03, Section04, Section05, Section07 } from '@/components/fintech/Section03to07';

const Index = () => {
  useEffect(() => {
    AOS.init({ once: true, disable: 'phone', duration: 700, easing: 'ease-out-cubic' });
  }, []);

  return (
    <>
      <Header />
      <main className="grow font-aspekta antialiased bg-background text-foreground font-[350]">
        <Hero />
        <Section01 />
        <Section02 />
        <Section03 />
        <Section04 />
        <Section05 />
        {/* Section06 (swiper) omitted in first pass; can be added with Swiper dep */}
        <Section07 />
        <Faqs />
        <Cta />
      </main>
      <Footer />
    </>
  );
};

export default Index;
