import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';

export const metadata: Metadata = {
  title: 'About Us | Dandevan Cleaning Group',
  description: 'Learn about Dandevan Cleaning Group, our mission, values, and experience in providing top-tier cleaning services in Nottingham.',
};

export default function AboutPage() {
  return (
    <>
      <HeroSection
        variant="page"
        title="About Dandevan"
        subtitle="Dedicated to providing pristine environments through professional, reliable cleaning services."
      />
      
      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={100}>
            <h2 className="text-3xl font-bold font-poppins mb-6">Our Story</h2>
            <div className="space-y-4 text-slate-600 text-lg">
              <p>
                Dandevan Cleaning Group was founded with a single mission: to provide unparalleled cleaning and support services to homes and businesses across Nottingham.
              </p>
              <p>
                What started as a small team of dedicated professionals has grown into a trusted partner for residential homeowners, commercial property managers, and Airbnb hosts.
              </p>
              <p>
                We believe that a clean environment is the foundation for a productive, healthy, and happy life. That's why we bring meticulous attention to detail to every job, large or small.
              </p>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={200} className="bg-slate-100 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold font-poppins mb-4">Our Core Values</h3>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Reliability</h4>
                  <p className="text-slate-600">We show up on time, every time, delivering consistent quality.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Excellence</h4>
                  <p className="text-slate-600">We don't cut corners; we clean them. High standards are our baseline.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Trust</h4>
                  <p className="text-slate-600">Fully vetted, insured, and professional staff in your space.</p>
                </div>
              </li>
            </ul>
          </AnimatedSection>
        </div>
      </SectionWrapper>
      
      <SectionWrapper className="bg-slate-50">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold font-poppins mb-4">By The Numbers</h2>
          <p className="text-slate-600">Our track record speaks for itself.</p>
        </AnimatedSection>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Years Experience', value: '10+' },
            { label: 'Happy Clients', value: '500+' },
            { label: 'Cleans Completed', value: '5,000+' },
            { label: 'Team Members', value: '25+' },
          ].map((stat, i) => (
            <AnimatedSection key={i} delay={i * 100} className="text-center p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </AnimatedSection>
          ))}
        </div>
      </SectionWrapper>

      <CTASection
        title="Experience the Dandevan Difference"
        subtitle="Let our expert team handle the cleaning so you can focus on what matters most."
        buttonText="Get in Touch"
        buttonLink="/contact"
      />
    </>
  );
}
