import SEO from '../components/SEO';
import React from 'react';
import {
  HeroSection,
  SliderSection,
  PainPoint,
  TaxAdvantage,
  Expertise,
  Products,
  HowWeWork,
  Stats,
  ClientRetention,
  TaxBanner,
} from '../components/landing';

const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="MADLABS builds high-performance digital infrastructure with a focus on clean, typed, and tested code."
      />
      <HeroSection />
      <SliderSection />
      <PainPoint />
      <TaxAdvantage />
      <Expertise />
      <Products />
      <HowWeWork />
      <Stats />
      <ClientRetention />
      <TaxBanner />
    </>
  );
};

export default Home;
