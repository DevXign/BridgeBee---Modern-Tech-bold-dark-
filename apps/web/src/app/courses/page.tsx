import { CourseBentoGrid } from '@/components/CourseBentoGrid';
import { JsonLd } from '@/components/JsonLd';
import { getCourses } from '@/lib/api';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'All IT & Finance Courses in Bengaluru | BridgeBee',
  description:
    'Browse 13 practical IT and Finance training programs in Bengaluru with live projects, mentorship, and interview preparation.',
  path: '/courses',
});

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <section className="container-page py-14 sm:py-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Courses', path: '/courses' },
        ])}
      />
      <div className="max-w-3xl">
        <span className="code-pill">courses.index</span>
        <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          All Courses.
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Pick a track, inspect the roadmap, and request current batch details.
        </p>
      </div>

      <div className="mt-10">
        <CourseBentoGrid courses={courses} showFilters />
      </div>
    </section>
  );
}
