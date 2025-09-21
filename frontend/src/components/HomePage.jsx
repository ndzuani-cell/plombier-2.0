import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import ServicesSection from './ServicesSection';
import StatsSection from './StatsSection';
import ProcessSection from './ProcessSection';
import CTASection from './CTASection';
import ClientTypesSection from './ClientTypesSection';
import TestimonialsSection from './TestimonialsSection';
import BlogSection from './BlogSection';
import Footer from './Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <CTASection />
      <ClientTypesSection />
      <TestimonialsSection />
      <BlogSection />
      <Footer />
    </div>
  );
};

export default HomePage;