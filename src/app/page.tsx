import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Dandevan Cleaning Group | Professional Cleaning Services',
  description: 'Dandevan is a professional cleaning and support services company based in Nottingham, UK. We offer residential, commercial, Airbnb, and support services.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection
        variant="home"
        title="Impeccable Cleaning for Every Space"
        subtitle="Professional residential, commercial, and Airbnb cleaning services across Nottingham. We handle the mess so you don't have to."
        ctaText="Get a Quote"
        ctaLink="/contact"
        backgroundImage="/images/hero_cleaning.png"
      />
      <ServicesGrid />
      <AboutPreview />
      <ProcessSection />
      <IndustriesSection />
      <TestimonialsSection />
      <CTASection
        title="Ready for a Cleaner Space?"
        subtitle="Contact us today to get a customized quote for your specific needs."
        buttonText="Get a Free Quote"
        buttonLink="/contact"
      />
    </>
  );
}
