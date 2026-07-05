import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SectionWrapper } from '../shared/SectionWrapper';

const testimonials = [
  {
    quote: "Dandevan's team transformed our office space. Their attention to detail is unmatched, and our employees have definitely noticed the difference.",
    name: "Sarah Jenkins",
    role: "Office Manager, TechCorp",
  },
  {
    quote: "Reliable, thorough, and always professional. Having them handle our Airbnb turnovers has resulted in straight 5-star reviews for cleanliness.",
    name: "David Chen",
    role: "Property Investor",
  },
  {
    quote: "We use their support services for my elderly mother. The team is so compassionate and the house is always spotless. Absolute peace of mind.",
    name: "Emma Williams",
    role: "Residential Client",
  },
];

export function TestimonialsSection({ className }: { className?: string }) {
  return (
    <SectionWrapper className={cn('bg-white', className)}>
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-poppins text-primary mb-4">
          What Our Clients Say
        </h2>
        <p className="text-lg text-gray-600">
          Don&apos;t just take our word for it. Here&apos;s what people across Nottingham have to say about our services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, i) => (
          <div 
            key={i}
            className="bg-gray-50 rounded-xl p-8 border border-gray-100 relative"
          >
            <Quote className="absolute top-6 left-6 h-8 w-8 text-blue-100 rotate-180" />
            <div className="relative z-10">
              <p className="text-gray-700 italic mb-6 leading-relaxed pt-4">
                &quot;{testimonial.quote}&quot;
              </p>
              <div>
                <p className="font-semibold text-primary font-poppins">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
