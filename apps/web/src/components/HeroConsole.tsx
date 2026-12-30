'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { CourseDTO } from '@bridgebee/shared';

type ConsoleTab = 'it' | 'finance' | 'placement';

const PLACEMENT_LINES = [
  { key: 'IT_RECRUIT', val: 'Software · Cloud · QA · Data · AI/ML', href: '/placement' },
  { key: 'NON_IT', val: 'Finance · SAP FICO · AP/AR · Ops', href: '/placement' },
  { key: 'MODEL', val: 'Permanent Staffing · Full-Time', href: '/placement' },
  { key: 'LEVELS', val: 'Freshers + Experienced Lateral', href: '/careers' },
];

export function HeroConsole({ courses }: { courses: CourseDTO[] }) {
  const [tab, setTab] = useState<ConsoleTab>('it');
  const itCourses = courses.filter((c) => c.track === 'it');
  const financeCourses = courses.filter((c) => c.track === 'finance');

  return (
    <div className="flex h-full flex-col justify-between bg-ink text-zinc-100 dark:bg-[#07070B]">
      {/* Window bar */}
      <div className="flex items-center justify-between border-b border-line-dark px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <span className="inline-block h-2 w-2 bg-cyan-accent" aria-hidden="true" />
          <span>bridgebee://catalog</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          BLR_NODE
        </span>
      </div>

      {/* Mode tabs */}
      <div
        role="tablist"
        aria-label="Inspect BridgeBee tracks"
        className="grid grid-cols-3 border-b border-line-dark font-mono text-[11px] uppercase tracking-wider"
      >
        {(
          [
            { id: 'it', label: `IT [${itCourses.length}]` },
            { id: 'finance', label: `FIN [${financeCourses.length}]` },
            { id: 'placement', label: 'HIRE' },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`border-r border-line-dark px-3 py-3 text-left transition last:border-r-0 ${
                active
                  ? 'bg-zinc-900 text-cyan-accent shadow-[inset_0_-2px_0_0_#00E5FF]'
                  : 'text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Output rows */}
      <div className="flex-1 divide-y divide-line-dark/80 overflow-hidden">
        {tab === 'it' &&
          itCourses.map((c, idx) => (
            <Link
              key={c.slug}
              href={`/courses/${c.slug}`}
              className="group flex items-center justify-between gap-3 px-5 py-3 text-sm transition hover:bg-violet-600/15"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-[11px] text-zinc-600 group-hover:text-violet-bright">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="truncate font-medium text-zinc-100 group-hover:text-white">
                  {c.shortTitle}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden font-mono text-[10px] text-zinc-500 sm:inline">
                  {c.tools[0]}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 transition group-hover:text-cyan-accent" />
              </div>
            </Link>
          ))}

        {tab === 'finance' &&
          financeCourses.map((c, idx) => (
            <Link
              key={c.slug}
              href={`/courses/${c.slug}`}
              className="group flex items-center justify-between gap-3 px-5 py-4 text-sm transition hover:bg-cyan-accent/10"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-[11px] text-zinc-600 group-hover:text-cyan-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="truncate font-medium text-zinc-100 group-hover:text-white">
                  {c.shortTitle}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden font-mono text-[10px] text-zinc-500 sm:inline">
                  {c.tools[0]}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 transition group-hover:text-cyan-accent" />
              </div>
            </Link>
          ))}

        {tab === 'placement' &&
          PLACEMENT_LINES.map((row) => (
            <Link
              key={row.key}
              href={row.href}
              className="group flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-zinc-900"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-violet-bright">
                  {row.key}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">{row.val}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-600 transition group-hover:text-cyan-accent" />
            </Link>
          ))}
      </div>

      {/* Footer status bar */}
      <div className="flex items-center justify-between border-t border-line-dark bg-black/60 px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
        <span>
          STATUS: <strong className="text-cyan-accent">ENQUIRY_OPEN</strong>
        </span>
        <Link
          href={tab === 'placement' ? '/placement' : tab === 'finance' ? '/finance-training' : '/it-training'}
          className="text-zinc-200 underline decoration-violet-500 underline-offset-4 hover:text-cyan-accent"
        >
          OPEN FULL TRACK →
        </Link>
      </div>
    </div>
  );
}
