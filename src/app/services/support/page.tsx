import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Support Services | Dandevan Cleaning Group',
  description: 'Comprehensive support services in Nottingham including laundry, ironing, home organizing, and household management.',
};

export default function SupportServicesPage() {
  const features = [
    'Laundry and ironing services',
    'Home organizing and decluttering',
    'Shopping and errands',
    'General household management',
    'Customized support plans',
    'Trusted, vetted professionals'
  ];

  const benefits = [
    'Reclaim hours of your week',
    'Reduce daily stress and overwhelm',
    'Enjoy a perfectly organized home',
    'Dependable help when you need it most'
  ];

  return (
    <>
      <HeroSection
        variant="page"
        title="Support Services"
        subtitle="Beyond cleaning. We offer comprehensive household support to make your daily life easier and more organized."
        backgroundImage="/images/support_services.png"
      />
      
      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold font-poppins mb-6">Your Extra Pair of Hands</h2>
            <p className="text-lg text-slate-600 mb-8">
              Modern life is busy, and sometimes cleaning isn't the only chore piling up. Our support services are designed to take the weight off your shoulders. From tackling the ironing pile to organizing chaotic cupboards, our team provides the practical help you need to maintain a smooth-running household.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">How We Can Help:</h3>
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
                src="/images/support_services.png" 
                alt="Household Support Services" 
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-slate-50">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold font-poppins mb-6">The Value of Support</h2>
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
        title="Ready for Some Help?"
        subtitle="Contact us today to discuss how our support services can simplify your life."
        buttonText="Get Support"
        buttonLink="/contact"
      />
    </>
  );
}
