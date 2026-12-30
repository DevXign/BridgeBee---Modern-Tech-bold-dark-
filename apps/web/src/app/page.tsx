import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND, PLACEMENT_SERVICES, STRENGTHS, WHATSAPP_LINK } from '@bridgebee/shared';
import { CourseBentoGrid } from '@/components/CourseBentoGrid';
import { CourseMarquee } from '@/components/CourseMarquee';
import { HeroConsole } from '@/components/HeroConsole';
import { MotionReveal } from '@/components/MotionReveal';
import { RoadmapTabs } from '@/components/RoadmapTabs';
import { ScrollParallax } from '@/components/ScrollParallax';
import { getCourses, getProjects } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'BridgeBee | IT & Finance Training & Placement in Bengaluru',
  description:
    'Hands-on IT, Finance & Business training and IT/non-IT recruitment in Bengaluru for freshers, working professionals, and career switchers.',
  path: '/',
  keywords: [
    'IT training Bengaluru',
    'Finance training Bangalore',
    'Placement services Bengaluru',
    'Java Full Stack Bangalore',
    'SAP FICO Bengaluru',
    'AI ML course Bangalore',
  ],
});

export default async function HomePage() {
  const [courses, projects] = await Promise.all([getCourses(), getProjects()]);

  return (
    <>
      {/* 01 — Full-Bleed Cinematic 3D Hero */}
      <section className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10 bg-[#050507] text-white">
        {/* Background 3D titanium-glass hexagon bridge sculpture */}
        <ScrollParallax
          offset={28}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/images/hero-bridge.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] opacity-90"
          />
        </ScrollParallax>

        {/* Directional dark vignettes for crisp text legibility without hiding artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/82 to-[#050507]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/40"
        />
        <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />

        <div className="container-page relative z-10 py-14 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left monumental editorial copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" aria-hidden="true" />
                {BRAND.tagline} · {BRAND.city}
              </div>

              <h1 className="mt-7 font-display text-[clamp(3.1rem,7.2vw,6.2rem)] font-bold leading-[0.94] tracking-[-0.045em] text-white">
                Train hard.
                <br />
                Ship work.
                <br />
                <span className="text-cyan-accent">Get hired</span>
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[0.7em] w-[0.11em] translate-y-[0.06em] animate-blink bg-cyan-accent align-baseline"
                />
              </h1>

              <p className="mt-6 max-w-lg text-base text-zinc-300 sm:text-lg">
                Practical IT &amp; Finance training with live projects, technical mentorship, and
                placement support in Bengaluru.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-white px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#050507] transition hover:bg-cyan-accent"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/5 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md transition hover:border-cyan-accent hover:text-cyan-accent"
                >
                  Enquire Now
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-400">
                {BRAND.audience.map((aud) => (
                  <span key={aud}>{aud}</span>
                ))}
                <span className="text-zinc-600">|</span>
                <a
                  href={WHATSAPP_LINK()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 underline decoration-violet-500 underline-offset-4 hover:text-cyan-accent"
                >
                  WhatsApp {BRAND.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Right floating frosted Track Console with luminous border beam */}
            <div className="beam-border overflow-hidden rounded-lg border border-white/15 bg-[#07070B]/80 shadow-2xl shadow-black/60 backdrop-blur-xl lg:col-span-5">
              <HeroConsole courses={courses} />
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic real-discipline marquee */}
      <CourseMarquee courses={courses} />

      {/* 02 — Dual Visual Showcase Cards (Custom 3D Art) */}
      <section className="container-page py-16 sm:py-24">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="code-pill">Two Tracks</span>
            <h2 className="mt-3 font-display text-4xl font-bold text-zinc-950 dark:text-white sm:text-5xl">
              Engineered for output.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Choose software, cloud &amp; AI — or finance, ERP &amp; business operations.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* IT Track Cinematic Card */}
          <Link
            href="/it-training"
            className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-xl border border-zinc-950/10 bg-[#07070D] p-7 text-white shadow-xl dark:border-white/15 sm:min-h-[430px] sm:p-9"
          >
            <Image
              src="/images/track-it.jpg"
              alt="Abstract dark glass circuit layers representing IT engineering training"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/55 to-[#050507]/20"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full border border-violet-400/40 bg-violet-600/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200 backdrop-blur-md">
                01 · IT Engineering · 8 Courses
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition group-hover:border-cyan-accent group-hover:bg-cyan-accent group-hover:text-obsidian">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-3xl font-bold sm:text-4xl">IT Training</h3>
              <p className="mt-2 max-w-md text-sm text-zinc-300">
                Java Full Stack, Python, Salesforce, Web Dev, Testing, AI &amp; ML, Data
                Engineering, AWS &amp; Cloud.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-cyan-accent">
                Explore IT Track <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Finance Track Cinematic Card */}
          <Link
            href="/finance-training"
            className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-xl border border-zinc-950/10 bg-[#07070D] p-7 text-white shadow-xl dark:border-white/15 sm:min-h-[430px] sm:p-9"
          >
            <Image
              src="/images/track-finance.jpg"
              alt="Ascending smoked glass prisms representing finance and business training"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/55 to-[#050507]/20"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full border border-cyan-accent/40 bg-cyan-accent/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200 backdrop-blur-md">
                02 · Finance &amp; Business · 5 Courses
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition group-hover:border-cyan-accent group-hover:bg-cyan-accent group-hover:text-obsidian">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-3xl font-bold sm:text-4xl">
                Finance &amp; Business
              </h3>
              <p className="mt-2 max-w-md text-sm text-zinc-300">
                Business Analyst, Financial Analyst, Accounts Payable &amp; Receivable, SAP FICO,
                Banking &amp; Finance Operations.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-cyan-accent">
                Explore Finance Track <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 03 — Spotlight Bento Grid with Mini UI Visuals */}
      <section className="container-page py-8 sm:py-16">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="code-pill">Index · 13 Programs</span>
              <h2 className="mt-3 font-display text-4xl font-bold text-zinc-950 dark:text-white sm:text-5xl">
                Pick your stack.
              </h2>
            </div>
            <Link
              href="/courses"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-zinc-600 underline underline-offset-4 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-cyan-accent"
            >
              View full catalog →
            </Link>
          </div>
          <div className="mt-8">
            <CourseBentoGrid courses={courses} showFilters />
          </div>
        </MotionReveal>
      </section>

      {/* 04 — Split-Rail Interactive Roadmap */}
      <section className="container-page py-16 sm:py-24">
        <RoadmapTabs heading="Learn. Build. Practise. Apply." />
      </section>

      {/* 05 — Ruled Editorial Strengths Index */}
      <section className="border-y border-line-light bg-white py-16 dark:border-line-dark dark:bg-ink sm:py-24">
        <div className="container-page">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="code-pill">Method</span>
              <h2 className="mt-3 font-display text-4xl font-bold text-zinc-950 dark:text-white sm:text-5xl">
                Built on practice.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
              No slide decks passed off as experience. Every batch centers on real deliverables.
            </p>
          </div>

          <div className="divide-y divide-line-light border-y border-line-light dark:divide-line-dark dark:border-line-dark">
            {STRENGTHS.map((item, idx) => (
              <div
                key={item.title}
                className="group grid items-center gap-3 py-6 transition-colors hover:bg-zinc-50 dark:hover:bg-surface-darkElevated/60 sm:px-4 md:grid-cols-12"
              >
                <span className="font-mono text-xs text-zinc-400 md:col-span-1">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-2xl font-bold text-zinc-950 transition group-hover:translate-x-1 group-hover:text-violet-600 dark:text-white dark:group-hover:text-cyan-accent sm:text-3xl md:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 md:col-span-5">
                  {item.summary}
                </p>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 md:col-span-2 md:text-right">
                  {item.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — Projects & Case Studies */}
      <section className="container-page py-16 sm:py-24">
        <div className="mb-10">
          <span className="code-pill">Deliverables</span>
          <h2 className="mt-3 font-display text-4xl font-bold text-zinc-950 dark:text-white sm:text-5xl">
            Projects &amp; case studies.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-line-light bg-surface-lightElevated p-7 transition hover:border-violet-500/50 dark:border-white/10 dark:bg-surface-dark dark:hover:border-cyan-accent/50 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  <span>{project.type}</span>
                  <span
                    className={
                      project.track === 'it'
                        ? 'text-violet-600 dark:text-violet-bright'
                        : 'text-cyan-deep dark:text-cyan-accent'
                    }
                  >
                    {project.track}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-zinc-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400">{project.summary}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-line-light pt-4 font-mono text-[11px] text-zinc-500 dark:border-white/10">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 07 — Full-Bleed Architectural Placement Banner */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#050507] py-20 text-white sm:py-28">
        <Image
          src="/images/placement-bridge.jpg"
          alt="Modern glass corporate skybridge in night mist representing IT and finance placement"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-[#050507]/60"
        />

        <div className="container-page relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-accent/40 bg-cyan-accent/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200 backdrop-blur-md">
                Recruitment &amp; Permanent Staffing
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">
                Hiring IT or Finance talent in Bengaluru?
              </h2>
              <p className="mt-4 max-w-lg text-sm text-zinc-300 sm:text-base">
                Freshers and experienced professionals screened on fundamentals and practical work.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/placement"
                  className="inline-flex items-center gap-2 rounded-sm bg-white px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#050507] transition hover:bg-cyan-accent"
                >
                  Partner for Hiring
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md transition hover:border-cyan-accent hover:text-cyan-accent"
                >
                  Browse Open Jobs
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/15 bg-black/55 backdrop-blur-xl lg:col-span-5">
              {PLACEMENT_SERVICES.map((service, i) => (
                <div key={service.title} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="font-display text-lg font-bold text-white">{service.title}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {service.code}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-cyan-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
