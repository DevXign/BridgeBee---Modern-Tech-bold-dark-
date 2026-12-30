import { BRAND } from '@bridgebee/shared';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms of Service | BridgeBee',
  description: 'Terms governing use of BridgeBee training, placement, and website services.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <span className="code-pill">legal.terms</span>
      <h1 className="mt-5 font-display text-4xl font-bold text-slate-900 dark:text-white">
        Terms of Service
      </h1>
      <p className="mt-2 font-mono text-xs text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            1. Services Scope
          </h2>
          <p className="mt-2">
            {BRAND.name} provides skill training, project mentorship, resume preparation, mock
            interviews, and IT/non-IT recruitment support in Bengaluru.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            2. No Job Guarantee
          </h2>
          <p className="mt-2">{BRAND.disclaimer}</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            3. Fees &amp; Online Payments
          </h2>
          <p className="mt-2">
            Current batch fees and schedules are shared directly during counselling. Online fee
            checkout (Razorpay) is not active on this website yet.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            4. Acceptable Use
          </h2>
          <p className="mt-2">
            Users agree not to submit fraudulent information, malicious files, or automated spam
            through forms. Contact{' '}
            <a href={`mailto:${BRAND.email}`} className="underline hover:text-cyan-400">
              {BRAND.email}
            </a>{' '}
            for questions.
          </p>
        </section>
      </div>
    </article>
  );
}
