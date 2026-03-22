import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { blogPosts, getBlogPost } from '@/constants/blogPosts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, User, Clock } from 'lucide-react';

type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <article className="pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-[#00A9B0] text-white">{post.category}</Badge>
              <div className="flex items-center text-gray-500 text-sm gap-3">
                <span className="flex items-center gap-1">
                  <Calendar size={16} /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <User size={16} /> {post.author}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={16} /> {post.readTime}
                </span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0B1A30] leading-tight">
              {post.title}
            </h1>
          </div>

          <div className="relative w-full h-80 md:h-[420px] mb-8 overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 900px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/contact">Talk to Us</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/blog">Back to Blog</Link>
            </Button>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
