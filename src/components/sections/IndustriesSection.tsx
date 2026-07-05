import { Building, Stethoscope, Store, Landmark, GraduationCap, Factory } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SectionWrapper } from '../shared/SectionWrapper';

const industries = [
  { name: 'Corporate Offices', icon: Building },
  { name: 'Healthcare Facilities', icon: Stethoscope },
  { name: 'Retail Spaces', icon: Store },
  { name: 'Financial Institutions', icon: Landmark },
  { name: 'Educational Centers', icon: GraduationCap },
  { name: 'Industrial Parks', icon: Factory },
];

export function IndustriesSection({ className }: { className?: string }) {
  return (
    <SectionWrapper className={cn('bg-white', className)}>
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-poppins text-primary mb-4">
          Industries We Serve
        </h2>
        <p className="text-lg text-gray-600">
          Our specialized cleaning teams have the expertise to maintain the highest standards across diverse commercial environments.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
        {industries.map((industry, i) => {
          const Icon = industry.icon;
          return (
            <div 
              key={i}
              className="flex flex-col items-center justify-center p-6 text-center border border-gray-100 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <div className="h-12 w-12 rounded-full bg-blue-100 text-secondary flex items-center justify-center mb-4">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-gray-900">{industry.name}</h3>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
