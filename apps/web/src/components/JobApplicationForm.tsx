'use client';

import Link from 'next/link';
import { CheckCircle2, FileUp, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PUBLIC_API_URL } from '@/lib/api';
import { getStoredUtm } from '@/lib/utm';

export function JobApplicationForm({
  jobId = '',
  jobTitle,
}: {
  jobId?: string;
  jobTitle: string;
}) {
  const [startedAt, setStartedAt] = useState<number>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('Fresher');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [consentGiven, setConsentGiven] = useState(false);
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setError('');
    if (!selected) {
      setFile(null);
      return;
    }
    const lower = selected.name.toLowerCase();
    if (!lower.endsWith('.pdf') && !lower.endsWith('.docx')) {
      setError('Upload a PDF or DOCX resume only.');
      e.target.value = '';
      setFile(null);
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setError('Resume must be 5 MB or smaller.');
      e.target.value = '';
      setFile(null);
      return;
    }
    setFile(selected);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!file) {
      setError('Please attach your resume (PDF or DOCX, max 5 MB).');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('jobId', jobId);
      formData.append('jobTitle', jobTitle);
      formData.append('experience', experience);
      formData.append('portfolioUrl', portfolioUrl);
      formData.append('message', message);
      formData.append('consentGiven', String(consentGiven));
      formData.append('website', website);
      formData.append('startedAt', String(startedAt));
      const utm = getStoredUtm();
      if (utm) formData.append('utm', JSON.stringify(utm));
      formData.append('resume', file);

      const res = await fetch(`${PUBLIC_API_URL}/api/leads/apply`, {
        method: 'POST',
        body: formData,
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not submit application.');
        return;
      }
      setSuccess(data.message || 'Application submitted successfully.');
      setName('');
      setEmail('');
      setPhone('');
      setPortfolioUrl('');
      setMessage('');
      setFile(null);
      setConsentGiven(false);
    } catch {
      setError('Unable to reach server. Email info@BridgeBee.com.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card-tech space-y-4 p-5 sm:p-6" noValidate>
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Apply for this role
        </h2>
        <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{jobTitle}</p>
      </div>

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
          <label htmlFor="app-name" className="label-field">Full Name *</label>
          <input id="app-name" required className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="app-phone" className="label-field">Phone *</label>
          <input id="app-phone" type="tel" required className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="app-email" className="label-field">Email *</label>
          <input id="app-email" type="email" required className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="app-exp" className="label-field">Experience *</label>
          <select id="app-exp" className="input-field" value={experience} onChange={(e) => setExperience(e.target.value)}>
            <option>Fresher</option>
            <option>1-3 Years</option>
            <option>3-5 Years</option>
            <option>5+ Years</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="app-portfolio" className="label-field">LinkedIn / GitHub (optional)</label>
        <input
          id="app-portfolio"
          type="url"
          className="input-field"
          placeholder="https://linkedin.com/in/..."
          value={portfolioUrl}
          onChange={(e) => setPortfolioUrl(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="app-resume" className="label-field">Resume (PDF / DOCX, max 5 MB) *</label>
        <label
          htmlFor="app-resume"
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:border-violet-500 dark:border-white/20 dark:bg-obsidian/70 dark:text-slate-300 dark:hover:border-cyan-400"
        >
          <FileUp className="h-5 w-5 shrink-0 text-violet-500 dark:text-cyan-400" />
          <span className="truncate">{file ? file.name : 'Choose PDF or DOCX file (stored privately)'}</span>
        </label>
        <input
          id="app-resume"
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={onFileChange}
          className="sr-only"
          required
        />
      </div>

      <div>
        <label htmlFor="app-note" className="label-field">Short Note (optional)</label>
        <textarea id="app-note" rows={2} className="input-field resize-none" value={message} onChange={(e) => setMessage(e.target.value)} />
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
          I agree to private resume storage under the{' '}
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
        Submit Application
      </button>
    </form>
  );
}
