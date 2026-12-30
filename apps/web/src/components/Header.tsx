'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { href: '/it-training', label: 'IT', code: '01' },
  { href: '/finance-training', label: 'Finance', code: '02' },
  { href: '/courses', label: 'Courses', code: '03' },
  { href: '/placement', label: 'Placement', code: '04' },
  { href: '/careers', label: 'Careers', code: '05' },
  { href: '/blog', label: 'Journal', code: '06' },
  { href: '/about', label: 'About', code: '07' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line-light bg-surface-light/90 backdrop-blur-md dark:border-line-dark dark:bg-obsidian/90">
      <div className="container-page flex h-14 items-center justify-between gap-4 sm:h-16">
        <BrandLogo />

        <nav className="hidden items-center lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || (link.href !== '/' && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition ${
                  active
                    ? 'text-zinc-950 dark:text-cyan-accent'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <span className="mr-1 text-[9px] text-zinc-400 dark:text-zinc-600">{link.code}</span>
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-[17px] h-[2px] bg-violet-600 dark:bg-cyan-accent sm:-bottom-[21px]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/contact" className="btn-primary hidden py-2 text-[11px] sm:inline-flex">
            Enquire Now
          </Link>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-300 text-zinc-800 dark:border-zinc-800 dark:text-zinc-200 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line-light bg-surface-light px-4 pb-5 pt-2 dark:border-line-dark dark:bg-ink lg:hidden"
        >
          <div className="divide-y divide-line-light dark:divide-line-dark">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200"
              >
                <span>{link.label}</span>
                <span className="text-zinc-400 dark:text-zinc-600">{link.code}</span>
              </Link>
            ))}
          </div>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
            Enquire Now
          </Link>
        </nav>
      )}
    </header>
  );
}
