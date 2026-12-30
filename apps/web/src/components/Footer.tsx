import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, WHATSAPP_LINK } from '@bridgebee/shared';

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line-light bg-surface-light pb-24 dark:border-line-dark dark:bg-black md:pb-0">
      <div className="container-page">
        <div className="grid divide-y divide-line-light border-x border-line-light dark:divide-line-dark dark:border-line-dark sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          <div className="p-6 sm:border-r sm:border-line-light sm:dark:border-line-dark lg:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              // Direct Line
            </p>
            <div className="mt-4 space-y-2.5 text-sm font-medium">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center justify-between text-zinc-900 hover:text-violet-600 dark:text-white dark:hover:text-cyan-accent"
              >
                {BRAND.phoneDisplay}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={WHATSAPP_LINK()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-zinc-900 hover:text-violet-600 dark:text-white dark:hover:text-cyan-accent"
              >
                WhatsApp Chat
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center justify-between text-zinc-900 hover:text-violet-600 dark:text-white dark:hover:text-cyan-accent"
              >
                {BRAND.email}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-5 font-mono text-[11px] text-zinc-500">
              {BRAND.addressShort}
              <br />
              {BRAND.hours}
            </p>
          </div>

          <div className="p-6 lg:border-r lg:border-line-light lg:p-8 lg:dark:border-line-dark">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              // Programs
            </p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li><Link href="/it-training" className="hover:text-violet-600 dark:hover:text-cyan-accent">IT Training</Link></li>
              <li><Link href="/finance-training" className="hover:text-violet-600 dark:hover:text-cyan-accent">Finance &amp; Business</Link></li>
              <li><Link href="/courses" className="hover:text-violet-600 dark:hover:text-cyan-accent">All 13 Courses</Link></li>
              <li><Link href="/courses/java-full-stack" className="hover:text-violet-600 dark:hover:text-cyan-accent">Java Full Stack</Link></li>
              <li><Link href="/courses/ai-ml" className="hover:text-violet-600 dark:hover:text-cyan-accent">AI &amp; ML</Link></li>
              <li><Link href="/courses/sap-fico" className="hover:text-violet-600 dark:hover:text-cyan-accent">SAP FICO</Link></li>
            </ul>
          </div>

          <div className="p-6 sm:border-r sm:border-t sm:border-line-light sm:dark:border-line-dark lg:border-t-0 lg:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              // Company
            </p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li><Link href="/placement" className="hover:text-violet-600 dark:hover:text-cyan-accent">Recruitment &amp; Placement</Link></li>
              <li><Link href="/careers" className="hover:text-violet-600 dark:hover:text-cyan-accent">Careers / Open Jobs</Link></li>
              <li><Link href="/blog" className="hover:text-violet-600 dark:hover:text-cyan-accent">Journal &amp; Guides</Link></li>
              <li><Link href="/about" className="hover:text-violet-600 dark:hover:text-cyan-accent">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-violet-600 dark:hover:text-cyan-accent">Contact</Link></li>
              <li><Link href="/admin/login" className="hover:text-violet-600 dark:hover:text-cyan-accent">Admin</Link></li>
            </ul>
          </div>

          <div className="p-6 sm:border-t sm:border-line-light sm:dark:border-line-dark lg:border-t-0 lg:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              // Legal
            </p>
            <div className="mt-4 flex gap-4 text-sm text-zinc-700 dark:text-zinc-300">
              <Link href="/privacy" className="underline underline-offset-4 hover:text-violet-600 dark:hover:text-cyan-accent">
                Privacy
              </Link>
              <Link href="/terms" className="underline underline-offset-4 hover:text-violet-600 dark:hover:text-cyan-accent">
                Terms
              </Link>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {BRAND.disclaimer}
            </p>
          </div>
        </div>

        {/* Monumental typographic footer watermark */}
        <div className="border-x border-t border-line-light px-4 pb-6 pt-8 dark:border-line-dark sm:px-8">
          <p
            aria-hidden="true"
            className="select-none font-display text-[clamp(3.2rem,14.5vw,13rem)] font-bold uppercase leading-[0.82] tracking-[-0.06em] text-zinc-950/[0.08] dark:text-white/[0.07]"
          >
            BridgeBee
          </p>
          <div className="mt-5 flex flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:flex-row">
            <span>© {new Date().getFullYear()} {BRAND.name} — {BRAND.tagline}</span>
            <span>Bengaluru · Karnataka · India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
