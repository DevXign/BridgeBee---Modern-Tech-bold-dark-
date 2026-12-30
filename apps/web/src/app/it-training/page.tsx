import Image from 'next/image';
import Link from 'next/link';
import { CourseBentoGrid } from '@/components/CourseBentoGrid';
import { JsonLd } from '@/components/JsonLd';
import { RoadmapTabs } from '@/components/RoadmapTabs';
import { getCourses, getProjects } from '@/lib/api';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'IT Training in Bengaluru | Java, Python, Cloud, AI & ML | BridgeBee',
  description:
    'Hands-on IT courses in Bengaluru: Java Full Stack, Python, Salesforce, Web Development, Software Testing, AI & ML, Data Engineering, and AWS & Cloud.',
  path: '/it-training',
  keywords: [
    'IT training Bengaluru',
    'Java Full Stack course Bangalore',
    'Python training Bengaluru',
    'Salesforce training Bangalore',
    'AWS Cloud course Bengaluru',
  ],
});

export default async function ItTrainingPage() {
  const [courses, projects] = await Promise.all([
    getCourses('it'),
    getProjects({ track: 'it' }),
  ]);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'IT Training', path: '/it-training' },
        ])}
      />
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050507] py-16 text-white sm:py-24">
        <Image
          src="/images/track-it.jpg"
          alt="IT engineering smoked glass circuit layers"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-65"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-transparent" />
        <div className="container-page relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-600/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200">
            Track 01 · IT Engineering
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">
            IT Training in <span className="text-cyan-accent">Bengaluru</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-zinc-300">
            Eight job-focused programs with code reviews, live builds, resume polish, and mock
            interviews.
          </p>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <CourseBentoGrid courses={courses} showFilters={false} initialTrack="it" />

        {projects.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
              Sample IT live projects
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {projects.map((p) => (
                <div key={p.slug} className="card-tech rounded-lg p-6">
                  <p className="font-mono text-[11px] text-violet-600 dark:text-cyan-accent">{p.type}</p>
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
          <RoadmapTabs heading="IT learning roadmap" />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Enquire for IT Batches</Link>
          <Link href="/finance-training" className="btn-secondary">Explore Finance Track</Link>
        </div>
      </section>
    </>
  );
}
