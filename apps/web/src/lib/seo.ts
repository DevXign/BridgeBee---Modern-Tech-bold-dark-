import type { Metadata } from 'next';
import { BRAND, type BlogPostDTO, type CourseDTO, type JobDTO } from '@bridgebee/shared';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000';

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    robots: opts.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: `${BRAND.name} — ${BRAND.tagline}`,
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
    },
  };
}

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      'IT, Finance & Business training and placement services in Bengaluru for freshers, professionals, and career switchers.',
    url: SITE_URL,
    telephone: BRAND.phoneRaw,
    email: BRAND.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    areaServed: ['Bengaluru', 'Bangalore', 'India'],
    openingHours: 'Mo-Sa 09:30-19:00',
  };
}

export function courseJsonLd(course: CourseDTO) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.summary,
    provider: {
      '@type': 'Organization',
      name: BRAND.name,
      sameAs: SITE_URL,
    },
    url: `${SITE_URL}/courses/${course.slug}`,
    courseCode: course.code,
    educationalLevel: course.level,
    teaches: course.tools,
    ...(course.feeInr !== null
      ? {
          offers: {
            '@type': 'Offer',
            category: 'Training',
            priceCurrency: 'INR',
            price: course.feeInr,
          },
        }
      : {}),
  };
}

export function jobPostingJsonLd(job: JobDTO) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: `${job.summary} Responsibilities: ${job.responsibilities.join('; ')}. Requirements: ${job.requirements.join('; ')}.`,
    datePosted: job.createdAt ? new Date(job.createdAt).toISOString().split('T')[0] : '2026-12-01',
    validThrough: job.closingDate || undefined,
    employmentType: job.employmentType,
    hiringOrganization: {
      '@type': 'Organization',
      name: BRAND.name,
      sameAs: SITE_URL,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location,
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    ...(job.workMode === 'Remote' ? { jobLocationType: 'TELECOMMUTE' } : {}),
  };
}

export function articleJsonLd(post: BlogPostDTO) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: BRAND.name,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND.name,
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
