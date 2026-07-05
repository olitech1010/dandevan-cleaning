import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Commercial Cleaning | Dandevan Cleaning Group',
  description: 'Reliable commercial cleaning services for offices, retail spaces, and industrial facilities in Nottingham.',
};

export default function CommercialCleaningPage() {
  const features = [
    'Daily, weekly, or custom schedules',
    'Office and workspace sanitization',
    'Retail space cleaning',
    'Post-construction cleans',
    'Out-of-hours cleaning available',
    'Dedicated account management'
  ];

  const benefits = [
    'Boost employee productivity and morale',
    'Create a lasting first impression on clients',
    'Reduce workplace sickness',
    'Compliance with health and safety standards'
  ];

  return (
    <>
      <HeroSection
        variant="page"
        title="Commercial Cleaning"
        subtitle="Professional cleaning solutions to keep your business environment safe, healthy, and welcoming."
        backgroundImage="/images/commercial_cleaning.png"
      />
      
      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold font-poppins mb-6">A Clean Business is Good Business</h2>
            <p className="text-lg text-slate-600 mb-8">
              Your workspace is a reflection of your brand. We provide comprehensive commercial cleaning services designed to minimize disruption and maximize hygiene. From corporate offices to retail showrooms, our trained staff deliver consistent excellence, ensuring your premises always look their best.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Our Services Include:</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={200}>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image 
                src="/images/commercial_cleaning.png" 
                alt="Commercial Cleaning Services" 
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      <IndustriesSection />

      <SectionWrapper className="bg-slate-50">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold font-poppins mb-6">Why Partner With Us?</h2>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <AnimatedSection key={idx} delay={idx * 100} className="bg-white p-6 rounded-xl shadow-sm text-center border border-slate-100">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <p className="font-medium text-slate-800">{benefit}</p>
            </AnimatedSection>
          ))}
        </div>
      </SectionWrapper>

      <CTASection
        title="Elevate Your Workspace"
        subtitle="Contact us to arrange a site visit and receive a tailored commercial cleaning proposal."
        buttonText="Request Proposal"
        buttonLink="/contact"
      />
    </>
  );
}
