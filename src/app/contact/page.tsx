import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ContactForm } from '@/components/forms/ContactForm';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Dandevan Cleaning Group',
  description: 'Get in touch with Dandevan Cleaning Group for professional cleaning quotes in Nottingham.',
};

export default function ContactPage() {
  return (
    <>
      <HeroSection
        variant="page"
        title="Contact Us"
        subtitle="We're here to help. Reach out for a custom quote or to discuss your cleaning needs."
      />
      
      <SectionWrapper className="bg-slate-50">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <AnimatedSection className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold font-poppins mb-6">Get in Touch</h2>
              <p className="text-slate-600 mb-8">
                Fill out the form and our team will get back to you within 24 hours. For urgent inquiries, please call us directly.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Phone</h4>
                  <a href="tel:+447000000000" className="text-slate-600 hover:text-primary transition-colors">07000 000000</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Email</h4>
                  <a href="mailto:info@dandevancleaninggroup.co.uk" className="text-slate-600 hover:text-primary transition-colors">info@dandevancleaninggroup.co.uk</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Location</h4>
                  <p className="text-slate-600">Nottingham, UK<br/>Serving the wider East Midlands area</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Working Hours</h4>
                  <p className="text-slate-600">Mon-Fri: 8am - 6pm<br/>Sat-Sun: By appointment</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={200} className="lg:col-span-2">
            <ContactForm />
          </AnimatedSection>

        </div>
      </SectionWrapper>
    </>
  );
}
