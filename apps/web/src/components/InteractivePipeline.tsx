export function MiniCourseVisual({ slug }: { slug: string }) {
  if (slug === 'java-full-stack') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 overflow-hidden rounded-md border border-zinc-200 bg-zinc-950 p-3 font-mono text-[10px] leading-relaxed text-zinc-300 shadow-lg dark:border-white/10 dark:bg-black/70"
      >
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-violet-500/80" />
          <span className="h-2 w-2 rounded-full bg-cyan-400/80" />
          <span className="ml-auto text-[9px] text-zinc-500">OrderController.java</span>
        </div>
        <p>
          <span className="text-violet-400">@RestController</span>
        </p>
        <p>
          <span className="text-cyan-400">public class</span> OrderApi {'{'}
        </p>
        <p className="pl-3">
          <span className="text-zinc-500">// Spring Boot + React + SQL</span>
        </p>
        <p className="pl-3">
          <span className="text-violet-400">@PostMapping</span>(
          <span className="text-emerald-400">&quot;/orders&quot;</span>)
        </p>
        <p>{'}'}</p>
      </div>
    );
  }

  if (slug === 'ai-ml') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 flex h-[92px] items-center justify-center rounded-md border border-zinc-200 bg-zinc-950 px-4 dark:border-white/10 dark:bg-black/70"
      >
        <svg viewBox="0 0 260 76" className="h-full w-full" fill="none">
          <g stroke="rgba(124,58,237,0.45)" strokeWidth="1.2">
            <line x1="28" y1="18" x2="100" y2="14" />
            <line x1="28" y1="18" x2="100" y2="38" />
            <line x1="28" y1="38" x2="100" y2="14" />
            <line x1="28" y1="38" x2="100" y2="62" />
            <line x1="28" y1="58" x2="100" y2="38" />
            <line x1="28" y1="58" x2="100" y2="62" />
          </g>
          <g stroke="rgba(0,229,255,0.5)" strokeWidth="1.2">
            <line x1="100" y1="14" x2="172" y2="26" />
            <line x1="100" y1="38" x2="172" y2="26" />
            <line x1="100" y1="38" x2="172" y2="50" />
            <line x1="100" y1="62" x2="172" y2="50" />
            <line x1="172" y1="26" x2="232" y2="38" />
            <line x1="172" y1="50" x2="232" y2="38" />
          </g>
          {[
            [28, 18, '#A78BFA'],
            [28, 38, '#A78BFA'],
            [28, 58, '#A78BFA'],
            [100, 14, '#7C3AED'],
            [100, 38, '#00E5FF'],
            [100, 62, '#7C3AED'],
            [172, 26, '#00E5FF'],
            [172, 50, '#00E5FF'],
            [232, 38, '#FFFFFF'],
          ].map(([cx, cy, fill], i) => (
            <circle key={i} cx={Number(cx)} cy={Number(cy)} r="4" fill={String(fill)} />
          ))}
        </svg>
      </div>
    );
  }

  if (slug === 'business-analyst') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 flex h-[92px] items-end gap-2 rounded-md border border-zinc-200 bg-zinc-950 p-3 dark:border-white/10 dark:bg-black/70"
      >
        {[28, 44, 38, 60, 52, 74, 68, 86, 78, 94].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-[2px]"
            style={{
              height: `${h}%`,
              background:
                i % 3 === 0
                  ? 'linear-gradient(to top, rgba(124,58,237,0.3), #7C3AED)'
                  : 'linear-gradient(to top, rgba(0,229,255,0.2), #00E5FF)',
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}
