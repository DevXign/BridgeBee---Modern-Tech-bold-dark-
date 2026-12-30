import type { Metadata, Viewport } from 'next';
import { BRAND } from '@bridgebee/shared';
import { ConsentBanner } from '@/components/ConsentBanner';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { Providers } from '@/components/Providers';
import { StickyMobileBar } from '@/components/StickyMobileBar';
import { SITE_URL, localBusinessJsonLd } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} | ${BRAND.tagline} in Bengaluru`,
    template: `%s`,
  },
  description:
    'IT, Finance & Business training and placement services in Bengaluru for freshers, professionals, and career switchers.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#07070D' },
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
  ],
};

// Sets dark class before first paint (dark-first with persisted light toggle)
const themeInitScript = `(function(){try{var t=localStorage.getItem('bb_theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={localBusinessJsonLd()} />
        <Providers>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <StickyMobileBar />
          <ConsentBanner />
        </Providers>
      </body>
    </html>
  );
}
