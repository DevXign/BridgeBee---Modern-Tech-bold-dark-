'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { ROADMAP_STEPS, type RoadmapModule } from '@bridgebee/shared';

export function RoadmapTabs({
  modules,
  heading = 'From basics to hiring loop.',
}: {
  modules?: RoadmapModule[];
  heading?: string;
}) {
  const [activeId, setActiveId] = useState<'learn' | 'build' | 'practise' | 'apply'>('learn');

  const steps = ROADMAP_STEPS.map((step, i) => {
    const custom = modules?.find((m) => m.phase === step.id);
    return {
      ...step,
      index: String(i + 1).padStart(2, '0'),
      headline: custom?.title ?? step.headline,
      points: custom?.topics?.length ? custom.topics : step.points,
    };
  });

  const active = steps.find((s) => s.id === activeId) ?? steps[0];

  return (
    <div className="border border-line-light bg-surface-lightElevated dark:border-line-dark dark:bg-ink">
      <div className="border-b border-line-light px-6 py-5 dark:border-line-dark sm:px-8">
        <span className="code-pill">Workflow · 04 Phases</span>
        <h2 className="mt-3 font-display text-3xl font-bold text-zinc-950 dark:text-white sm:text-4xl">
          {heading}
        </h2>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Vertical rail selector */}
        <div
          role="tablist"
          aria-label="Course roadmap stages"
          className="grid grid-cols-2 divide-y divide-line-light border-b border-line-light dark:divide-line-dark dark:border-line-dark sm:grid-cols-4 sm:divide-x sm:divide-y-0 lg:col-span-4 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:border-b-0 lg:border-r"
        >
          {steps.map((step) => {
            const isActive = step.id === activeId;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                id={`roadmap-tab-${step.id}`}
                aria-selected={isActive}
                aria-controls={`roadmap-panel-${step.id}`}
                onClick={() => setActiveId(step.id)}
                className={`group flex items-center justify-between px-5 py-5 text-left transition-colors sm:px-7 ${
                  isActive
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-obsidian'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-surface-darkElevated dark:hover:text-white'
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-[10px] tracking-[0.18em] ${
                      isActive
                        ? 'text-cyan-accent dark:text-violet-600'
                        : 'text-zinc-400 dark:text-zinc-600'
                    }`}
                  >
                    PHASE_{step.index}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold">{step.label}</p>
                </div>
                <ArrowRight
                  className={`h-4 w-4 transition-transform ${
                    isActive ? 'translate-x-1 text-cyan-accent dark:text-violet-600' : 'opacity-30'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active stage canvas */}
        <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden p-6 sm:p-10 lg:col-span-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 right-4 select-none font-display text-[11rem] font-bold leading-none tracking-[-0.06em] text-zinc-950/[0.04] dark:text-white/[0.04]"
          >
            {active.index}
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              role="tabpanel"
              id={`roadmap-panel-${active.id}`}
              aria-labelledby={`roadmap-tab-${active.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="relative z-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-600 dark:text-cyan-accent">
                {active.code}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-zinc-950 dark:text-white sm:text-4xl">
                {active.headline}
              </h3>

              <ul className="mt-7 divide-y divide-line-light border-t border-line-light dark:divide-line-dark dark:border-line-dark">
                {active.points.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-center gap-4 py-3.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 sm:text-base"
                  >
                    <span className="font-mono text-xs text-violet-600 dark:text-cyan-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
