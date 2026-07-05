import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { AnimatedSection } from './AnimatedSection';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  animate?: boolean;
}

export function SectionWrapper({
  children,
  className,
  containerClassName,
  id,
  animate = true,
}: SectionWrapperProps) {
  const content = (
    <div className={cn('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', containerClassName)}>
      {children}
    </div>
  );

  const section = (
    <section id={id} className={cn('py-16 md:py-24', className)}>
      {animate ? <AnimatedSection>{content}</AnimatedSection> : content}
    </section>
  );

  return section;
}
