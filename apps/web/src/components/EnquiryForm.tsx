'use client';

import Link from 'next/link';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SEED_COURSES } from '@bridgebee/shared';
import { PUBLIC_API_URL } from '@/lib/api';
import { getStoredUtm } from '@/lib/utm';

export function EnquiryForm({
  defaultCourse = 'Java Full Stack Development',
  heading = 'Request a call back',
  submitLabel = 'Submit Enquiry',
}: {
  defaultCourse?: string;
  heading?: string;
  submitLabel?: string;
}) {
  const [startedAt, setStartedAt] = useState<number>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [courseInterest, setCourseInterest] = useState(defaultCourse);
  const [profileType, setProfileType] = useState<'Fresher' | 'Working Professional' | 'Career Switcher'>('Fresher');
  const [message, setMessage] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const res = await fetch(`${PUBLIC_API_URL}/api/leads/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          courseInterest,
          profileType,
          message,
          consentGiven,
          website,
          startedAt,
          utm: getStoredUtm(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not submit right now. Please try again.');
        return;
      }
      setSuccess(data.message || 'Enquiry received. We will contact you shortly.');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setConsentGiven(false);
    } catch {
      setError('Unable to reach server. Call or WhatsApp +91 63634 19153.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card-tech space-y-4 p-5 sm:p-6" noValidate>
      {heading && (
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">{heading}</h2>
      )}

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="label-field">Full Name *</label>
          <input
            id="enq-name"
            required
            className="input-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="enq-phone" className="label-field">Phone / WhatsApp *</label>
          <input
            id="enq-phone"
            type="tel"
            required
            className="input-field"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-email" className="label-field">Email *</label>
          <input
            id="enq-email"
            type="email"
            required
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="enq-profile" className="label-field">Profile</label>
          <select
            id="enq-profile"
            className="input-field"
            value={profileType}
            onChange={(e) => setProfileType(e.target.value as typeof profileType)}
          >
            <option value="Fresher">Fresher</option>
            <option value="Working Professional">Working Professional</option>
            <option value="Career Switcher">Career Switcher</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-course" className="label-field">Course / Interest *</label>
        <select
          id="enq-course"
          className="input-field"
          value={courseInterest}
          onChange={(e) => setCourseInterest(e.target.value)}
        >
          {SEED_COURSES.map((c) => (
            <option key={c.slug} value={c.title}>
              {c.title} ({c.track.toUpperCase()})
            </option>
          ))}
          <option value="Placement / Career Guidance">Placement / Career Guidance</option>
        </select>
      </div>

      <div>
        <label htmlFor="enq-msg" className="label-field">Short Note (optional)</label>
        <textarea
          id="enq-msg"
          rows={2}
          className="input-field resize-none"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Preferred batch timing or goal"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
        <input
          type="checkbox"
          required
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
        />
        <span>
          I agree to the{' '}
          <Link href="/privacy" className="underline hover:text-cyan-400">
            Privacy Policy
          </Link>{' '}
          and consent to BridgeBee contacting me about my enquiry.
        </span>
      </label>

      {error && (
        <p role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {success}
        </p>
      )}

      <button type="submit" disabled={submitting} className="btn-primary w-full">
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitLabel}
      </button>
    </form>
  );
}
