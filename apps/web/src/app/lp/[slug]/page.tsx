import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { BRAND } from '@bridgebee/shared';
import { EnquiryForm } from '@/components/EnquiryForm';
import { HiringForm } from '@/components/HiringForm';
import { getLandingPageBySlug, getLandingPages } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

export async function generateStaticParams() {
  const pages = await getLandingPages();
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getLandingPageBySlug(slug);
  if (!page) {
    return buildMetadata({
      title: 'Campaign Not Found | BridgeBee',
      description: 'Requested campaign page could not be found.',
      path: `/lp/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: `/lp/${page.slug}`,
  });
}

export default async function LandingCampaignPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getLandingPageBySlug(slug);
  if (!page) notFound();

  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-violet-600/20 blur-[110px]"
      />
      <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <span className="code-pill">{page.badge}</span>
          <h1 className="font-display text-4xl font-bold leading-[1.06] text-slate-900 dark:text-white sm:text-6xl">
            {page.headline}
          </h1>
          <p className="max-w-xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
            {page.subheadline}
          </p>

          <ul className="grid gap-3 sm:grid-cols-2">
            {page.highlights.map((item) => (
              <li key={item} className="card-tech flex items-start gap-2.5 p-4 text-sm text-slate-800 dark:text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs text-slate-500 dark:text-slate-400">{BRAND.disclaimer}</p>
        </div>

        <div className="lg:col-span-5">
          {page.track === 'placement' ? (
            <HiringForm />
          ) : (
            <EnquiryForm
              heading={page.ctaLabel}
              submitLabel={page.ctaLabel}
              defaultCourse={
                page.track === 'finance'
                  ? 'SAP FICO Functional Training'
                  : 'Java Full Stack Development'
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
