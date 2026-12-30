import Image from 'next/image';
import Link from 'next/link';
import { CourseBentoGrid } from '@/components/CourseBentoGrid';
import { JsonLd } from '@/components/JsonLd';
import { RoadmapTabs } from '@/components/RoadmapTabs';
import { getCourses, getProjects } from '@/lib/api';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Finance & Business Training in Bengaluru | BridgeBee',
  description:
    'Practical Finance & Business training in Bengaluru: Business Analyst, Financial Analyst, AP & AR, SAP FICO, and Banking & Finance Operations.',
  path: '/finance-training',
  keywords: [
    'SAP FICO training Bengaluru',
    'Financial Analyst course Bangalore',
    'Business Analyst training Bengaluru',
    'AP AR training Bangalore',
    'Banking Operations course Bengaluru',
  ],
});

export default async function FinanceTrainingPage() {
  const [courses, projects] = await Promise.all([
    getCourses('finance'),
    getProjects({ track: 'finance' }),
  ]);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Finance & Business Training', path: '/finance-training' },
        ])}
      />
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050507] py-16 text-white sm:py-24">
        <Image
          src="/images/track-finance.jpg"
          alt="Ascending smoked glass monoliths representing finance analytics"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-65"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-transparent" />
        <div className="container-page relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-accent/40 bg-cyan-accent/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200">
            Track 02 · Finance &amp; Business
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">
            Finance &amp; Business <span className="text-cyan-accent">Training</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-zinc-300">
            Five structured tracks taught through real accounting, modeling, ERP, and banking case
            studies.
          </p>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <CourseBentoGrid courses={courses} showFilters={false} initialTrack="finance" />

        {projects.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
              Sample finance case studies
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {projects.map((p) => (
                <div key={p.slug} className="card-tech rounded-lg p-6">
                  <p className="font-mono text-[11px] text-cyan-deep dark:text-cyan-accent">{p.type}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-zinc-950 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{p.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16">
          <RoadmapTabs heading="Finance career roadmap" />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Enquire for Finance Batches</Link>
          <Link href="/it-training" className="btn-secondary">Explore IT Track</Link>
        </div>
      </section>
    </>
  );
}
