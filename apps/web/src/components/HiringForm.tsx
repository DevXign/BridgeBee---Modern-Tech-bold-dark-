'use client';

import Link from 'next/link';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PUBLIC_API_URL } from '@/lib/api';
import { getStoredUtm } from '@/lib/utm';

export function HiringForm() {
  const [startedAt, setStartedAt] = useState<number>(0);
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roleHiring, setRoleHiring] = useState('');
  const [hiringVolume, setHiringVolume] = useState('1-5 hires');
  const [message, setMessage] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [website, setWebsite] = useState('');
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
      const res = await fetch(`${PUBLIC_API_URL}/api/leads/hiring`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          companyName,
          email,
          phone,
          roleHiring,
          hiringVolume,
          message,
          consentGiven,
          website,
          startedAt,
          utm: getStoredUtm(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not submit hiring request.');
        return;
      }
      setSuccess(data.message || 'Hiring request received.');
      setName('');
      setCompanyName('');
      setEmail('');
      setPhone('');
      setRoleHiring('');
      setMessage('');
      setConsentGiven(false);
    } catch {
      setError('Unable to reach server. Email info@BridgeBee.com directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card-tech space-y-4 p-5 sm:p-6" noValidate>
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        Share a hiring requirement
      </h2>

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
          <label htmlFor="hire-name" className="label-field">Contact Name *</label>
          <input id="hire-name" required className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="hire-company" className="label-field">Company *</label>
          <input id="hire-company" required className="input-field" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hire-email" className="label-field">Work Email *</label>
          <input id="hire-email" type="email" required className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="hire-phone" className="label-field">Phone *</label>
          <input id="hire-phone" type="tel" required className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hire-role" className="label-field">Roles to Hire *</label>
          <input
            id="hire-role"
            required
            className="input-field"
            placeholder="e.g. Java Dev, AP Executive"
            value={roleHiring}
            onChange={(e) => setRoleHiring(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="hire-vol" className="label-field">Team Size</label>
          <select id="hire-vol" className="input-field" value={hiringVolume} onChange={(e) => setHiringVolume(e.target.value)}>
            <option>1-5 hires</option>
            <option>6-15 hires</option>
            <option>16+ hires</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="hire-msg" className="label-field">Key Requirements (optional)</label>
        <textarea id="hire-msg" rows={2} className="input-field resize-none" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
        <input
          type="checkbox"
          required
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-violet-600"
        />
        <span>
          I accept the{' '}
          <Link href="/privacy" className="underline hover:text-cyan-400">Privacy Policy</Link>.
        </span>
      </label>

      {error && (
        <p role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">{error}</p>
      )}
      {success && (
        <p role="status" className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {success}
        </p>
      )}

      <button type="submit" disabled={submitting} className="btn-primary w-full">
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Send Hiring Requirement
      </button>
    </form>
  );
}
