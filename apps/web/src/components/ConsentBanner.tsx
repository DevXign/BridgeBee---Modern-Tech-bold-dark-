'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { readConsent, saveConsent, type ConsentChoice } from '@/lib/consent';

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || '';
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';

export function ConsentBanner() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setChoice(readConsent());
    setReady(true);

    const onUpdate = (e: Event) => {
      const detail = (e as CustomEvent<ConsentChoice>).detail;
      if (detail) setChoice(detail);
    };
    window.addEventListener('bb-consent-updated', onUpdate);
    return () => window.removeEventListener('bb-consent-updated', onUpdate);
  }, []);

  const showBanner = ready && !choice;
  const allowAnalytics = Boolean(choice?.analytics && GA4_ID);
  const allowMarketing = Boolean(choice?.marketing && META_PIXEL_ID);

  return (
    <>
      {allowAnalytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="bb-ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA4_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {allowMarketing && (
        <Script id="bb-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '${META_PIXEL_ID}'); fbq('track', 'PageView');`}
        </Script>
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed bottom-20 left-4 right-4 z-50 mx-auto max-w-xl rounded-sm border border-line-light bg-surface-lightElevated/95 p-4 shadow-xl backdrop-blur-md dark:border-line-dark dark:bg-ink/95 md:bottom-5"
        >
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            We use essential cookies to keep this site working. Analytics (GA4) and marketing
            (Meta Pixel) load only if you accept. Read our{' '}
            <Link href="/privacy" className="underline hover:text-cyan-400">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setChoice(saveConsent(true, true))}
              className="btn-primary px-4 py-2 text-xs"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => setChoice(saveConsent(false, false))}
              className="btn-secondary px-4 py-2 text-xs"
            >
              Essential Only
            </button>
          </div>
        </div>
      )}
    </>
  );
}
