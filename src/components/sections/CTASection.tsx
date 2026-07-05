import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SectionWrapper } from '../shared/SectionWrapper';
import { ArrowRight } from 'lucide-react';

export function CTASection({ className }: { className?: string }) {
  return (
    <SectionWrapper 
      className={cn('py-16 md:py-24', className)}
      containerClassName="bg-primary rounded-3xl relative overflow-hidden"
    >
      {/* Decorative gradient elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-blue-800 opacity-50 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-700 opacity-40 blur-3xl" />
      
      <div className="relative z-10 px-6 py-16 md:px-12 md:py-20 text-center max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">
          Ready for a Cleaner Space?
        </h2>
        <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
          Contact us today for a free, no-obligation quote. Discover the difference professional, reliable cleaning can make to your home or business.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button asChild size="lg" className="h-14 px-8 text-lg bg-white text-primary hover:bg-gray-100 font-semibold group">
            <Link href="/contact">
              Get a Free Quote
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 px-8 text-lg border-blue-400 text-white hover:bg-blue-800 hover:text-white hover:border-blue-300 transition-colors">
            <Link href="/services">
              View Services
            </Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
