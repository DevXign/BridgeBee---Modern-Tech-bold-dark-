import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { getBlogPosts } from '@/lib/api';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Blog & Career Guides | BridgeBee Bengaluru',
  description:
    'Short, practical guides on IT interviews, finance career tracks, ATS resumes, and hiring in Bengaluru.',
  path: '/blog',
});

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="container-page py-14 sm:py-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <div className="max-w-3xl">
        <span className="code-pill">blog.articles</span>
        <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          Guides &amp; Notes.
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Short reads for freshers, career switchers, and hiring managers in Bengaluru.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group card-tech-interactive flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-violet-600 dark:text-cyan-300">
                  {post.category}
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-cyan-400" />
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
            </div>
            <p className="mt-5 font-mono text-[11px] text-slate-500">
              {post.publishedAt} • {post.readingTime}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
