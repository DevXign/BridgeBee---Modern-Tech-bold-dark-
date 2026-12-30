import type { CourseDTO } from '@bridgebee/shared';

export function CourseMarquee({ courses }: { courses: CourseDTO[] }) {
  const labels = courses.map((c) => c.shortTitle.toUpperCase());
  const loop = [...labels, ...labels];

  return (
    <div
      className="marquee-paused relative overflow-hidden border-b border-line-light bg-zinc-950 py-3.5 text-zinc-200 dark:border-line-dark dark:bg-black"
      aria-label="Training disciplines"
    >
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap font-mono text-[11px] font-semibold tracking-[0.2em]">
        {loop.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 bg-cyan-accent" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
