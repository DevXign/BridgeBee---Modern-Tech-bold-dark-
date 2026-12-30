import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, CreditCard } from 'lucide-react';
import { BRAND } from '@bridgebee/shared';
import { EnquiryForm } from '@/components/EnquiryForm';
import { JsonLd } from '@/components/JsonLd';
import { RoadmapTabs } from '@/components/RoadmapTabs';
import { getCourseBySlug, getCourses, getProjects } from '@/lib/api';
import { breadcrumbJsonLd, buildMetadata, courseJsonLd } from '@/lib/seo';

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) {
    return buildMetadata({
      title: 'Course Not Found | BridgeBee',
      description: 'Requested course could not be found.',
      path: `/courses/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: course.seoTitle || `${course.title} Training in Bengaluru | BridgeBee`,
    description: course.seoDescription || course.summary,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const projects = await getProjects({ courseSlug: course.slug });
  const isIt = course.track === 'it';

  return (
    <section className="container-page py-12 sm:py-16">
      <JsonLd
        data={[
          courseJsonLd(course),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: isIt ? 'IT Training' : 'Finance Training', path: isIt ? '/it-training' : '/finance-training' },
            { name: course.shortTitle, path: `/courses/${course.slug}` },
          ]),
        ]}
      />

      <Link
        href="/courses"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 hover:text-cyan-400 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to courses
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <span className="code-pill">
              {course.code} • {isIt ? 'IT TRACK' : 'FINANCE & BUSINESS'} • {course.level}
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
              {course.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{course.summary}</p>
            <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              {course.format}
            </p>
          </div>

          <div className="card-tech p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Tools &amp; focus areas
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {course.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="card-tech p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              What you will practise
            </h2>
            <ul className="mt-3 space-y-2.5">
              {course.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500 dark:text-cyan-400" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <RoadmapTabs modules={course.roadmap} heading={`${course.shortTitle} roadmap`} />

          {projects.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Linked project / case study
              </h2>
              {projects.map((p) => (
                <div key={p.slug} className="card-tech p-5">
                  <p className="font-mono text-[11px] text-violet-600 dark:text-cyan-400">{p.type}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{p.summary}</p>
                </div>
              ))}
            </div>
          )}

          {/* Razorpay-ready fee panel (no live payment yet) */}
          <div className="card-tech flex items-start gap-3 p-5">
            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-violet-600 dark:text-cyan-400" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Course Fee &amp; Batch Schedule
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {course.feeInr !== null
                  ? `₹${course.feeInr.toLocaleString('en-IN')} — ${course.feeNote}`
                  : course.feeNote}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                PAYMENT_STATUS: ENQUIRY_ONLY (Razorpay-ready)
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">{BRAND.disclaimer}</p>
        </div>

        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <EnquiryForm
            defaultCourse={course.title}
            heading={`Enquire for ${course.shortTitle}`}
          />
        </div>
      </div>
    </section>
  );
}
