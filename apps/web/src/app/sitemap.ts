import type { MetadataRoute } from 'next';
import { getBlogPosts, getCourses, getJobs, getLandingPages } from '@/lib/api';
import { SITE_URL } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, jobs, posts, landingPages] = await Promise.all([
    getCourses(),
    getJobs(),
    getBlogPosts(),
    getLandingPages(),
  ]);

  const now = new Date();
  const staticRoutes = [
    '',
    '/about',
    '/it-training',
    '/finance-training',
    '/placement',
    '/courses',
    '/careers',
    '/blog',
    '/contact',
    '/privacy',
    '/terms',
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: path === '' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '' ? 1 : 0.8,
    })),
    ...courses.map((c) => ({
      url: `${SITE_URL}/courses/${c.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...jobs.map((j) => ({
      url: `${SITE_URL}/careers/${j.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.publishedAt || now),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...landingPages.map((lp) => ({
      url: `${SITE_URL}/lp/${lp.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
