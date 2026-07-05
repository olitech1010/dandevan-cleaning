'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AlertTriangle } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled error caught by boundary:', error);
  }, [error]);

  return (
    <SectionWrapper className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
        <AlertTriangle className="w-10 h-10 text-red-500" />
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold font-poppins text-slate-900 mb-4">
        Something went wrong
      </h1>
      
      <p className="text-lg text-slate-600 max-w-md mx-auto mb-8">
        We encountered an unexpected error while trying to load this page. Our team has been notified.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={() => reset()} size="lg" className="h-12 px-8">
          Try Again
        </Button>
        <Button asChild variant="outline" size="lg" className="h-12 px-8" onClick={() => window.location.href = '/'}>
          <a href="/">Return to Homepage</a>
        </Button>
      </div>
    </SectionWrapper>
  );
}
