import React from 'react';
import Hero from '../sections/Hero';
import LogoMarquee from '../sections/LogoMarquee';
import ForWhoGrid from '../sections/ForWhoGrid';
import BigFeatures from '../sections/BigFeatures';
import FeatureGrid from '../sections/FeatureGrid';
import StatsStrip from '../sections/StatsStrip';
import CaseStudyGrid from '../sections/CaseStudyGrid';
import Testimonials from '../sections/Testimonials';
import CtaBanner from '../sections/CtaBanner';
import HowItWorks from '../sections/HowItWorks';

export default function Home() {
  return (
    <main>
      <Hero />
      <LogoMarquee />
      <StatsStrip />
      <HowItWorks />
      <ForWhoGrid />
      <BigFeatures />
      <FeatureGrid />
      <CaseStudyGrid />
      <Testimonials />
      <CtaBanner />
    </main>
  );
}
