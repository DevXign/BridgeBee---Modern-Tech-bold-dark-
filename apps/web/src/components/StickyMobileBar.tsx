'use client';

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { WHATSAPP_LINK } from '@bridgebee/shared';

export function StickyMobileBar() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-light bg-surface-light/95 p-2.5 backdrop-blur-md dark:border-line-dark dark:bg-obsidian/95 md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={WHATSAPP_LINK()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-zinc-300 text-zinc-900 dark:border-zinc-700 dark:text-cyan-accent"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <Link href="/contact" className="btn-primary h-11 flex-1 text-xs">
          Enquire Now
        </Link>
      </div>
    </div>
  );
}
