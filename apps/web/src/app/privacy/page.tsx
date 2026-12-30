import { BRAND } from '@bridgebee/shared';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy | BridgeBee',
  description: 'How BridgeBee collects, stores, and protects enquiry, hiring, and resume data.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <span className="code-pill">legal.privacy</span>
      <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-2 font-mono text-xs text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit an enquiry, hiring request, or job application, we collect the contact
            details you provide (name, email, phone, course or role interest, and optional notes),
            plus uploaded resumes (PDF or DOCX) for job applications and basic UTM attribution tags.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            2. Private Resume Storage
          </h2>
          <p className="mt-2">
            Uploaded resumes are validated, renamed with random identifiers, stored outside public
            web folders, and accessible only to authorized BridgeBee administrators for recruitment
            review. We never publish or sell candidate resumes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            3. Cookies &amp; Analytics
          </h2>
          <p className="mt-2">
            Essential storage keeps theme preferences and cookie choices working. Optional analytics
            (Google Analytics 4) and marketing scripts (Meta Pixel) are loaded strictly after you
            grant consent via the cookie banner.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            4. Data Requests &amp; Contact
          </h2>
          <p className="mt-2">
            To request access, correction, or deletion of your submitted details or resume, email{' '}
            <a href={`mailto:${BRAND.email}`} className="underline hover:text-cyan-400">
              {BRAND.email}
            </a>{' '}
            or call {BRAND.phoneDisplay}.
          </p>
        </section>
      </div>
    </article>
  );
}
