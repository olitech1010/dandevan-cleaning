import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const supabase = await createClient();
  const { data: service } = await supabase
    .from('services')
    .select('title, seo_title, seo_description')
    .eq('slug', resolvedParams.slug)
    .single();

  if (!service) {
    return {
      title: 'Service Not Found | Dandevan Cleaning Group',
    };
  }

  return {
    title: service.seo_title || `${service.title} | Dandevan Cleaning Group`,
    description: service.seo_description || `Professional ${service.title.toLowerCase()} services in Nottingham.`,
  };
}

export default async function DynamicServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const supabase = await createClient();
  
  const { data: service, error } = await supabase
    .from('services')
    .select('*')
    .eq('slug', resolvedParams.slug)
    .single();

  if (error || !service) {
    notFound();
  }

  const features = service.features || [];
  const benefits = service.benefits || [];

  return (
    <>
      <HeroSection
        variant="page"
        title={service.title}
        subtitle={service.description}
      />
      
      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <AnimatedSection>
            <h2 className="text-3xl font-bold font-poppins mb-6">About This Service</h2>
            <div className="prose prose-slate max-w-none mb-8" dangerouslySetInnerHTML={{ __html: service.content || `<p>${service.description}</p>` }} />
          </AnimatedSection>
          
          <AnimatedSection delay={200}>
            {features.length > 0 && (
              <div className="bg-slate-50 p-8 rounded-2xl mb-8">
                <h3 className="text-xl font-semibold mb-6">What's Included:</h3>
                <ul className="space-y-4">
                  {features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {benefits.length > 0 && (
              <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
                <h3 className="text-xl font-semibold mb-6">Key Benefits:</h3>
                <ul className="space-y-4">
                  {benefits.map((benefit: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-slate-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </AnimatedSection>
        </div>
      </SectionWrapper>

      <ProcessSection />

      <CTASection
        title={`Need ${service.title}?`}
        subtitle="Contact us today to discuss your requirements and get a custom quote."
        buttonText="Get a Quote"
        buttonLink="/contact"
      />
    </>
  );
}
