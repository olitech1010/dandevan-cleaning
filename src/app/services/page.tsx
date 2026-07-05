import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { CTASection } from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Our Services | Dandevan Cleaning Group',
  description: 'Explore our range of professional cleaning and support services, including residential, commercial, Airbnb, and specialized support.',
};

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        variant="page"
        title="Our Services"
        subtitle="Comprehensive cleaning solutions tailored to your unique needs."
      />
      <ServicesGrid />
      <CTASection
        title="Not sure what you need?"
        subtitle="Contact our friendly team to discuss your specific requirements and get a custom quote."
        buttonText="Contact Us"
        buttonLink="/contact"
      />
    </>
  );
}
