import Link from 'next/link';

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 focus-visible:rounded-sm"
      aria-label="BridgeBee Home"
    >
      <span className="flex h-8 w-8 items-center justify-center bg-zinc-950 text-white transition group-hover:bg-violet-600 dark:bg-white dark:text-obsidian dark:group-hover:bg-cyan-accent">
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M6 4H13.5C15.985 4 18 5.79 18 8C18 9.65 16.88 11.07 15.28 11.68C17.17 12.18 18.5 13.79 18.5 15.75C18.5 18.1 16.4 20 13.75 20H6V4Z"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path d="M6 12H15" stroke="currentColor" strokeWidth="2.1" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold uppercase tracking-[-0.03em] text-zinc-950 dark:text-white">
          BridgeBee
        </span>
        {!compact && (
          <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Bengaluru · IN
          </span>
        )}
      </span>
    </Link>
  );
}
