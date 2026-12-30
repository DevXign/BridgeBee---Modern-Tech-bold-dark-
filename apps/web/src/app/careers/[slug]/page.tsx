import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, MapPin } from 'lucide-react';
import { JobApplicationForm } from '@/components/JobApplicationForm';
import { JsonLd } from '@/components/JsonLd';
import { getJobBySlug, getJobs } from '@/lib/api';
import { breadcrumbJsonLd, buildMetadata, jobPostingJsonLd } from '@/lib/seo';

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) {
    return buildMetadata({
      title: 'Role Not Found | BridgeBee',
      description: 'Requested role could not be found.',
      path: `/careers/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${job.title} — ${job.location} | BridgeBee Careers`,
    description: job.summary,
    path: `/careers/${job.slug}`,
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  return (
    <section className="container-page py-12 sm:py-16">
      <JsonLd
        data={[
          jobPostingJsonLd(job),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Careers', path: '/careers' },
            { name: job.title, path: `/careers/${job.slug}` },
          ]),
        ]}
      />

      <Link
        href="/careers"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 hover:text-cyan-400 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to open roles
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <span className="code-pill">
              {job.department} • {job.experienceLevel}
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
              {job.title}
            </h1>
            <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5" />
              {job.location} • {job.workMode} • {job.employmentType.replace('_', ' ')}
            </p>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300">{job.summary}</p>
          </div>

          <div className="card-tech p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Responsibilities
            </h2>
            <ul className="mt-3 space-y-2.5">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500 dark:text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-tech p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Requirements
            </h2>
            <ul className="mt-3 space-y-2.5">
              {job.requirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <JobApplicationForm jobId={job._id || job.slug} jobTitle={job.title} />
        </div>
      </div>
    </section>
  );
}
