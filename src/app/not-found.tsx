import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <SectionWrapper className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <SearchX className="w-10 h-10 text-slate-400" />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold font-poppins text-slate-900 mb-4">
        Page Not Found
      </h1>
      
      <p className="text-lg text-slate-600 max-w-md mx-auto mb-8">
        We couldn't find the page you were looking for. It might have been moved or doesn't exist.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button asChild size="lg" className="h-12 px-8">
          <Link href="/">Return to Homepage</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-12 px-8">
          <Link href="/services">View Our Services</Link>
        </Button>
      </div>
    </SectionWrapper>
  );
}
