import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Residential Cleaning | Dandevan Cleaning Group',
  description: 'Professional residential cleaning services in Nottingham. We provide deep cleaning, regular recurring, and end-of-tenancy cleans.',
};

export default function ResidentialCleaningPage() {
  const features = [
    'Deep cleaning of all rooms',
    'Regular/recurring schedules available',
    'End-of-tenancy cleaning',
    'Move-in / move-out cleans',
    'Eco-friendly products used',
    'Fully vetted and insured staff'
  ];

  const benefits = [
    'More free time for yourself and your family',
    'A healthier living environment',
    'Consistent, high-quality results',
    'Peace of mind with trusted professionals'
  ];

  return (
    <>
      <HeroSection
        variant="page"
        title="Residential Cleaning"
        subtitle="Make your home sparkle with our reliable, detail-oriented residential cleaning services."
        backgroundImage="/images/residential_cleaning.png"
      />
      
      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold font-poppins mb-6">Your Home, Cleaned Your Way</h2>
            <p className="text-lg text-slate-600 mb-8">
              We understand that your home is your sanctuary. Our residential cleaning team brings meticulous attention to detail to every room, ensuring your space is not just clean, but truly refreshed. Whether you need a one-off deep clean or a regular maintenance schedule, we tailor our services to fit your lifestyle.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">What's Included:</h3>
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
                src="/images/residential_cleaning.png" 
                alt="Residential Cleaning Services" 
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-slate-50">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold font-poppins mb-6">The Benefits of Professional Cleaning</h2>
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

      <ProcessSection />

      <CTASection
        title="Ready for a Spotless Home?"
        subtitle="Get a free, no-obligation quote today and let us handle the dirty work."
        buttonText="Get a Quote"
        buttonLink="/contact"
      />
    </>
  );
}
