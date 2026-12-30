import Link from 'next/link';
import { BRAND, STRENGTHS } from '@bridgebee/shared';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About Us | BridgeBee Bengaluru',
  description:
    'Learn how BridgeBee delivers practical IT, Finance & Business training and honest recruitment services in Bengaluru.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <section className="container-page py-14 sm:py-20">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />

      <div className="max-w-3xl">
        <span className="code-pill">about.bridgebee</span>
        <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          Training built around real hiring bars.
        </h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          {BRAND.name} is a Bengaluru-based training and placement company serving freshers,
          working professionals, and career switchers across IT and Finance.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="card-tech p-6">
          <p className="font-mono text-xs text-violet-600 dark:text-cyan-400">01_PRACTICAL</p>
          <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
            Skill first.
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Hands-on labs, live projects, and domain case studies replace passive theory.
          </p>
        </div>
        <div className="card-tech p-6">
          <p className="font-mono text-xs text-violet-600 dark:text-cyan-400">02_HONEST</p>
          <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
            Zero fake promises.
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            We focus on preparation, mentorship, and interview access—never misleading job
            guarantees.
          </p>
        </div>
        <div className="card-tech p-6">
          <p className="font-mono text-xs text-violet-600 dark:text-cyan-400">03_CONNECTED</p>
          <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
            Both sides of hiring.
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Active IT &amp; non-IT recruitment keeps our coaching aligned with employer expectations.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Core strengths
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STRENGTHS.map((s) => (
            <div key={s.title} className="card-tech p-4">
              <p className="font-mono text-[11px] text-violet-600 dark:text-cyan-400">{s.code}</p>
              <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                {s.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{s.summary}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/courses" className="btn-primary">Explore Courses</Link>
        <Link href="/contact" className="btn-secondary">Talk to Us</Link>
      </div>
    </section>
  );
}
