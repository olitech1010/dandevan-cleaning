import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { SectionWrapper } from '@/components/shared/SectionWrapper';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { createClient } from '@/lib/supabase/server';
import { CalendarDays, User } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from('blog_posts')
    .select('title, seo_title, seo_description')
    .eq('slug', resolvedParams.slug)
    .single();

  if (!post) {
    return {
      title: 'Post Not Found | Dandevan Cleaning Group',
    };
  }

  return {
    title: post.seo_title || `${post.title} | Dandevan Cleaning Group`,
    description: post.seo_description || `Read ${post.title} on the Dandevan Cleaning Group blog.`,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const supabase = await createClient();
  
  const { data: post, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', resolvedParams.slug)
    .single();

  if (error || !post) {
    notFound();
  }

  return (
    <>
      <article>
        {/* Minimal Hero for Blog Post */}
        <div className="bg-slate-50 pt-32 pb-16 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-6 text-sm text-slate-500 mb-6">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4" />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-GB', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </time>
              </div>
              {post.author && (
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
                </div>
              )}
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold font-poppins text-slate-900 mb-8 leading-tight">
              {post.title}
            </h1>
          </div>
        </div>

        <SectionWrapper className="bg-white !pt-0">
          <AnimatedSection className="max-w-3xl mx-auto">
            {post.cover_image && (
              <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-12 -mt-8 shadow-lg">
                <Image 
                  src={post.cover_image} 
                  alt={post.title} 
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}
            
            <div 
              className="prose prose-lg prose-slate max-w-none prose-headings:font-poppins prose-a:text-primary hover:prose-a:text-primary/80"
              dangerouslySetInnerHTML={{ __html: post.body }} 
            />
            
            <div className="mt-16 pt-8 border-t border-slate-200">
              <Button asChild variant="outline">
                <Link href="/blog">
                  ← Back to Blog
                </Link>
              </Button>
            </div>
          </AnimatedSection>
        </SectionWrapper>
      </article>
    </>
  );
}
