'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SectionWrapper } from '../shared/SectionWrapper';

const processSteps = [
  {
    number: 1,
    title: 'Enquire',
    description: 'Reach out for a free quote. We discuss your specific needs and schedule.',
  },
  {
    number: 2,
    title: 'Assess',
    description: 'We evaluate the space and create a tailored cleaning plan and checklist.',
  },
  {
    number: 3,
    title: 'Clean',
    description: 'Our vetted team executes the plan with precision and eco-friendly products.',
  },
  {
    number: 4,
    title: 'Inspect',
    description: 'We perform a quality check to ensure our rigorous standards are met.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const stepVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export function ProcessSection({ className }: { className?: string }) {
  return (
    <SectionWrapper animate={false} className={cn('bg-gray-50 overflow-hidden', className)}>
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold font-poppins text-primary mb-4">
          How We Work
        </h2>
        <p className="text-lg text-gray-600">
          Our streamlined 4-step process ensures a hassle-free experience and consistently impeccable results.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="relative max-w-5xl mx-auto"
      >
        {/* Desktop connecting line */}
        <div className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-1 bg-gray-200 rounded-full z-0">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1, ease: 'easeInOut', delay: 0.2 }}
            className="h-full bg-primary rounded-full"
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between relative z-10 gap-8 md:gap-0">
          {processSteps.map((step, index) => (
            <motion.div 
              key={step.number} 
              variants={stepVariants}
              className="flex md:flex-col items-start md:items-center relative w-full md:w-1/4"
            >
              {/* Mobile connecting line */}
              {index !== processSteps.length - 1 && (
                <div className="md:hidden absolute top-12 left-6 w-1 h-[calc(100%+2rem)] bg-gray-200 z-[-1]">
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: 'linear', delay: 0.2 + index * 0.15 }}
                    className="w-full bg-primary"
                  />
                </div>
              )}

              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-4 border-primary text-primary font-bold text-xl flex items-center justify-center mb-0 md:mb-6 shadow-sm z-10 mr-6 md:mr-0 transition-transform duration-300 hover:scale-110">
                {step.number}
              </div>
              
              <div className="md:text-center mt-1 md:mt-0 md:px-4">
                <h3 className="text-xl font-bold font-poppins text-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
