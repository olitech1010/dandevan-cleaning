import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SectionWrapper } from '../shared/SectionWrapper';
import { Check } from 'lucide-react';

interface AboutPreviewProps {
  className?: string;
}

export function AboutPreview({ className }: AboutPreviewProps) {
  return (
    <SectionWrapper className={cn('bg-white', className)} id="about-preview">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-primary mb-4">
              More Than Just a Cleaning Service
            </h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Based in Nottingham, Dandevan Cleaning Services is built on a foundation of trust, reliability, and an uncompromising attention to detail.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We understand that inviting someone into your home or business requires confidence. That&apos;s why our entire process—from initial enquiry to final inspection—is designed to provide you with peace of mind and pristine results.
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {[
              'Fully insured and vetted professionals',
              'Consistent, high-quality standards',
              'Eco-friendly product options available',
              'Flexible scheduling to suit your lifestyle',
            ].map((item, i) => (
              <li key={i} className="flex items-start text-gray-700">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-50 text-green-600 flex items-center justify-center mr-3 mt-0.5">
                  <Check className="h-4 w-4" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Button asChild size="lg" className="h-12 px-8 text-base">
            <Link href="/about">Read our full story</Link>
          </Button>
        </div>

        <div className="order-1 lg:order-2 relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-gray-100">
          <Image
            src="/images/residential_cleaning.png"
            alt="Dandevan cleaning team at work"
            fill
            className="object-cover"
          />
          {/* Subtle gradient overlay to make it look premium */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/10 to-transparent mix-blend-multiply" />
        </div>
      </div>
    </SectionWrapper>
  );
}
