import Link from 'next/link';
import { ArrowUpRight, Briefcase, MapPin } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { getJobs } from '@/lib/api';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Careers & Open Jobs in Bengaluru | BridgeBee',
  description:
    'Browse open IT, Finance & Business, and non-IT job opportunities in Bengaluru and apply securely with your PDF or DOCX resume.',
  path: '/careers',
});

export default async function CareersPage() {
  const jobs = await getJobs();

  return (
    <section className="container-page py-14 sm:py-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ])}
      />

      <div className="max-w-3xl">
        <span className="code-pill">careers.open_roles</span>
        <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          Open Roles.
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          IT and Finance openings in Bengaluru. Resumes are stored privately and reviewed only by
          our recruitment team.
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="card-tech mt-10 p-8 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No open listings right now. Check back soon or reach out via our contact form.
          </p>
          <Link href="/contact" className="btn-primary mt-5">Send an Enquiry</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <Link
              key={job.slug}
              href={`/careers/${job.slug}`}
              className="group card-tech-interactive flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-violet-600 dark:text-cyan-300">
                    {job.department} • {job.experienceLevel}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-cyan-400" />
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {job.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{job.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {job.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5" /> {job.workMode}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
