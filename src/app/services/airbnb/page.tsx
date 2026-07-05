import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Airbnb & Short-Let Cleaning | Dandevan Cleaning Group',
  description: 'Fast, reliable turnaround cleaning for Airbnb and short-let properties in Nottingham. We ensure your property is always guest-ready.',
};

export default function AirbnbCleaningPage() {
  const features = [
    'Rapid turnaround times between bookings',
    'Comprehensive linen service',
    'Restocking of essential supplies',
    'Guest-ready inspection',
    'Damage reporting',
    'Flexible scheduling synced with your calendar'
  ];

  const benefits = [
    'More 5-star reviews from guests',
    'Zero stress between changeovers',
    'Maximized property occupancy',
    'Professional, hotel-standard presentation'
  ];

  return (
    <>
      <HeroSection
        variant="page"
        title="Airbnb & Short-Let Cleaning"
        subtitle="Ensure your guests always walk into a pristine, welcoming environment with our specialized turnaround services."
        backgroundImage="/images/airbnb_cleaning.png"
      />
      
      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold font-poppins mb-6">Always Guest-Ready</h2>
            <p className="text-lg text-slate-600 mb-8">
              In the short-let market, cleanliness is the number one factor in securing 5-star reviews. Our dedicated Airbnb turnaround team works quickly and efficiently to prepare your property for the next arrival. We don't just clean; we reset your space to hotel standards, ensuring every guest experiences perfection.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">The Turnaround Checklist:</h3>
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
                src="/images/airbnb_cleaning.png" 
                alt="Airbnb Turnaround Cleaning" 
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-slate-50">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold font-poppins mb-6">Why Hosts Choose Us</h2>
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
        title="Maximize Your Rental Returns"
        subtitle="Partner with us for reliable, high-quality turnarounds that keep your guests happy and your calendar full."
        buttonText="Discuss Your Property"
        buttonLink="/contact"
      />
    </>
  );
}
