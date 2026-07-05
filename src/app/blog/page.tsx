import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { HeroSection } from '@/components/sections/HeroSection';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { createClient } from '@/lib/supabase/server';
import { CalendarDays, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog & News | Dandevan Cleaning Group',
  description: 'Cleaning tips, company updates, and news from the Dandevan Cleaning Group team.',
};

export default async function BlogListingPage() {
  const supabase = await createClient();
  const { data: posts, error } = await supabase
    .from('blog_posts')
    .select('id, title, slug, excerpt, date, cover_image')
    .order('date', { ascending: false });

  return (
    <>
      <HeroSection
        variant="page"
        title="Blog & Insights"
        subtitle="Expert cleaning tips, industry news, and updates from our team."
      />
      
      <SectionWrapper className="bg-slate-50 min-h-[50vh]">
        {!posts || posts.length === 0 ? (
          <div className="text-center max-w-lg mx-auto py-20">
            <h2 className="text-2xl font-bold font-poppins mb-4">Coming Soon</h2>
            <p className="text-slate-600 mb-8">We are currently working on some great articles for you. Check back later!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <AnimatedSection key={post.id} delay={idx * 100}>
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 h-full flex flex-col transition-shadow hover:shadow-md">
                    <div className="relative h-48 w-full bg-slate-200 overflow-hidden">
                      {post.cover_image ? (
                        <Image 
                          src={post.cover_image} 
                          alt={post.title} 
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                          <span className="text-primary/40 font-semibold">Dandevan</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                        <CalendarDays className="w-4 h-4" />
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString('en-GB', { 
                            day: 'numeric', 
                            month: 'long', 
                            year: 'numeric' 
                          })}
                        </time>
                      </div>
                      
                      <h3 className="text-xl font-bold font-poppins mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-slate-600 mb-6 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center text-primary font-medium mt-auto group-hover:underline">
                        Read More <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </article>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        )}
      </SectionWrapper>
    </>
  );
}
