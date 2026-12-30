import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, WHATSAPP_LINK } from '@bridgebee/shared';
import { EnquiryForm } from '@/components/EnquiryForm';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact BridgeBee | Training & Placement Bengaluru',
  description:
    'Call, WhatsApp +91 6363419153, or email info@BridgeBee.com for IT & Finance training and placement enquiries in Bengaluru.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <section className="container-page py-14 sm:py-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-5">
          <span className="code-pill">contact.bridgebee</span>
          <h1 className="font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
            Let&apos;s talk.
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Ask about course batches, career guidance, or IT &amp; finance hiring in Bengaluru.
          </p>

          <div className="space-y-3">
            <a href={`tel:${BRAND.phoneRaw}`} className="card-tech-interactive flex items-center gap-3 p-4">
              <Phone className="h-5 w-5 text-violet-600 dark:text-cyan-400" />
              <div>
                <p className="font-mono text-[11px] uppercase text-slate-500">Phone</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{BRAND.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={WHATSAPP_LINK()}
              target="_blank"
              rel="noopener noreferrer"
              className="card-tech-interactive flex items-center gap-3 p-4"
            >
              <MessageCircle className="h-5 w-5 text-violet-600 dark:text-cyan-400" />
              <div>
                <p className="font-mono text-[11px] uppercase text-slate-500">WhatsApp</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Start a quick chat</p>
              </div>
            </a>

            <a href={`mailto:${BRAND.email}`} className="card-tech-interactive flex items-center gap-3 p-4">
              <Mail className="h-5 w-5 text-violet-600 dark:text-cyan-400" />
              <div>
                <p className="font-mono text-[11px] uppercase text-slate-500">Email</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{BRAND.email}</p>
              </div>
            </a>

            <div className="card-tech flex items-center gap-3 p-4">
              <MapPin className="h-5 w-5 text-violet-600 dark:text-cyan-400" />
              <div>
                <p className="font-mono text-[11px] uppercase text-slate-500">Location &amp; Hours</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{BRAND.addressShort}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{BRAND.hours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm heading="Send an enquiry" />
        </div>
      </div>
    </section>
  );
}
