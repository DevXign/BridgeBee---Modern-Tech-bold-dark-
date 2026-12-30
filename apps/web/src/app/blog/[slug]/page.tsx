import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { getBlogPostBySlug, getBlogPosts } from '@/lib/api';
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: 'Article Not Found | BridgeBee',
      description: 'Requested article could not be found.',
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: post.seoTitle || `${post.title} | BridgeBee`,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="container-page max-w-3xl py-12 sm:py-16">
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 hover:text-cyan-400 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to blog
      </Link>

      <header className="mt-6">
        <span className="code-pill">{post.category}</span>
        <h1 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-3 font-mono text-xs text-slate-500">
          {post.publishedAt} • {post.readingTime}
        </p>
      </header>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        {post.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="card-tech mt-12 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Want to talk through your track?
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Book a quick call with our Bengaluru team.
          </p>
        </div>
        <Link href="/contact" className="btn-primary shrink-0">Enquire Now</Link>
      </div>
    </article>
  );
}
