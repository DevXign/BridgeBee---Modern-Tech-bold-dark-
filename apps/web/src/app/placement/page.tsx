import Image from 'next/image';
import Link from 'next/link';
import { BRAND, PLACEMENT_SERVICES } from '@bridgebee/shared';
import { HiringForm } from '@/components/HiringForm';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Recruitment & Placement Services in Bengaluru | BridgeBee',
  description:
    'IT and non-IT recruitment, permanent staffing, fresher hiring, and experienced talent placement in Bengaluru.',
  path: '/placement',
  keywords: [
    'IT recruitment Bengaluru',
    'non-IT staffing Bangalore',
    'permanent staffing Bengaluru',
    'fresher hiring Bangalore',
  ],
});

export default function PlacementPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Recruitment & Placement', path: '/placement' },
        ])}
      />
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050507] py-16 text-white sm:py-24">
        <Image
          src="/images/placement-bridge.jpg"
          alt="Corporate glass skybridge representing talent placement"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-[#050507]/45" />
        <div className="container-page relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-accent/40 bg-cyan-accent/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200">
            Recruitment &amp; Staffing
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">
            Talent pipelines for <span className="text-cyan-accent">IT &amp; non-IT</span> teams.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-zinc-300">
            Permanent staffing for fresher and experienced hiring across Bengaluru—focused on role
            fit and verifiable skill readiness.
          </p>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {PLACEMENT_SERVICES.map((service) => (
                <div key={service.title} className="card-tech rounded-lg p-6">
                  <p className="font-mono text-[11px] text-violet-600 dark:text-cyan-accent">
                    {service.code}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-zinc-950 dark:text-white">
                    {service.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {service.summary}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-lg border border-line-light bg-white p-4 text-xs text-zinc-600 dark:border-line-dark dark:bg-surface-dark dark:text-zinc-400">
              {BRAND.disclaimer}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/careers" className="btn-secondary">Browse Open Jobs</Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HiringForm />
          </div>
        </div>
      </section>
    </>
  );
}
