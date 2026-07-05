import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnimatedSection } from '../shared/AnimatedSection';

interface HeroSectionProps {
  variant?: 'home' | 'page';
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
  className?: string;
}

export function HeroSection({
  variant = 'home',
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundImage,
  className,
}: HeroSectionProps) {
  const heroImage = backgroundImage || (variant === 'home' ? '/images/hero_cleaning.png' : undefined);

  if (variant === 'page') {
    return (
      <section className={cn('relative py-16 md:py-24 bg-primary text-white overflow-hidden', className)}>
        {heroImage && (
          <div className="absolute inset-0 z-0">
            <Image
              src={heroImage}
              alt={title}
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/80" />
          </div>
        )}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h1 className="text-3xl md:text-5xl font-bold font-poppins tracking-tight mb-4">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl">
                {subtitle}
              </p>
            )}
          </AnimatedSection>
        </div>
      </section>
    );
  }

  return (
    <section className={cn('relative min-h-[90vh] flex items-center pt-20 pb-16 md:py-32 bg-primary text-white overflow-hidden', className)}>
      {heroImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="Hero Background"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/70 to-blue-800/80" />
        </div>
      )}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <AnimatedSection>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-poppins tracking-tight mb-6 leading-[1.1]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg md:text-xl lg:text-2xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
            {ctaText && ctaLink && (
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="text-base h-12 px-8">
                  <Link href={ctaLink}>{ctaText}</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-base h-12 px-8 text-white border-white hover:bg-white hover:text-primary">
                  <Link href="/services">Our Services</Link>
                </Button>
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
