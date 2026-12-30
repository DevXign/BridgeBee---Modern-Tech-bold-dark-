'use client';

import { Loader2, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { PUBLIC_API_URL } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${PUBLIC_API_URL}/api/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Login failed.');
        return;
      }
      router.replace('/admin');
    } catch {
      setError('Cannot reach API server. Ensure Express API & MongoDB are running.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container-page flex min-h-[70vh] items-center justify-center py-14">
      <form onSubmit={onSubmit} className="card-tech w-full max-w-md space-y-5 p-7">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-6 w-6 text-violet-600 dark:text-cyan-400" />
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Admin Sign In
          </h1>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Manage BridgeBee courses, projects, jobs, blog posts, campaigns, and private leads.
        </p>

        <div>
          <label htmlFor="admin-email" className="label-field">Email</label>
          <input
            id="admin-email"
            type="email"
            required
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>

        <div>
          <label htmlFor="admin-password" className="label-field">Password</label>
          <input
            id="admin-password"
            type="password"
            required
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Sign In
        </button>
      </form>
    </section>
  );
}
