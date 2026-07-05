import Link from 'next/link';
import { Home, Building2, Key, HeartHandshake, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SectionWrapper } from '../shared/SectionWrapper';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
}

const services: ServiceItem[] = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    description: 'Detailed, reliable cleaning for your home, tailored to your schedule and preferences.',
    href: '/services/residential',
    icon: Home,
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    description: 'Professional workspace maintenance ensuring a pristine environment for your team and clients.',
    href: '/services/commercial',
    icon: Building2,
  },
  {
    id: 'airbnb',
    title: 'Airbnb & Short-Let',
    description: 'Fast-turnaround, high-standard cleans to guarantee 5-star reviews from your guests.',
    href: '/services/airbnb',
    icon: Key,
  },
  {
    id: 'support',
    title: 'Support Services',
    description: 'Compassionate assistance for the elderly and disabled, blending care with cleanliness.',
    href: '/services/support',
    icon: HeartHandshake,
  },
];

export function ServicesGrid({ className }: { className?: string }) {
  return (
    <SectionWrapper className={cn('bg-gray-50', className)} id="services">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-poppins text-primary mb-4">Our Core Services</h2>
        <p className="text-lg text-gray-600">
          Professional, reliable cleaning tailored to your exact needs across Nottingham and surrounding areas.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Link 
              key={service.id} 
              href={service.href}
              className="group block bg-white p-6 rounded-lg border border-gray-200 shadow-sm transition-all duration-150 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="h-12 w-12 rounded-lg bg-blue-50 text-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold font-poppins text-primary mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {service.description}
              </p>
              <div className="flex items-center text-secondary font-medium group-hover:text-primary transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
