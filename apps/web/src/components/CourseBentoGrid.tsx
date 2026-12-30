'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { CourseDTO } from '@bridgebee/shared';
import { MiniCourseVisual } from './InteractivePipeline';
import { SpotlightCard } from './SpotlightCard';

export function CourseBentoGrid({
  courses,
  showFilters = true,
  initialTrack = 'all',
}: {
  courses: CourseDTO[];
  showFilters?: boolean;
  initialTrack?: 'all' | 'it' | 'finance';
}) {
  const [filter, setFilter] = useState<'all' | 'it' | 'finance'>(initialTrack);
  const filtered = courses.filter((c) => (filter === 'all' ? true : c.track === filter));

  return (
    <div>
      {showFilters && (
        <div
          className="flex flex-wrap items-center gap-1 border-b border-line-light dark:border-line-dark"
          role="tablist"
          aria-label="Filter courses by track"
        >
          {(
            [
              { id: 'all', label: 'All Programs', count: courses.length },
              { id: 'it', label: 'IT Engineering', count: courses.filter((c) => c.track === 'it').length },
              {
                id: 'finance',
                label: 'Finance & Business',
                count: courses.filter((c) => c.track === 'finance').length,
              },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative mr-5 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  active
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {tab.label}
                <span className="ml-1.5 text-[10px] text-zinc-400">[{tab.count}]</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-violet-600 dark:bg-cyan-accent"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Luminous Bento Grid with pointer-tracking spotlight & mini-visual UI */}
      <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((course, idx) => {
          const isWide = filter === 'all' && course.bentoSpan === 'wide';
          const isIt = course.track === 'it';
          const hasMiniVisual =
            isWide &&
            (course.slug === 'java-full-stack' ||
              course.slug === 'ai-ml' ||
              course.slug === 'business-analyst');

          return (
            <SpotlightCard
              key={course.slug}
              glowColor={isIt ? 'rgba(124, 58, 237, 0.22)' : 'rgba(0, 229, 255, 0.18)'}
              className={`rounded-lg border border-line-light bg-surface-lightElevated transition-colors duration-200 hover:border-violet-500/60 dark:border-white/10 dark:bg-[#0B0B11] dark:hover:border-cyan-accent/60 ${
                isWide ? 'sm:col-span-2' : ''
              }`}
            >
              <Link
                href={`/courses/${course.slug}`}
                className="flex h-full min-h-[220px] flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        isIt
                          ? 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-bright'
                          : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-deep dark:text-cyan-accent'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isIt ? 'bg-violet-500 dark:bg-violet-bright' : 'bg-cyan-deep dark:bg-cyan-accent'
                        }`}
                      />
                      {course.code}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-600 dark:group-hover:text-cyan-accent" />
                  </div>

                  <h3
                    className={`mt-4 font-display font-bold leading-[1.05] tracking-[-0.03em] text-zinc-950 dark:text-white ${
                      isWide ? 'text-2xl sm:text-3xl' : 'text-xl'
                    }`}
                  >
                    {course.shortTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
                    {course.tagline}
                  </p>

                  {hasMiniVisual && <MiniCourseVisual slug={course.slug} />}
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line-light/80 pt-3.5 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {course.tools.slice(0, isWide ? 4 : 2).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-600">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
